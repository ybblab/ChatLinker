# ChatLinker Privacy Policy

Last Updated: April 22, 2026

## 1. Overview

ChatLinker is a browser extension that helps users organize AI apps, launch them from one panel, and optionally send one prompt to multiple selected AI services. This Privacy Policy explains what data ChatLinker processes, where that data is stored, and what ChatLinker does not do.

## 2. Data Processed by ChatLinker

ChatLinker is designed to work primarily on the user's device.

ChatLinker may process the following data locally in the browser:

- Extension settings and preferences, such as app order, theme, language, selected models, and UI state
- Custom app information added by the user, such as app names, URLs, icon sources, and background colors
- Website metadata used to improve custom app setup, such as page title, favicon URL, hostname, and detected chat input or send-button selectors
- Prompt text entered by the user when the multi-chat feature is used, so the extension can insert that text into the AI sites selected by the user
- Exported configuration data, if the user chooses to export settings to a local ZIP file

## 3. How Data Is Stored

ChatLinker does not operate its own cloud backend for extension data.

Data handled by ChatLinker is stored locally in the browser, including through browser local storage used by the extension. Exported configuration files are created locally on the user's device only when the user chooses to export them.

## 4. What ChatLinker Does Not Do

ChatLinker does not:

- Create user accounts
- Run analytics or telemetry for ChatLinker usage
- Sell user data
- Sync extension data to ChatLinker-operated servers
- Intentionally send conversation content to ChatLinker-operated servers

ChatLinker also does not monitor unrelated browsing activity outside the extension's features and the sites the user chooses to use with ChatLinker.

## 5. Browser Permissions

ChatLinker requests browser permissions only for features provided by the extension:

- `storage`: to save settings, app lists, and local cache data
- `tabs`: to open selected AI sites and background tabs used for user-requested app setup
- `scripting`: to detect chat input fields and insert messages on supported or user-selected AI pages
- `alarms`: to schedule internal maintenance tasks such as cached asset refresh
- `unlimitedStorage`: to keep locally saved app configuration and cached assets from being constrained by small default storage limits
- `host_permissions` including `<all_urls>`: to support user-added AI websites and extension actions on pages the user explicitly chooses to use with ChatLinker

## 6. Third-Party Services

When the user opens or interacts with third-party AI services through ChatLinker, the interaction is with those third-party services. Those services may collect, store, or process data under their own terms and privacy policies.

Examples include, but are not limited to, OpenAI, Anthropic, Google, Microsoft, DeepSeek, and other AI apps chosen by the user.

ChatLinker is not responsible for the privacy practices of those third-party services.

## 7. Data Control and Deletion

Because ChatLinker stores data locally, users can control that data directly.

Users can:

- Remove custom apps or reset settings inside the extension
- Delete exported configuration files from their device
- Remove locally stored extension data by uninstalling the extension or clearing the extension's site data through the browser

## 8. Changes to This Policy

This Privacy Policy may be updated from time to time to reflect product, operational, legal, or regulatory changes. The updated version will be published at the same policy location and will include a revised "Last Updated" date.

## 9. Contact

For questions about this Privacy Policy or ChatLinker, please use the project's GitHub repository:

https://github.com/ybblab/ChatLinker
