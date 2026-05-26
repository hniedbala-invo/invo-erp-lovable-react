import en from "@/i18n/en.json";

function resolve(path: string, obj: unknown): unknown {
  const parts = path.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur == null) return undefined;
    cur = (cur as Record<string, unknown>)[p];
  }
  return cur;
}

export function t(key: string): string {
  const val = resolve(key, en);
  if (val == null) return key;
  return typeof val === "string" ? val : String(val);
}

export function tRaw<T = unknown>(key: string): T {
  return resolve(key, en) as T;
}

export function useI18n() {
  return { t, tRaw };
}
