mod engine;
mod store;

use std::sync::Mutex;
use tauri::ipc::Channel;
use tauri::{AppHandle, Manager, State, Url};
use tauri_plugin_updater::{Update, UpdaterExt};

const UPDATES: &str = "https://gambitlab.duckdns.org/updates";

#[derive(Default)]
struct EngineState(Mutex<Option<engine::Engine>>);

#[derive(Default)]
struct PendingUpdate(Mutex<Option<Update>>);

#[derive(serde::Serialize)]
struct UpdateInfo {
    version: String,
    body: Option<String>,
    /// Going back to the version of the other channel
    downgrade: bool,
}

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

/// `beta` follows the test channel. The app follows its channel both ways, so that leaving the
/// test channel brings back the version everyone else has.
#[tauri::command]
async fn update_check(
    app: AppHandle,
    pending: State<'_, PendingUpdate>,
    beta: bool,
) -> Result<Option<UpdateInfo>, String> {
    let path = if beta { "beta/latest.json" } else { "latest.json" };
    let url = Url::parse(&format!("{UPDATES}/{path}")).map_err(|e| e.to_string())?;
    let update = app
        .updater_builder()
        .endpoints(vec![url])
        .map_err(|e| e.to_string())?
        .version_comparator(|current, release| release.version != current)
        .build()
        .map_err(|e| e.to_string())?
        .check()
        .await
        .map_err(|e| e.to_string())?;
    let info = update.as_ref().map(|u| UpdateInfo {
        version: u.version.clone(),
        body: u.body.clone(),
        downgrade: matches!(
            (semver::Version::parse(&u.version), semver::Version::parse(&u.current_version)),
            (Ok(next), Ok(current)) if next < current
        ),
    });
    *pending.0.lock().map_err(|e| e.to_string())? = update;
    Ok(info)
}

#[tauri::command]
async fn update_install(
    app: AppHandle,
    pending: State<'_, PendingUpdate>,
    engine: State<'_, EngineState>,
    events: Channel<Option<u32>>,
) -> Result<(), String> {
    let update = pending
        .0
        .lock()
        .map_err(|e| e.to_string())?
        .clone()
        .ok_or("Aucune mise à jour en attente")?;
    let mut done = 0usize;
    let bytes = update
        .download(
            |chunk, total| {
                done += chunk;
                let percent = total.map(|t| ((done as u64 * 100) / t.max(1)).min(100) as u32);
                let _ = events.send(percent);
            },
            || {},
        )
        .await
        .map_err(|e| e.to_string())?;
    // Frees stockfish(.exe) so the installer can replace it
    *engine.0.lock().map_err(|e| e.to_string())? = None;
    update.install(bytes).map_err(|e| e.to_string())?;
    app.restart()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_updater::Builder::new().build())
        .manage(EngineState::default())
        .manage(StoreLock::default())
        .manage(PendingUpdate::default())
        .invoke_handler(tauri::generate_handler![
            engine_analyze,
            update_check,
            update_install,
            store_read,
            store_write,
            export_backup
        ])
        .run(tauri::generate_context!())
        .expect("error while running GambitLab Tauri application");
}
