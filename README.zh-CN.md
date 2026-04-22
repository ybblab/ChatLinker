<p align="center">
  <img src="assets/icons/icon.png" alt="ChatLinker logo" width="96">
</p>

<h1 align="center">ChatLinker</h1>

<p align="center">像管理原生 App 一样管理 AI 应用。</p>

<p align="center">
  <a href="README.MD">English</a> ·
  <a href="PrivacyPolicy.md">隐私政策</a> ·
  <a href="https://github.com/ybblab/ChatLinker/issues">问题反馈</a>
</p>

<p align="center">
  <a href="https://github.com/ybblab/ChatLinker">
    <img alt="GitHub stars" src="https://img.shields.io/github/stars/ybblab/ChatLinker?style=flat-square">
  </a>
  <a href="https://github.com/ybblab/ChatLinker/issues">
    <img alt="GitHub issues" src="https://img.shields.io/github/issues/ybblab/ChatLinker?style=flat-square">
  </a>
  <a href="https://chromewebstore.google.com/detail/chatlinker/edblkmbgiocikahohfngmkciiklgnfog">
    <img alt="Chrome Web Store" src="https://img.shields.io/badge/Chrome-Install-4285F4?style=flat-square&logo=googlechrome&logoColor=white">
  </a>
  <a href="https://microsoftedge.microsoft.com/addons/detail/chatlinker/fogmlncegmcpedbphgbiajconlpmlnmm">
    <img alt="Edge Add-ons" src="https://img.shields.io/badge/Edge-Install-0A66D9?style=flat-square&logo=microsoftedge&logoColor=white">
  </a>
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-1F6FEB?style=flat-square">
  <img alt="Local first" src="https://img.shields.io/badge/Privacy-Local--first-2EA043?style=flat-square">
</p>

## 项目简介

ChatLinker 用一个清晰入口管理常用 AI 应用。你可以在这里统一打开常用工具、做多模型同步对比、按链接增加新的 AI 应用，并把所有配置保存在本地。

它适合开发者、研究者、内容创作者，以及希望让 AI 工作流更整洁、更顺手的高频用户。

## 功能图

| 统一入口，告别繁琐 | 同频发送，多维对比 |
| --- | --- |
| ![ChatLinker 启动器](assets/screenshots/launcher-light.png) | ![ChatLinker 多模型对话](assets/screenshots/multi-chat-light.png) |
| 把常用 AI 应用集中到一个入口，不用记网址，不用翻收藏夹。 | 一次输入，同时发给多个 AI 应用，轻松横向对比不同回答。 |

| 增加应用 | 自定义编辑 |
| --- | --- |
| ![增加 AI 应用](assets/screenshots/add-app-light.png) | ![编辑 AI 应用](assets/screenshots/edit-app-light.png) |
| 输入链接就能增加 AI 应用，名称、图标和基础信息可自动补全。 | 名称、链接、图标和背景色都能随时调整，让入口更整洁，也更顺手。 |

## 核心特性

- 一个清晰入口管理常用 AI 应用
- Multi-Chat 支持多应用同步对比
- 支持通过链接快速增加 AI 应用
- 支持随时编辑名称、链接、图标和背景色
- 本地优先的配置管理，支持导出与导入
- 支持中英文界面，以及深浅色主题

## 安装地址

- Chrome: [Chrome Web Store](https://chromewebstore.google.com/detail/chatlinker/edblkmbgiocikahohfngmkciiklgnfog)
- Edge: [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/chatlinker/fogmlncegmcpedbphgbiajconlpmlnmm)

## 仓库结构

- `../extensions/`: 浏览器扩展源码
- `./`: 落地页、截图与商店素材
- `PrivacyPolicy.md`: 扩展隐私政策

## 本地开发

1. 打开 Chrome 或 Edge 的扩展管理页。
2. 开启开发者模式。
3. 以“加载已解压的扩展程序”方式加载 `extensions/` 目录。
4. 调整官网页时，可直接打开 `index.html`，或用任意静态服务器预览当前 `web/` 目录。

## 隐私说明

ChatLinker 采用本地优先方案。配置数据保存在用户设备本地，不使用 ChatLinker 自有后端收集分析数据或保存对话内容。

详细说明见 [PrivacyPolicy.md](PrivacyPolicy.md)。
