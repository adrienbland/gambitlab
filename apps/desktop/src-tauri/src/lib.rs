mod engine;
mod store;

use std::sync::Mutex;
use tauri::ipc::Channel;
use tauri::{AppHandle, Manager, State, Url};
#[cfg(desktop)]
use tauri_plugin_updater::{Update, UpdaterExt};

/// Tried in order: the domain, the old address, then the player's own server (Tailscale).
const UPDATES: [&str; 2] = ["https://gambitlab.fr", "https://gambitlab.duckdns.org"];

#[derive(Default)]
struct EngineState(Mutex<Option<engine::Engine>>);

#[cfg(desktop)]
#[derive(Default)]
struct PendingUpdate(Mutex<Option<Update>>);

/// Android: the Play Store / the APK does the updates, not the app
#[cfg(mobile)]
#[derive(Default)]
struct PendingUpdate;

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
#[cfg(desktop)]
#[tauri::command]
async fn update_check(
    app: AppHandle,
    pending: State<'_, PendingUpdate>,
    beta: bool,
    server: Option<String>,
) -> Result<Option<UpdateInfo>, String> {
    let path = if beta { "updates/beta/latest.json" } else { "updates/latest.json" };
    let mut bases: Vec<String> = UPDATES.iter().map(|b| b.to_string()).collect();
    if let Some(s) = server.map(|s| s.trim_end_matches('/').to_string()) {
        if !s.is_empty() && !bases.contains(&s) {
            bases.push(s);
        }
    }
    let urls = bases
        .iter()
        .filter_map(|b| Url::parse(&format!("{b}/{path}")).ok())
        .collect::<Vec<_>>();
    let update = app
        .updater_builder()
        .endpoints(urls)
        .map_err(|e| e.to_string())?
        // A blocked address must not hold up the next one
        .timeout(std::time::Duration::from_secs(15))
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

#[cfg(desktop)]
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

#[cfg(mobile)]
#[tauri::command]
async fn update_check(beta: bool, server: Option<String>) -> Result<Option<UpdateInfo>, String> {
    let _ = (beta, server);
    Ok(None)
}

#[cfg(mobile)]
#[tauri::command]
async fn update_install() -> Result<(), String> {
    Err("Les mises à jour passent par une nouvelle version de l'app.".into())
}

/// The configured size can be taller than a laptop screen (scaled 125-150 %): shrink to the
/// work area (without the taskbar) and center. Computed from the screen only: the size of a
/// window not shown yet is not reliable on every system.
#[cfg(desktop)]
fn fit_to_screen(window: &tauri::WebviewWindow) {
    let monitor = match window.current_monitor() {
        Ok(Some(m)) => Some(m),
        _ => window.primary_monitor().ok().flatten(),
    };
    let Some(monitor) = monitor else { return };
    let scale = monitor.scale_factor();
    let area = monitor.work_area();
    // Some desktops report no work area: the whole screen then
    let (aw, ah) = if area.size.width > 0 && area.size.height > 0 {
        (area.size.width as f64, area.size.height as f64)
    } else {
        (monitor.size().width as f64, monitor.size().height as f64)
    };
    let (ax, ay) = (area.position.x as f64, area.position.y as f64);
    // Logical pixels; room left for the title bar and borders
    let w = 1400f64.min(aw / scale * 0.96).max(640.0);
    let h = 880f64.min(ah / scale * 0.92 - 32.0).max(480.0);
    let _ = window.set_size(tauri::LogicalSize::new(w, h));
    let x = ax / scale + ((aw / scale - w) / 2.0).max(0.0);
    let y = ay / scale + ((ah / scale - h - 32.0) / 2.0).max(0.0);
    let _ = window.set_position(tauri::LogicalPosition::new(x, y));
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default();
    #[cfg(desktop)]
    let builder = builder.plugin(tauri_plugin_updater::Builder::new().build());
    builder
        // Sign-in opens the system browser
        .plugin(tauri_plugin_opener::init())
        // Friends: new message, invite or request while the app is in the background
        .plugin(tauri_plugin_notification::init())
        .setup(|app| {
            #[cfg(desktop)]
            if let Some(window) = app.get_webview_window("main") {
                fit_to_screen(&window);
                let _ = window.show();
            }
            let _ = app;
            Ok(())
        })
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
