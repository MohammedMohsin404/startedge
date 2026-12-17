import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), ".startedge-data")
  : path.join(process.cwd(), ".data");

const globalMemoryFallback = globalThis as unknown as {
  __startedgeStore?: Map<string, unknown[]>;
};

function getMemoryStore(): Map<string, unknown[]> {
  if (!globalMemoryFallback.__startedgeStore) {
    globalMemoryFallback.__startedgeStore = new Map();
  }
  return globalMemoryFallback.__startedgeStore;
}

export async function appendJsonRecord<T extends object>(
  filename: string,
  record: T
): Promise<"file" | "memory"> {
  const store = getMemoryStore();
  const list = store.get(filename) ?? [];
  list.push(record);
  store.set(filename, list);

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const filePath = path.join(DATA_DIR, filename);
    let existing: T[] = [];
    try {
      const content = await fs.readFile(filePath, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        existing = parsed as T[];
      }
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");
    return "file";
  } catch {
    return "memory";
  }
}

export async function readJsonStore<T>(filename: string): Promise<T[]> {
  try {
    const filePath = path.join(DATA_DIR, filename);
    const content = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      return parsed as T[];
    }
  } catch {
    // Fallback below
  }
  const store = getMemoryStore();
  return (store.get(filename) as T[] | undefined) ?? [];
}

export async function writeJsonStore<T>(
  filename: string,
  records: T[]
): Promise<void> {
  const store = getMemoryStore();
  store.set(filename, records);
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const filePath = path.join(DATA_DIR, filename);
    await fs.writeFile(filePath, JSON.stringify(records, null, 2), "utf8");
  } catch {
    // Read-only filesystem fallback uses memory map cleanly
  }
}

export async function appendSinkLog(line: string): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.appendFile(path.join(DATA_DIR, "sms-sink.log"), `${line}\n`, "utf8");
  } catch {
    // Best effort log in dev/local sink environments
  }
}
