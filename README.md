# Zotero Theme Switcher

A lightweight Zotero 8 plugin that adds a simple button to the tab bar to quickly toggle between dark and light themes.

## Features
- Adds a 🌓 button to the left side of the Zotero tab bar.
- Double-click the button to instantly toggle between Dark and Light themes.
- Fully compatible with Zotero 8 (Firefox 115 ESR architecture).
- No restart required (Bootstrapped extension).

## Installation
1. Download the latest `zotero-theme-switcher.xpi` file.
2. Open Zotero 8.
3. Go to **Tools** -> **Add-ons**.
4. Click the gear icon in the top right and select **Install Add-on From File...**
5. Select the downloaded `.xpi` file.

## Development
This plugin is built using [zotero-plugin-toolkit](https://github.com/windingwind/zotero-plugin-toolkit) and bundled with `esbuild`.

### Prerequisites
- [Bun](https://bun.sh/) (or Node.js/npm)

### Build Instructions
```bash
# Install dependencies
bun install

# Build the bootstrap.js file
bun run build.js

# Package the .xpi file
zip zotero-theme-switcher.xpi manifest.json bootstrap.js
```
