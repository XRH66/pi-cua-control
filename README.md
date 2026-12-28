> **本仓库已停止更新，11 个扩展合并到了 [oxherd-extensions](https://github.com/XRH66/oxherd-extensions)。** 换过去要先卸掉这个，否则会加载两遍：
>
> ```bash
> pi remove git:github.com/XRH66/pi-cua-control
> pi install git:github.com/XRH66/oxherd-extensions
> ```
>
> 只想用其中几个，见[新仓库的说明](https://github.com/XRH66/oxherd-extensions#只用其中几个)。
>
> This repository is archived. Development continues in [oxherd-extensions](https://github.com/XRH66/oxherd-extensions).

# pi-cua-control

> 按会话开关电脑操控（dsh-cua）工具。
>
> Session-scoped on/off switch for the dsh-cua computer-use MCP tools.

## 功能

- `/cua [on | off | status]`：打开或关闭本会话的电脑操控能力，不消耗模型 token。
- 关闭时拦下电脑操控工具的调用：来自 `dsh-cua` MCP 服务的（名称以 `dsh-cua__` 开头），以及其他名称以 `cua_` 开头的。
- 开关状态写进会话记录，恢复会话、回到更早的消息、分叉时都保持。
- 最后一次切换同时存为新会话的默认，没单独选过的会话跟着默认走。

## 在 Oxherd 里

默认带。目前 Oxherd 的界面还按它在的情况显示，不要单独关掉。不带它时，按会话关闭桌面操控的开关不再生效，以前停用的会话里又能调用电脑操控工具。

## 安装

```bash
pi install git:github.com/XRH66/pi-cua-control
```

更新：`pi update git:github.com/XRH66/pi-cua-control`。改动见 [CHANGELOG.md](CHANGELOG.md)。

需要 Pi（`@earendil-works/pi-coding-agent`）1.10 或更高版本。在 Windows 11 x64 上开发与测试。
需要已接入名为 `dsh-cua` 的 MCP 服务；没有它时本扩展什么也不做。

## 许可证

[MIT](LICENSE) © 2026 XRH66
