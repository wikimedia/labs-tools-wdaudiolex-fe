# Codex in WDAudioLex

The frontend is React and stays React. Codex comes in three packages:

- `@wikimedia/codex`: Vue components. React cannot render them. Do not import them, and do not add Vue. The package stays so `codex.style.css` can style classes that are already in use.
- `@wikimedia/codex-design-tokens`: colours, sizes, and fonts, as CSS variables.
- `@wikimedia/codex-icons`: icons as SVG data.

This follows Option A in [PULA's Codex decision](https://gitlab.wikimedia.org/toolforge-repos/pulac/-/blob/main/docs/decisions/002-codex-in-react.md): restyle the existing components with tokens and icons, and keep their names.

`src/main.jsx` loads `@wikimedia/codex-design-tokens/theme-wikimedia-ui-root.css`. `src/index.css` adds the tokens that file leaves out: `sans-serif`, the serif heading font, a 2px corner, and a 32px control. New styles use `var(--color-base)` and the other Codex variables. `WikiThemeProvider` applies those tokens to the existing Material components.

Draw icons with `@wikimedia/codex-icons` through `CdxIcon`.
