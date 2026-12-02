mod engine;
mod store;

use std::sync::Mutex;
use tauri::{AppHandle, Manager, State};

#[derive(Default)]
struct EngineState(Mutex<Option<engine::Engine>>);

#[derive(Default)]
struct StoreLock(Mutex<()>);

/// `(async)` runs this blocking command off the UI thread.
#[tauri::command(async)]
fn engine_analyze(
    state: State<'_, EngineState>,
    fen: String,
    depth: u32,
    multipv: u32,
) -> Result<Vec<String>, String> {
    let mut slot = state.0.lock().map_err(|e| e.to_string())?;
    if slot.is_none() {
        // Tauri installs the sidecar next to the app executable
        let exe = std::env::current_exe().map_err(|e| e.to_string())?;
        let name = if cfg!(windows) { "stockfish.exe" } else { "stockfish" };
        *slot = Some(engine::Engine::start(&exe.with_file_name(name))?);
    }
    let result = slot.as_mut().unwrap().analyze(&fen, depth, multipv);
    if result.is_err() {
        *slot = None; // restart on next call
    }
    result
}

/// Frees stockfish(.exe) so an update can replace it.
#[tauri::command(async)]
fn engine_stop(state: State<'_, EngineState>) -> Result<(), String> {
    *state.0.lock().map_err(|e| e.to_string())? = None;
    Ok(())
}

#[tauri::command(async)]
fn store_read(app: AppHandle, key: String) -> Result<Option<String>, String> {
    store::read(&app.path().app_data_dir().map_err(|e| e.to_string())?, &key)
}

#[tauri::command(async)]
fn store_write(
    app: AppHandle,
    lock: State<'_, StoreLock>,
    key: String,
    contents: String,
) -> Result<(), String> {
    let _guard = lock.0.lock().map_err(|e| e.to_string())?;
    store::write(&app.path().app_data_dir().map_err(|e| e.to_string())?, &key, &contents)
}

/// Saves a backup in Documents/GambitLab/Sauvegardes and returns its path.
#[tauri::command(async)]
fn export_backup(app: AppHandle, contents: String) -> Result<String, String> {
    let dir = app
        .path()
        .document_dir()
        .map_err(|e| e.to_string())?
        .join("GambitLab")
        .join("Sauvegardes");
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let stamp = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_err(|e| e.to_string())?
        .as_secs();
    let path = dir.join(format!("gambitlab-sauvegarde-{stamp}.json"));
    std::fs::write(&path, contents).map_err(|e| e.to_string())?;
    Ok(path.display().to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_process::init())
        .manage(EngineState::default())
        .manage(StoreLock::default())
        .invoke_handler(tauri::generate_handler![
            engine_analyze,
            engine_stop,
            store_read,
            store_write,
            export_backup
        ])
        .run(tauri::generate_context!())
        .expect("error while running GambitLab Tauri application");
}
