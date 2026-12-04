# MarkEdit-theme-catppuccin

[Catppuccin](https://catppuccin.com/) Latte Light and Mocha Dark for [MarkEdit](https://github.com/MarkEdit-app/MarkEdit).

- [CSS theme](dist/markedit-theme-catppuccin.css) for **MarkEdit v1.38.0+**, following the editor window's appearance and preserving font family, size, and spacing settings.
- [Legacy JavaScript theme](dist/markedit-theme-catppuccin.js), retained for compatibility with older builds and using [MarkEdit-theming](https://github.com/MarkEdit-app/MarkEdit-theming).

<img width="344" title="Catppuccin Light" src="https://github.com/user-attachments/assets/4106bb2b-c312-4213-aff3-40544be634cc" /> <img width="344" title="Catppuccin Dark" src="https://github.com/user-attachments/assets/4c836437-acc2-461f-8805-7d8bb36d4b90" />

For CSS customization, see MarkEdit's [Theming guide](https://github.com/MarkEdit-app/MarkEdit/wiki/Theming). Keep personal overrides in `editor.css` instead of modifying the installed theme.

## Installation

Install from the [MarkEdit Extension Registry](https://markedit-app.github.io/extensions/#markedit-theme-catppuccin).

Fresh CSS installations select Catppuccin for both appearances without restarting. When updating an enabled JavaScript installation to CSS, relaunch once to select Latte and Mocha automatically. Legacy flavor settings and customizations are not transferred.

For the alternative dark-only flavors, install [Frappé](https://markedit-app.github.io/extensions/#markedit-theme-catppuccin-frappe) or [Macchiato](https://markedit-app.github.io/extensions/#markedit-theme-catppuccin-macchiato) separately and choose it in Settings.

## Settings

The CSS theme works like a built-in theme: choose its Latte and Mocha palettes in **Settings**. Switching CSS themes does not require restarting.

The following configuration applies **only to the legacy JavaScript build**. In [settings.json](https://github.com/MarkEdit-app/MarkEdit/wiki/Customization#advanced-settings), its defaults are:

```json
{
  "extension.markeditThemeCatppuccin": {
    "enabledMode": "both",
    "lightTheme": "latte",
    "darkTheme": "mocha"
  }
}
```

- `enabledMode`: Enabled color scheme (`both`, `light`, `dark`, or `none` to disable).
- `lightTheme`: Flavor used in light mode; defaults to `latte`, Catppuccin's only light palette.
- `darkTheme`: Flavor used in dark mode; choose `frappe`, `macchiato`, or `mocha` (the default).

> Extension settings require MarkEdit 1.24.0 or later.

For legacy color overrides, see the [MarkEdit-theming customization guide](https://github.com/MarkEdit-app/MarkEdit-theming/wiki#customization).

## Development

The [CSS stylesheets](dist/) are authored directly and need no build step.

`yarn install && yarn build` rebuilds the **legacy JavaScript** locally in `dist`, preserving the CSS files. It does not install or copy either build into MarkEdit.

## Credits

The palettes and syntax colors are adapted from [Catppuccin for CodeMirror](https://github.com/catppuccin/codemirror) v1.0.1 and the [Catppuccin palette](https://github.com/catppuccin/palette) v1.7.1. Markdown and editor controls are adapted to MarkEdit. Attribution and the MIT license are included in the stylesheets.
