import { ZoteroToolkit } from "zotero-plugin-toolkit";

let ztoolkit: ZoteroToolkit;

export function install() {}

export function uninstall() {}

export function startup({ id, version, rootURI }: any) {
    ztoolkit = new ZoteroToolkit();
    
    const windows = Zotero.getMainWindows();
    for (let win of windows) {
        onMainWindowLoad({ window: win });
    }
}

export function shutdown() {
    if (ztoolkit) {
        ztoolkit.unregisterAll();
    }
    const windows = Zotero.getMainWindows();
    for (let win of windows) {
        onMainWindowUnload({ window: win });
    }
}

export function onMainWindowLoad({ window }: any) {
    if (!ztoolkit) return;
    const doc = window.document;
    
    let container = doc.querySelector('#tab-bar-container');
    
    if (!container) {
        Zotero.debug("Theme Switcher: Could not find #tab-bar-container.");
        return;
    }

    let existing = doc.getElementById('zotero-theme-switcher-button');
    if (existing) {
        existing.remove();
    }

    const wrapper = ztoolkit.UI.createElement(doc, 'div', {
        id: 'zotero-theme-switcher-button',
        attributes: {
            style: 'display: flex; align-items: center; justify-content: center; min-width: 40px; max-width: 40px; height: 100%; flex-shrink: 0; flex-grow: 0;'
        }
    });

    const button = ztoolkit.UI.createElement(doc, 'div', {
        properties: {
            textContent: '🌓'
        },
        attributes: {
            title: 'Toggle Dark/Light Theme',
            style: 'font-size: 16px; cursor: default; user-select: none; padding: 4px; border-radius: 4px;'
        },
        listeners: [
            {
                type: 'dblclick', // Reverted back to dblclick
                listener: (e: Event) => {
                    e.preventDefault();
                    e.stopPropagation();
                    let currentTheme = Zotero.Prefs.get('browser.theme.toolbar-theme', true);
                    let newTheme = (currentTheme === 1) ? 0 : 1;
                    Zotero.Prefs.set('browser.theme.toolbar-theme', newTheme, true);
                }
            }
        ]
    });

    wrapper.appendChild(button);
    container.prepend(wrapper);
}

export function onMainWindowUnload({ window }: any) {
    const button = window.document.getElementById('zotero-theme-switcher-button');
    if (button) {
        button.remove();
    }
}
