#[tauri::command]
fn get_native_runtime_info() -> serde_json::Value {
    serde_json::json!({
        "platform": std::env::consts::OS,
        "arch": std::env::consts::ARCH,
        "cpuCores": std::thread::available_parallelism().map(|n| n.get()).unwrap_or(4),
    })
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![get_native_runtime_info])
        .run(tauri::generate_context!())
        .expect("error while running GambitLab Tauri application");
}
