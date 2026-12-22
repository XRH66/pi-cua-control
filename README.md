# pi-cua-control

> 按会话开关电脑操控（dsh-cua）工具。
>
> Session-scoped on/off switch for the dsh-cua computer-use MCP tools.

## 功能

- `/cua [on | off | status]`：打开或关闭本会话的电脑操控能力，不消耗模型 token。
- 关闭时拦下所有来自 `dsh-cua` MCP 服务的工具调用（名称以 `dsh-cua__` 开头的工具）。
- 开关状态写进会话记录，恢复会话、回到更早的消息、分叉时都保持。
- 最后一次切换同时存为新会话的默认，没单独选过的会话跟着默认走。

## 安装

```bash
pi install git:github.com/XRH66/pi-cua-control
```

更新：`pi update git:github.com/XRH66/pi-cua-control`。改动见 [CHANGELOG.md](CHANGELOG.md)。

需要 Pi（`@earendil-works/pi-coding-agent`）1.10 或更高版本。在 Windows 11 x64 上开发与测试。
需要已接入名为 `dsh-cua` 的 MCP 服务；没有它时本扩展什么也不做。

## 许可证

[MIT](LICENSE) © 2026 XRH66
