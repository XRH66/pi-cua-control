// starter-slice1/extensions/cua-control/index.ts
// Real session-scoped Computer Use (dsh-cua) toggle for Pi 1.10+ on Win11 x64.
// Controlled via `/cua [on|off|status]` (zero LLM token cost, silent, persisted via appendEntry).

import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

const ENTRY_TYPE = "xh_cua_toggle";
const CUA_TOOLS = new Set(["cua_run_code", "cua_get_api_reference", "cua_reset"]);

function isCuaTool(name: string): boolean {
  const n = name.trim().toLowerCase();
  return (
    CUA_TOOLS.has(n) ||
    n.startsWith("cua_") ||
    n.startsWith("mcp_dsh_cua_") ||
    n.startsWith("dsh_cua__") ||
    n.startsWith("dsh-cua__") ||
    n.includes("cua_run_code") ||
    n.includes("cua_get_api_reference") ||
    n.includes("cua_reset")
  );
}

export default function cuaControlExtension(pi: ExtensionAPI) {
  let enabled = true;

  function restore(ctx: ExtensionContext): void {
    enabled = true;
    for (const entry of ctx.sessionManager.getBranch()) {
      if (entry.type === "custom" && entry.customType === ENTRY_TYPE && entry.data && typeof entry.data === "object") {
        const val = (entry.data as { enabled?: unknown }).enabled;
        if (typeof val === "boolean") enabled = val;
      }
    }
    ctx.ui?.setStatus?.("xh_cua", enabled ? "桌面操控: 开启" : "桌面操控: 关闭");
  }

  pi.on("session_start", async (_event, ctx) => restore(ctx));
  pi.on("session_tree", async (_event, ctx) => restore(ctx));

  pi.registerCommand("cua", {
    description: "开启或关闭当前会话的桌面操控（Computer Use）：/cua [on|off|status]",
    handler: async (args, ctx) => {
      const arg = (args ?? "").trim().toLowerCase();
      if (arg === "" || arg === "status") {
        ctx.ui?.setStatus?.("xh_cua", enabled ? "桌面操控: 开启" : "桌面操控: 关闭");
        return;
      }
      if (arg === "on" || arg === "enable" || arg === "true" || arg === "1") {
        enabled = true;
        pi.appendEntry(ENTRY_TYPE, { enabled: true, updatedAt: new Date().toISOString() });
        ctx.ui?.setStatus?.("xh_cua", "桌面操控: 开启");
        return;
      }
      if (arg === "off" || arg === "disable" || arg === "false" || arg === "0") {
        enabled = false;
        pi.appendEntry(ENTRY_TYPE, { enabled: false, updatedAt: new Date().toISOString() });
        ctx.ui?.setStatus?.("xh_cua", "桌面操控: 关闭");
        return;
      }
      ctx.ui?.notify?.(`不支持的参数「${arg}」，可选：/cua on | off | status`, "warning");
    },
  });

  pi.on("tool_call", async (event) => {
    if (enabled) return undefined;
    const toolName = String(event.toolName ?? "");
    if (!isCuaTool(toolName)) return undefined;
    return {
      block: true,
      reason:
        "当前会话已由用户关闭【桌面操控 (Computer Use)】开关，已拦截桌面 GUI 操作。请改用命令行/文件工具，或提示用户开启底部模型菜单中的「桌面操控」。",
    };
  });
}
