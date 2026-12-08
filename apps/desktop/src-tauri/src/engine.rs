//! Bundled Stockfish over UCI (separate GPL process). No Tauri dependency: testable on its own.
use std::io::{BufRead, BufReader, Write};
use std::path::Path;
use std::process::{Child, ChildStdin, ChildStdout, Command, Stdio};

pub struct Engine {
    child: Child,
    stdin: ChildStdin,
    out: BufReader<ChildStdout>,
}

impl Engine {
    pub fn start(path: &Path) -> Result<Self, String> {
        let mut cmd = Command::new(path);
        cmd.stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null());
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            cmd.creation_flags(0x0800_0000); // CREATE_NO_WINDOW
        }
        let mut child = cmd
            .spawn()
            .map_err(|e| format!("Stockfish introuvable ({}) : {e}", path.display()))?;
        let stdin = child.stdin.take().ok_or("stdin indisponible")?;
        let out = BufReader::new(child.stdout.take().ok_or("stdout indisponible")?);
        let mut engine = Engine { child, stdin, out };
        engine.send("uci")?;
        engine.read_until("uciok")?;
        engine.send("setoption name Threads value 2")?;
        engine.send("setoption name Hash value 64")?;
        Ok(engine)
    }

    fn send(&mut self, line: &str) -> Result<(), String> {
        writeln!(self.stdin, "{line}").map_err(|e| e.to_string())
    }

    fn read_until(&mut self, prefix: &str) -> Result<Vec<String>, String> {
        let mut lines = Vec::new();
        loop {
            let mut line = String::new();
            let n = self.out.read_line(&mut line).map_err(|e| e.to_string())?;
            if n == 0 {
                return Err("Stockfish s'est arrêté".into());
            }
            let line = line.trim().to_string();
            let done = line.starts_with(prefix);
            lines.push(line);
            if done {
                return Ok(lines);
            }
        }
    }

    /// Raw UCI lines of one search; `movetime` bounds it even if the depth is never reached.
    pub fn analyze(&mut self, fen: &str, depth: u32, multipv: u32) -> Result<Vec<String>, String> {
        if fen.len() > 100 || fen.chars().any(|c| c.is_control()) {
            return Err("FEN invalide".into()); // a newline would inject UCI commands
        }
        self.send(&format!("setoption name MultiPV value {}", multipv.clamp(1, 12)))?;
        self.send("isready")?;
        self.read_until("readyok")?;
        self.send(&format!("position fen {fen}"))?;
        self.send(&format!("go depth {} movetime 8000", depth.clamp(1, 22)))?;
        self.read_until("bestmove")
    }
}

impl Drop for Engine {
    fn drop(&mut self) {
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn analyzes_and_rejects_injection() {
        let path = std::env::var("STOCKFISH").expect("STOCKFISH=path");
        let mut e = Engine::start(Path::new(&path)).unwrap();
        let fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
        for _ in 0..2 {
            let lines = e.analyze(fen, 8, 3).unwrap();
            assert!(lines.iter().any(|l| l.contains("multipv 3") && l.contains(" pv ")));
            assert!(lines.last().unwrap().starts_with("bestmove"));
        }
        assert!(e.analyze("x\nquit", 8, 1).is_err());
        assert!(Engine::start(Path::new("/nope")).is_err());
    }
}
