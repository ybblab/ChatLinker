<p align="center">
  <img src="assets/icons/icon.png" alt="ChatLinker logo" width="96">
</p>

<h1 align="center">ChatLinker</h1>

<p align="center">Manage AI apps like native apps.</p>

<p align="center">
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="PrivacyPolicy.md">Privacy Policy</a> ·
  <a href="https://github.com/ybblab/ChatLinker/issues">Issues</a>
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

## Overview

ChatLinker gives your AI apps one clear launcher. Use it to keep everyday tools in one place, compare responses with sync chat, add new AI apps by URL, and organize everything locally.

It is built for developers, researchers, creators, and daily AI power users who want a cleaner and easier AI workspace.

## Feature Gallery

| One Portal, No Context Switching | Sync Chat, Cross Compare |
| --- | --- |
| ![ChatLinker launcher](assets/screenshots/launcher-light.png) | ![ChatLinker multi-chat](assets/screenshots/multi-chat-light.png) |
| Keep your AI apps in one place, without remembering URLs or digging through bookmarks. | Send one prompt to multiple AI apps and compare their responses side by side. |

| Add Custom Apps | Edit and Personalize |
| --- | --- |
| ![Add custom AI app](assets/screenshots/add-app-light.png) | ![Edit custom AI app](assets/screenshots/edit-app-light.png) |
| Add any AI app by URL, with title, icon, and basic details filled in for you. | Edit name, link, icon, and background color anytime to keep your launcher clean and easy to use. |

## Core Features

- One clear launcher for everyday AI apps
- Sync chat comparison across multiple AI apps
- URL-based custom app setup with assisted title and icon fill
- Quick editing for app name, link, icon, and background color
- Local-first configuration with export and import support
- Chinese and English UI with light and dark themes

## Install

- Chrome: [Chrome Web Store](https://chromewebstore.google.com/detail/chatlinker/edblkmbgiocikahohfngmkciiklgnfog)
- Edge: [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/chatlinker/fogmlncegmcpedbphgbiajconlpmlnmm)

## Repository Layout

- `../extensions/`: browser extension source code
- `./`: landing page, screenshots, and store-facing assets
- `PrivacyPolicy.md`: privacy policy for the extension

## Local Development

1. Open the extensions page in Chrome or Edge.
2. Enable Developer mode.
3. Load the `extensions/` directory as an unpacked extension.
4. Open `index.html` directly or serve this `web/` directory with any static file server when editing the landing page.

## Privacy

ChatLinker is local-first. It stores configuration on the user's device and does not use a ChatLinker backend for analytics or conversation storage.

See [PrivacyPolicy.md](PrivacyPolicy.md) for details.
