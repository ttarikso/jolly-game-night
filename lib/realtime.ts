"use client";
import { createClient, SupabaseClient, RealtimeChannel } from "@supabase/supabase-js";

/* Room messaging.
   1. Cloudflare Workers + Durable Objects WebSocket (primary — global edge, thousands of concurrent phones, $0/mo).
   2. Supabase Realtime broadcast (fallback when Cloudflare WS URL is not configured).
   3. BroadcastChannel (same browser, local dev without env vars). */

export type Msg = { type: string; [k: string]: unknown };
export interface Room {
  send: (m: Msg) => void;
  close: () => void;
  ready: Promise<void>;
}

const DEFAULT_WS_URL = "wss://jolly-party-realtime.tllgsoysal.workers.dev";

function cfWsUrl(): string {
  return (process.env.NEXT_PUBLIC_WS_URL || DEFAULT_WS_URL).trim().replace(/\/$/, "");
}

function openCloudflareRoom(baseUrl: string, pin: string, onMsg: (m: Msg) => void): Room {
  let ws: WebSocket | null = null;
  let closed = false;
  let resolved = false;
  let attempts = 0;
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  let pingTimer: ReturnType<typeof setInterval> | null = null;
  const pending: string[] = [];

  let resolveReady!: () => void;
  const ready = new Promise<void>((r) => (resolveReady = r));

  const endpoint = `${baseUrl}/room/${encodeURIComponent(pin)}`;

  const stopPing = () => {
    if (pingTimer) {
      clearInterval(pingTimer);
      pingTimer = null;
    }
  };

  const connect = (isReconnect: boolean) => {
    if (closed) return;
    try {
      ws = new WebSocket(endpoint);
    } catch {
      scheduleReconnect();
      return;
    }

    ws.onopen = () => {
      attempts = 0;
      if (!resolved) {
        resolved = true;
        resolveReady();
      }
      while (pending.length && ws?.readyState === WebSocket.OPEN) {
        ws.send(pending.shift()!);
      }
      if (isReconnect && ws?.readyState === WebSocket.OPEN) {
        // Ask host for fresh state immediately after mobile sleep/reconnect
        try {
          ws.send(JSON.stringify({ type: "hello" }));
        } catch {}
      }
      stopPing();
      pingTimer = setInterval(() => {
        if (ws?.readyState === WebSocket.OPEN) {
          try {
            ws.send("ping");
          } catch {}
        }
      }, 25000);
    };

    ws.onmessage = (ev) => {
      const raw = typeof ev.data === "string" ? ev.data : "";
      if (!raw || raw === "pong" || raw === "ping") return;
      try {
        onMsg(JSON.parse(raw) as Msg);
      } catch {}
    };

    ws.onclose = () => {
      stopPing();
      if (!closed) scheduleReconnect();
    };

    ws.onerror = () => {
      try {
        ws?.close();
      } catch {}
    };
  };

  const scheduleReconnect = () => {
    if (closed || reconnectTimer) return;
    const delay = Math.min(5000, 600 * Math.pow(1.6, attempts++));
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null;
      connect(true);
    }, delay);
  };

  connect(false);

  return {
    ready,
    send: (m) => {
      if (closed) return;
      const str = JSON.stringify(m);
      if (ws?.readyState === WebSocket.OPEN) {
        try {
          ws.send(str);
        } catch {}
      } else if (pending.length < 30) {
        pending.push(str);
      }
    },
    close: () => {
      closed = true;
      stopPing();
      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
      }
      try {
        ws?.close(1000, "Client closed");
      } catch {}
      ws = null;
    },
  };
}

let client: SupabaseClient | null = null;
function sb() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  if (!client) client = createClient(url, key, { auth: { persistSession: false }, realtime: { params: { eventsPerSecond: 20 } } });
  return client;
}

export function openRoom(pin: string, onMsg: (m: Msg) => void): Room {
  const wsBase = cfWsUrl();
  if (wsBase && typeof WebSocket !== "undefined") {
    return openCloudflareRoom(wsBase, pin, onMsg);
  }

  const s = sb();
  if (s) {
    let ch: RealtimeChannel;
    let resolve!: () => void;
    const ready = new Promise<void>((r) => (resolve = r));
    ch = s.channel(`room-${pin}`, { config: { broadcast: { self: false, ack: false } } });
    ch.on("broadcast", { event: "msg" }, ({ payload }) => onMsg(payload as Msg));
    ch.subscribe((status) => {
      if (status === "SUBSCRIBED") resolve();
    });
    return {
      ready,
      send: (m) => {
        ch.send({ type: "broadcast", event: "msg", payload: m });
      },
      close: () => {
        s.removeChannel(ch);
      },
    };
  }
  const bc = new BroadcastChannel(`room-${pin}`);
  bc.onmessage = (e) => onMsg(e.data as Msg);
  return { ready: Promise.resolve(), send: (m) => bc.postMessage(m), close: () => bc.close() };
}

// ------------------------------------------------------------------ local helpers
export function getKey(): string {
  try {
    return localStorage.getItem("gn_key") || "";
  } catch {
    return "";
  }
}
export function setKey(k: string) {
  try {
    localStorage.setItem("gn_key", k);
  } catch {}
}
export function clearKey() {
  try {
    localStorage.removeItem("gn_key");
  } catch {}
}

export async function api<T = unknown>(url: string, opts: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...opts,
    headers: { "content-type": "application/json", "x-license-key": getKey(), ...(opts.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  return data as T;
}

export function siteUrl() {
  if (typeof window === "undefined") return process.env.NEXT_PUBLIC_SITE_URL || "";
  const host = window.location.hostname;
  if (host.endsWith(".vercel.app") && (host.includes("-git-") || host.includes("-3pixel1"))) {
    return "https://jolly-game-night-app.vercel.app";
  }
  return window.location.origin;
}
