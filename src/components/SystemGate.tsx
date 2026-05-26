import { useEffect, useState, type FormEvent } from "react";
import { Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const PASSWORD_HASH = "654dabc54950bdb88f3a3acb50a45c0a3fdf8de782da67c3ec09544646dad62c";
const STORAGE_KEY = "system-unlocked";

async function sha256(text: string): Promise<string> {
  const buf = new TextEncoder().encode(text);
  const hashBuf = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function SystemGate({ onUnlock }: { onUnlock: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY) === "true") onUnlock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!password) return;
    setIsChecking(true);
    setError("");
    const hash = await sha256(password);
    if (hash === PASSWORD_HASH) {
      sessionStorage.setItem(STORAGE_KEY, "true");
      onUnlock();
    } else {
      setError("Nieprawidłowe hasło");
      setPassword("");
    }
    setIsChecking(false);
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="flex w-full max-w-sm flex-col gap-6 rounded-card border border-border-light bg-card p-8 shadow-card-outer">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-brand-bg-light text-brand">
            <Lock className="size-5" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-xl leading-none text-foreground">Design System — Restricted</h1>
            <p className="font-sans text-sm leading-[1.4] text-text-muted-alt">Podaj hasło, żeby zobaczyć referencję komponentów.</p>
          </div>
        </div>

        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            autoFocus
            autoComplete="off"
            placeholder="Hasło"
          />
          {error && <p className="font-sans text-xs text-destructive">{error}</p>}
          <Button type="submit" variant="primary" disabled={!password || isChecking} className="w-full">
            {isChecking ? "…" : "Odblokuj"}
          </Button>
        </form>
      </div>
    </div>
  );
}
