"use client";

export function getSantaKey(): string {
  try { return localStorage.getItem("ss_key") || ""; } catch { return ""; }
}
export function setSantaKey(k: string) {
  try { localStorage.setItem("ss_key", k); } catch {}
}
export function clearSantaKey() {
  try { localStorage.removeItem("ss_key"); } catch {}
}

export async function sapi<T = unknown>(url: string, opts: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...opts,
    headers: { "content-type": "application/json", "x-license-key": getSantaKey(), ...(opts.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  return data as T;
}

export function fmtDate(d: string | null) {
  if (!d) return "";
  const dt = new Date(`${d}T12:00:00`);
  return dt.toLocaleDateString(undefined, { weekday: "short", month: "long", day: "numeric" });
}

export function confetti(n = 90) {
  const wrap = document.createElement("div");
  wrap.className = "confetti";
  const colors = ["#b3202a", "#1f4d3a", "#c9962e", "#f4e7d3", "#e9b44c", "#2f7a57"];
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i");
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = `${2.2 + Math.random() * 2.2}s`;
    p.style.animationDelay = `${Math.random() * 0.5}s`;
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    wrap.appendChild(p);
  }
  const root = document.querySelector(".santa") || document.body;
  root.appendChild(wrap);
  setTimeout(() => wrap.remove(), 5200);
}
