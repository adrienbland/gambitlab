import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

/**
 * The admin page can only drop a request here. scripts/release-runner.mjs, outside this container,
 * reads it and runs one of six fixed actions: no Docker, GitHub or signing access in this process.
 */
export const ACTIONS = ["build", "buildtest", "stop", "test", "prod", "rollback"] as const;
export type ReleaseAction = (typeof ACTIONS)[number];

export class Releases {
  private requests: string;
  private status: string;

  constructor(controlDir: string) {
    this.requests = path.join(controlDir, "requests");
    this.status = path.join(controlDir, "status", "status.json");
  }

  read(): unknown {
    try {
      return JSON.parse(fs.readFileSync(this.status, "utf8"));
    } catch {
      return null;
    }
  }

  /** False when a request is already waiting. */
  request(action: ReleaseAction, version: string): boolean {
    fs.mkdirSync(this.requests, { recursive: true });
    if (fs.readdirSync(this.requests).some((f) => f.endsWith(".json"))) return false;
    const name = path.join(this.requests, `${Date.now()}-${randomBytes(4).toString("hex")}`);
    fs.writeFileSync(`${name}.tmp`, JSON.stringify({ action, version }), { flag: "wx" });
    fs.renameSync(`${name}.tmp`, `${name}.json`);
    return true;
  }
}
