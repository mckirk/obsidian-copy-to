# Obsidian Copy To Plugin

This is a plugin for [Obsidian](https://obsidian.md) that adds a "Store copy in..." context action to notes. This allows you to easily save a copy of the current note into a selected folder.

## How to use

1. Right-click on a file in the File Explorer or open the file menu in the active pane.
2. Select **Store copy in...**.
3. A modal will appear listing all folders in your vault.
4. Select the destination folder.
5. A copy of the note will be created in the selected folder.

## Installation

### Manually

1. Download the latest release from the [Releases](https://github.com/mckirk/obsidian-copy-to/releases) page.
2. Extract the `main.js`, `manifest.json`, and `styles.css` files to your vault's plugin folder: `<vault>/.obsidian/plugins/obsidian-copy-to/`.
3. Reload Obsidian.
4. Enable the plugin in Settings > Community Plugins.

## Development

1. Clone this repository.
2. Run `pnpm install` to install dependencies.
3. Run `pnpm run dev` to start compilation in watch mode.

### Building

Run `pnpm run build` to build the plugin for production.
