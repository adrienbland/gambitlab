import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export interface Block {
  id: string;
  client: string;
  name?: string;
  ips: string[];
  reason: string;
  at: number;
}

/**
 * Public address or undefined. Private ones are never kept nor blocked: behind sslh and the
 * reverse proxy every player shares the same private address, so blocking it would block everybody.
 */
export function publicIp(ip: string | undefined): string | undefined {
  if (!ip) return undefined;
  const v4 = ip.replace(/^::ffff:/i, "");
  if (/^\d+\.\d+\.\d+\.\d+$/.test(v4)) {
    const [a, b] = v4.split(".").map(Number) as [number, number];
    const isPrivate =
      a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 169 && b === 254) ||
      (a === 100 && b >= 64 && b <= 127);
    return isPrivate ? undefined : v4;
  }
  return /^[23][0-9a-f]{3}:/i.test(ip) ? ip.toLowerCase() : undefined;
}

/** Blocked players, kept until an admin unblocks them. */
export class BlockList {
  private list: Block[] = [];

  constructor(private file: string) {
    if (!fs.existsSync(file)) return;
    // Unreadable list: refuse to start rather than silently letting everyone back in
    this.list = JSON.parse(fs.readFileSync(file, "utf8")) as Block[];
  }

  private save(): void {
    fs.mkdirSync(path.dirname(this.file), { recursive: true });
    fs.writeFileSync(`${this.file}.tmp`, JSON.stringify(this.list, null, 2));
    fs.renameSync(`${this.file}.tmp`, this.file);
  }

  all(): Block[] {
    return this.list;
  }

  find(client: string | undefined, ip: string | undefined): Block | undefined {
    return this.list.find(
      (b) => (client !== undefined && b.client === client) || (ip !== undefined && b.ips.includes(ip)),
    );
  }

  add(b: { client: string; name?: string; ips: string[]; reason: string }): Block {
    const existing = this.list.find((x) => x.client === b.client);
    if (existing) return existing;
    const block: Block = { ...b, id: randomBytes(8).toString("hex"), at: Date.now() };
    this.list.push(block);
    this.save();
    return block;
  }

  remove(id: string): boolean {
    const before = this.list.length;
    this.list = this.list.filter((b) => b.id !== id);
    if (this.list.length === before) return false;
    this.save();
    return true;
  }
}
