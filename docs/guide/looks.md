---
title: Appearance
---

# Appearance

Choose a theme in Settings, Look or in the Theme menu under your account. The terminal takes the theme's colors too, unless you picked a color scheme for it. Density controls how much fits on screen.

| Kind                         | Themes                                                                                                                                                                                                                                    |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dark                         | Dark, Midnight (close to black), Black (for OLED screens), Ayu Dark, Catppuccin, Dracula, Everforest, GitHub dark, Gruvbox, Kanagawa, Monokai, Night Owl, Nord, One Dark, Rosé Pine, Solarized, Synthwave '84, Tokyo Night, Original dark |
| Light                        | Light, Catppuccin Latte, GitHub light, Gruvbox light, One Light, Rosé Pine Dawn, Solarized light, Original light                                                                                                                          |
| High contrast and colorblind | High contrast dark and light, Colorblind dark and light                                                                                                                                                                                   |

Same as the computer switches between Dark and Light with your system.

## Interface font

Pick Interface font in Settings, Look: System default, a common font, or Custom with the name of a font installed on your device. It changes the interface only, not the terminal, and wins over the theme's font. It follows your account to other devices, and a font picked in 26.12 comes back.

## Language, dates and times

Pick the language in Settings, Look. Arabic and Hebrew turn the interface right to left. Terminals, code, paths and addresses stay left to right.

Under Advanced, pick the Time format, Date order and Time zone. Automatic follows the language. These follow your account to other devices, and alerts use them too.

## Community themes

Community themes are shared through the [Termix Registry](https://github.com/Termix-SSH/Termix-Registry). In Settings, Look, search the community themes, then press Apply, or Use as my own theme to change it. Import from URL loads a theme file from a public address, up to 32 KB. An admin can point Termix at another list with `TERMIX_THEMES_REGISTRY_URL`.

To share your own, see [Make your own theme](/develop/themes#submit).

## Colors

Set Accent color with a swatch or choose your own. It colors controls, the Termix logo and the browser tab icon. Clear your choice to use the theme's accent.

Pick a theme and press Make your own theme from this one. Search the editor for a token, such as a color, corner size or font. Changes show as you edit. You can reset each token and the editor warns about low contrast. Press Save as your theme to keep your changes. You can import and export a theme file. Admins can share themes and set a server default. See [Make your own theme](/develop/themes).
