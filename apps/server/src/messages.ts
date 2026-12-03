import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const KEEP_MS = 365 * 86_400_000;
const MAX_MESSAGES = 1_000;

export interface ContactMessage {
  id: string;
  at: number;
  reply: string;
  text: string;
}

/** Messages sent with the site's contact form, read in the admin page. */
export class Messages {
  constructor(private file: string) {}

  all(): ContactMessage[] {
    try {
      const list = JSON.parse(fs.readFileSync(this.file, "utf8")) as ContactMessage[];
      return list.filter((m) => Date.now() - m.at < KEEP_MS);
    } catch {
      return [];
    }
  }

  private save(list: ContactMessage[]): void {
    fs.mkdirSync(path.dirname(this.file), { recursive: true });
    fs.writeFileSync(`${this.file}.tmp`, JSON.stringify(list), { mode: 0o600 });
    fs.renameSync(`${this.file}.tmp`, this.file);
  }

  add(reply: string, text: string): boolean {
    const list = this.all();
    if (list.length >= MAX_MESSAGES) return false;
    list.push({ id: randomBytes(8).toString("hex"), at: Date.now(), reply, text });
    this.save(list);
    return true;
  }

  remove(id: string): void {
    this.save(this.all().filter((m) => m.id !== id));
  }
}
