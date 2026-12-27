# 下载与安装 / Download and install

本版本没有付费代码签名证书：macOS 使用 ad-hoc 签名，未经 Apple 公证；Windows 安装包未签名。首次运行可能被系统拦截。

This build uses ad-hoc signing on macOS without Apple notarization. Windows installers are unsigned. Your operating system may ask you to approve the app before its first launch.

## 选择安装包 / Choose a download

| 系统 / System                 | 文件名后缀 / Filename suffix            |
| ----------------------------- | --------------------------------------- |
| macOS Apple Silicon（M 系列） | `mac-arm64.dmg` 或 / or `mac-arm64.zip` |
| macOS Intel                   | `mac-x64.dmg` 或 / or `mac-x64.zip`     |
| Windows x64                   | `win-x64.exe`                           |
| Linux x64                     | `linux-x86_64.AppImage`                 |

下载本 Release 的安装包附件。GitHub 自动生成的 Source code 压缩包包含源码，不能直接安装。

Download an installer attached to this release. GitHub's automatically generated Source code archives contain source files, not an installable app.

## macOS

需要 macOS 13 Ventura 或更新版本 / Requires macOS 13 Ventura or later.

1. 打开 DMG，将 Workbench 拖入“应用程序”；使用 ZIP 时，解压后将 Workbench.app 移入“应用程序”。
2. 首次尝试打开后，仅当系统提示开发者无法验证时，进入“系统设置”的“隐私与安全性”，找到 Workbench 并点击“仍要打开”，再确认打开。
3. 如果 macOS 提示应用损坏、含恶意软件或可能不安全，不要绕过系统保护。核对官方 Release 与 SHA-256；从官方来源重新下载。若校验不一致或仍被拦截，请停止并反馈系统的原始提示。受组织管理设备的策略可能禁止放行。

Open the DMG and drag Workbench into Applications, or extract the ZIP and move Workbench.app there. If macOS says the developer cannot be verified, try opening the app once and use System Settings → Privacy & Security → Open Anyway after checking the official release source. If macOS reports damage or malware, stop, verify the official source and SHA-256, and re-download. Do not override those warnings. Device management policies may prevent approval.

参考 / Reference: [Apple：打开未公证或未知开发者的应用 / Open an app from an unidentified developer](https://support.apple.com/en-us/102445)。

## Windows

下载 `win-x64.exe`，核对 SHA-256 后双击运行。按安装向导选择仅为当前用户或为所有用户安装，点击“下一步”，选择安装目录后点击“安装”。完成时可选择是否启动 Workbench。以后可从开始菜单启动，在“设置”的“已安装的应用”中卸载。

Download `win-x64.exe`, verify its SHA-256, and double-click it. In the setup wizard, choose whether to install for the current user or all users, click Next, then choose a folder and click Install. On the final page, you can choose whether to open Workbench. Use the Start menu to launch it again, or Settings, Installed apps to uninstall it.

安装包未签名。SmartScreen 提示无法识别应用时，如有“更多信息”和“仍要运行”选项，可在确认来源和校验值后选择。启用了 Smart App Control 或受组织策略管理的设备可能会阻止安装。

The installer is unsigned. If SmartScreen warns about an unrecognized app, confirm the source and checksum before selecting More info and Run anyway, when available. Smart App Control or organization policies may block installation.

参考 / Reference: [Microsoft SmartScreen 与 Smart App Control](https://learn.microsoft.com/en-us/windows/apps/develop/smart-app-control/smartscreen-reputation)。

## Linux

在下载目录执行，替换文件名中的版本号：

Run these commands in the download directory, replacing the version in the filename:

```bash
chmod +x Workbench-0.2.0-linux-x86_64.AppImage
./Workbench-0.2.0-linux-x86_64.AppImage
```

## 校验下载 / Verify downloads

Release 包含 `SHA256SUMS`。以下命令可计算下载文件的 SHA-256，与清单中对应的值比较：

The release includes `SHA256SUMS`. Calculate your downloaded file's SHA-256 and compare it with the corresponding entry:

```bash
# macOS
shasum -a 256 Workbench-0.2.0-mac-arm64.dmg
# Linux
sha256sum Workbench-0.2.0-linux-x86_64.AppImage
```

```powershell
# Windows PowerShell
Get-FileHash .\Workbench-0.2.0-win-x64.exe -Algorithm SHA256
```

当前下载版本不启用应用内自动更新；更新时下载新版并重新安装。

In-app automatic updates are not configured for these downloads. Download and install a newer release to update.
