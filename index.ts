// starter-slice1/extensions/cua-control/index.ts
// Computer Use (dsh-cua) switch for Pi 1.10+ on Win11 x64: `/cua [on|off|status]`, no LLM token cost.

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { registerSessionToggle, type SessionToggleOptions } from "./sessionToggle.ts";

const CUA_TOOL_NAMES = ["cua_run_code", "cua_get_api_reference", "cua_reset"];
const CUA_PREFIXES = ["cua_", "mcp_dsh_cua_", "dsh_cua__", "dsh-cua__"];

export function isCuaTool(name: string): boolean {
  const n = name.trim().toLowerCase();
  return CUA_PREFIXES.some((prefix) => n.startsWith(prefix)) || CUA_TOOL_NAMES.some((tool) => n.includes(tool));
}

export default function cuaControlExtension(pi: ExtensionAPI, options?: SessionToggleOptions) {
  registerSessionToggle(
    pi,
    {
      extension: "cua-control",
      entryType: "xh_cua_toggle",
      statusKey: "xh_cua",
      command: "cua",
      description: "开启或关闭桌面操控（Computer Use），同时作为新会话的默认",
      label: "桌面操控",
      matches: isCuaTool,
      blockReason:
        "用户已关闭【桌面操控 (Computer Use)】开关，已拦截桌面 GUI 操作。请改用命令行/文件工具，或提示用户开启底部模型菜单中的「桌面操控」。",
    },
    options,
  );
}
