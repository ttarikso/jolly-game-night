import { DurableObject } from "cloudflare:workers";

export interface Env {
  ROOMS: DurableObjectNamespace<GameRoom>;
}

const ALLOWED_ORIGIN_RE =
  /^https?:\/\/((www\.)?christmasparty\.live|[a-z0-9-]+\.vercel\.app|localhost(:\d+)?|127\.0\.0\.1(:\d+)?)$/i;

const MAX_MSG_BYTES = 128 * 1024;

export class GameRoom extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    // Keep mobile WebSockets alive with zero compute wake-ups
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  async fetch(request: Request): Promise<Response> {
    if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
      return new Response("Expected WebSocket upgrade", { status: 426 });
    }

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    this.ctx.acceptWebSocket(server);

    return new Response(null, {
      status: 101,
      webSocket: client,
    });
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    if (typeof message !== "string") return;
    if (message.length > MAX_MSG_BYTES) return;
    if (message === "ping") {
      try {
        ws.send("pong");
      } catch {}
      return;
    }

    // Broadcast to every other connected socket in this room (self: false)
    const sockets = this.ctx.getWebSockets();
    for (const sock of sockets) {
      if (sock === ws) continue;
      try {
        sock.send(message);
      } catch {
        try {
          sock.close(1011, "Send failed");
        } catch {}
      }
    }
  }

  async webSocketClose(ws: WebSocket, code: number, reason: string): Promise<void> {
    try {
      ws.close(code, reason);
    } catch {}
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    try {
      ws.close(1011, "Socket error");
    } catch {}
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/health" || url.pathname === "/") {
      return new Response(JSON.stringify({ ok: true, service: "jolly-party-realtime" }), {
        status: 200,
        headers: {
          "content-type": "application/json",
          "access-control-allow-origin": "*",
        },
      });
    }

    const m = url.pathname.match(/^\/room\/(\d{6})$/);
    if (!m) {
      return new Response("Not found", { status: 404 });
    }

    const origin = request.headers.get("Origin");
    if (origin && !ALLOWED_ORIGIN_RE.test(origin)) {
      return new Response("Forbidden origin", { status: 403 });
    }

    const pin = m[1];
    const id = env.ROOMS.idFromName(pin);
    const stub = env.ROOMS.get(id);
    return stub.fetch(request);
  },
};
