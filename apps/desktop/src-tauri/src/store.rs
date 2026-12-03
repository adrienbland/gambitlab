//! Plain JSON files in the app data folder. No Tauri dependency: testable on its own.
use std::fs;
use std::path::{Path, PathBuf};

fn file(dir: &Path, key: &str) -> Result<PathBuf, String> {
    let ok = !key.is_empty()
        && key.len() <= 64
        && key.bytes().all(|b| b.is_ascii_lowercase() || b.is_ascii_digit() || b == b'_');
    if ok {
        Ok(dir.join(format!("{key}.json")))
    } else {
        Err("Clé de stockage invalide".into())
    }
}

pub fn read(dir: &Path, key: &str) -> Result<Option<String>, String> {
    let path = file(dir, key)?;
    if !path.exists() {
        return Ok(None);
    }
    fs::read_to_string(path).map(Some).map_err(|e| e.to_string())
}

/// Write then rename, so a crash never leaves a half-written save.
pub fn write(dir: &Path, key: &str, contents: &str) -> Result<(), String> {
    let path = file(dir, key)?;
    fs::create_dir_all(dir).map_err(|e| e.to_string())?;
    let tmp = path.with_extension("tmp");
    fs::write(&tmp, contents).map_err(|e| e.to_string())?;
    fs::rename(&tmp, &path).map_err(|e| e.to_string())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn round_trips_and_rejects_paths() {
        let dir = std::env::temp_dir().join(format!("gl_store_{}", std::process::id()));
        assert_eq!(read(&dir, "games_v1").unwrap(), None);
        write(&dir, "games_v1", "[1]").unwrap();
        write(&dir, "games_v1", "[2]").unwrap();
        assert_eq!(read(&dir, "games_v1").unwrap().as_deref(), Some("[2]"));
        assert!(write(&dir, "../evil", "x").is_err());
        fs::remove_dir_all(dir).unwrap();
    }
}
