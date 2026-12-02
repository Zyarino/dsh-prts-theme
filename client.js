/**
 * PRTS theme for the DSH Web GUI.
 *
 * Design source: MooncellWiki/prts-design (Storybook at
 * https://mooncellwiki.github.io/prts-design/storybook/), MIT.
 * Two registered themes ride the two PRTS palettes:
 *   - `prts-dark`  "终端" — in-game terminal: #0f0f10 canvas, #18d1ff cyan accent.
 *   - `prts-light` "日间" — the site palette: #f5f5f5 canvas, #0098dc blue accent.
 * Both are alias-token overrides over the built-in palettes, plus one small
 * shell stylesheet that squares every corner (the PRTS frame language) and
 * tints the elevation hairline.
 *
 * The Appearance row only offers light/dark/system, so this bundle registers
 * its own General-settings row and remembers the choice in localStorage;
 * picking a built-in appearance surrenders the skin.
 */
window.__ModuleLoader__.load({
  id: '@local/prts-theme',
  factory(require) {
    const React = require('react')

;
    const h = React.createElement;

    const STORAGE_KEY = 'prts-theme:choice';
    const CHOICES = [
      { id: 'prts-dark', label: '终端', hint: '暗色终端界面' },
      { id: 'prts-light', label: '日间', hint: '站点亮色界面' },
      { id: 'default', label: '默认', hint: '跟随系统外观' },
    ];
    const PRTS_IDS = ['prts-dark', 'prts-light'];

    /** PRTS "终端" (dark) palette. Values from packages/tokens, in-game terminal set. */

    /* Alias tokens the curated table does not name, auto-derived from the
       prts-design palette so charts, diffs and tooltips follow too. */
    const PRTS_EXTRA_DARK = {
      '--dsw-alias-bg-mask-2': 'rgba(11, 12, 13, 0.2)',
      '--dsw-alias-bg-mask-3': 'rgba(11, 12, 13, 0.48)',
      '--dsw-alias-bg-mask-drop': 'rgba(45, 46, 48, 0.7)',
      '--dsw-alias-bg-mask-photo': 'rgba(11, 12, 13, 0.88)',
      '--dsw-alias-border-l2-darkmode-thin': 'rgba(255, 255, 255, 0.06)',
      '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(26, 27, 28, 0.36)',
      '--dsw-alias-state-success-tertiary': '#2d2e30',
      '--dsw-alias-state-warn-tertiary': '#232425',
      '--dsw-specific-file-upload-track': 'rgba(11, 12, 13, 0.08)',
      '--dsw-specific-login-input': '#1a1b1c',
      '--dsw-specific-sidebar-glass-collapsed-fill': 'rgba(255, 255, 255, 0.15)',
      '--dsw-specific-sidebar-glass-collapsed-hover': 'rgba(255, 255, 255, 0.2)',
      '--dsw-specific-sidebar-glass-fill': 'rgba(255, 255, 255, 0.15)',
      '--dsw-specific-sidebar-glass-hover': 'rgba(255, 255, 255, 0.2)',
      '--dsw-specific-sidebar-right-flash': '#ffffff',
      '--dsw-specific-sidebar-tint': 'rgba(26, 27, 28, 0.5)',
      '--dsw-specific-sidebar-wash-bottom': 'rgba(93, 220, 255, 0.07)',
      '--dsw-specific-sidebar-wash-top': 'rgba(93, 220, 255, 0.08)',
    };

    const PRTS_EXTRA_LIGHT = {
      '--dsw-alias-bg-mask-2': 'rgba(29, 31, 32, 0.12)',
      '--dsw-alias-bg-mask-3': 'rgba(29, 31, 32, 0.48)',
      '--dsw-alias-bg-mask-drop': 'rgba(255, 255, 255, 0.7)',
      '--dsw-alias-bg-mask-photo': 'rgba(29, 31, 32, 0.88)',
      '--dsw-alias-border-l2-darkmode-thin': 'rgba(29, 31, 32, 0.1)',
      '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(29, 31, 32, 0.36)',
      '--dsw-alias-state-success-tertiary': '#eaf8f1',
      '--dsw-alias-state-warn-tertiary': '#fff6e8',
      '--dsw-specific-file-upload-track': 'rgba(29, 31, 32, 0.08)',
      '--dsw-specific-login-input': '#fafafa',
      '--dsw-specific-sidebar-glass-collapsed-hover': 'rgba(0, 90, 130, 0.06)',
      '--dsw-specific-sidebar-glass-fill': 'rgba(255, 255, 255, 0.55)',
      '--dsw-specific-sidebar-glass-hover': 'rgba(255, 255, 255, 0.3)',
      '--dsw-specific-sidebar-right-flash': '#22bbff',
      '--dsw-specific-sidebar-wash-bottom': 'rgba(93, 220, 255, 0.09)',
      '--dsw-specific-sidebar-wash-bottom-clear': 'rgba(93, 220, 255, 0.0)',
      '--dsw-specific-sidebar-wash-top': 'rgba(93, 220, 255, 0.1)',
      '--dsw-specific-sidebar-wash-top-clear': 'rgba(93, 220, 255, 0.0)',
    };

    const DARK_TOKENS = {
      ...PRTS_EXTRA_DARK,
      // Canvas and surfaces
      '--dsw-alias-bg-base': '#0f0f10',
      '--dsw-alias-bg-layer-1': '#1a1b1c',
      '--dsw-alias-bg-layer-2': '#232425',
      '--dsw-alias-bg-layer-3': '#2d2e30',
      '--dsw-alias-bg-overlay': '#232425',
      '--dsw-alias-bg-mask-1': 'rgba(0, 0, 0, 0.62)',
      '--dsw-alias-bg-skeleton': 'rgba(255, 255, 255, 0.07)',
      '--dsw-alias-bg-multi-select': '#1f2122',
      '--dsw-alias-bg-module-platform': '#232425',
      '--dsw-alias-bg-document-preview': '#141516',
      '--dsw-alias-bg-document-selection': 'rgba(24, 209, 255, 0.28)',
      '--dsw-alias-label-document-preview': '#c9c9c9',

      // Lines
      '--dsw-alias-border-l1': '#262729',
      '--dsw-alias-border-l2': '#2f3133',
      '--dsw-alias-border-l3': '#3a3d40',
      '--dsw-alias-border-l4': '#4a4c4f',
      '--dsw-alias-border-inverted': 'rgba(255, 255, 255, 0.06)',
      '--dsw-alias-border-inverted2': 'rgba(255, 255, 255, 0.08)',
      '--dsw-alias-border-selected': '#18d1ff',

      // Brand and buttons
      '--dsw-alias-brand-primary': '#18d1ff',
      '--dsw-alias-brand-primary-invert': '#f0f0f0',
      '--dsw-alias-brand-text': '#18d1ff',
      '--dsw-alias-button-primary-fill': '#18d1ff',
      '--dsw-alias-button-primary-hover': '#7ee5ff',
      '--dsw-alias-button-primary-dimmed': '#166b80',
      '--dsw-alias-button-contrast-fill': '#f0f0f0',
      '--dsw-alias-button-elevated-fill': '#2a2c2e',
      '--dsw-alias-button-floating-fill': '#202122',
      '--dsw-alias-button-floating-hover': '#2c2e30',
      '--dsw-alias-button-ghost-active-fill': '#2a2c2e',
      '--dsw-alias-button-ghost-active-hover': '#333638',
      '--dsw-alias-button-ghost-active-border': '#4a4c4f',
      '--dsw-alias-button-info-fill': '#18d1ff',
      '--dsw-alias-button-info-hover': '#22bbff',
      '--dsw-alias-button-tool-bar-fill': 'rgba(49, 49, 49, 0.6)',
      '--dsw-alias-button-tool-bar-hover': 'rgba(60, 61, 63, 0.7)',

      // Labels
      '--dsw-alias-label-on-color': '#04161c',
      '--dsw-alias-label-primary': '#f0f0f0',
      '--dsw-alias-label-primary-bluish': '#f0f0f0',
      '--dsw-alias-label-primary-dimmed': '#d5d7d8',
      '--dsw-alias-label-primary-inverted': '#181818',
      '--dsw-alias-label-primary-foreground': '#0f0f10',
      '--dsw-alias-label-secondary': '#c9c9c9',
      '--dsw-alias-label-tertiary': '#9c9e9f',
      '--dsw-alias-label-caption': '#6f7071',
      '--dsw-alias-label-dimmed': '#4a4b4c',
      '--dsw-alias-label-shimmer': 'rgba(255, 255, 255, 0.38)',
      '--dsw-alias-label-deep-diving': '#5ddcff',
      '--dsw-alias-link': '#5ddcff',
      '--dsw-alias-menu-icon': '#d5d7d8',

      // States
      '--dsw-alias-state-business-primary': '#18d1ff',
      '--dsw-alias-state-business-tertiary': '#166b80',
      '--dsw-alias-state-done-primary': '#bf96ed',
      '--dsw-alias-state-error-primary': '#ff5c5c',
      '--dsw-alias-state-error-secondary': '#ff6237',
      '--dsw-alias-state-idle-primary': '#5b5d60',
      '--dsw-alias-state-success-primary': '#4fd18f',
      '--dsw-alias-state-success-secondary': '#6ce0a8',
      '--dsw-alias-state-warn-primary': '#ffb340',
      '--dsw-alias-state-warn-secondary': '#ffc90e',
      '--dsw-alias-state-warn-label': '#ffc90e',

      // Interaction
      '--dsw-alias-interactive-bg-hover': 'rgba(255, 255, 255, 0.06)',
      '--dsw-alias-interactive-bg-active': 'rgba(255, 255, 255, 0.11)',
      '--dsw-alias-interactive-bg-hover-solid': '#2a2c2e',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(24, 209, 255, 0.16)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(255, 92, 92, 0.16)',
      '--dsw-alias-switch-thumb': '#8d8d8d',

      // Chrome: sidebar, menus, cards
      '--dsw-specific-sidebar-fill': '#141516',
      '--dsw-specific-menu': 'rgba(24, 25, 26, 0.88)',
      '--dsw-menu-surface-fill': 'rgba(24, 25, 26, 0.72)',
      '--dsw-alias-menu-group-header-fill': 'rgba(24, 25, 26, 0.94)',
      '--dsw-specific-selector': '#1f2122',
      '--dsw-specific-input-major': '#1a1b1c',
      '--dsw-specific-tip': '#202122',
      '--dsw-specific-sidebar-nav-item-active': '#26282a',
      '--dsw-specific-sidebar-nav-item-active-accent': '#1c6f85',
      '--dsw-alias-card-fill': '#1a1b1c',
      '--dsw-alias-card-fill-hover': '#202122',
      '--dsw-alias-card-tile-fill': 'rgba(255, 255, 255, 0.04)',
      '--dsw-alias-settings-card-fill': '#1a1b1c',
      '--dsw-alias-settings-card-stroke': '#2f3133',
      '--dsw-alias-trajectory-accent': '#18d1ff',
      '--dsw-alias-turn-trigger-bg': '#232425',
      '--dsw-alias-turn-trigger-bg-hover': '#2a2c2e',

      // Code and markdown
      '--dsw-alias-markdown-code-block': '#141516',
      '--dsw-alias-markdown-code-block-banner': '#1a1b1c',
      '--dsw-alias-markdown-code-segment-selected': '#2a2c2e',
      '--dsw-alias-markdown-code-segment-unselected': '#141516',
      '--dsw-alias-markdown-inline-code': '#232425',
      '--dsw-alias-markdown-placeholder': '#232425',
      '--dsw-alias-markdown-tag': '#232425',
      '--dsw-alias-markdown-citation': '#2a2c2e',
      '--dsw-alias-code-diff-added': 'rgba(79, 209, 143, 0.16)',
      '--dsw-alias-code-diff-deleted': 'rgba(255, 92, 92, 0.16)',
      '--dsw-alias-file-diff-added-bg': '#14261c',
      '--dsw-alias-file-diff-added-gutter': '#101d16',
      '--dsw-alias-file-diff-added-marker': '#4fd18f',
      '--dsw-alias-file-diff-deleted-bg': '#2a1719',
      '--dsw-alias-file-diff-deleted-gutter': '#1d1012',
      '--dsw-alias-file-diff-deleted-marker': '#ff5c5c',

      // Overlays
      '--dsw-alias-toast-bg': '#232425',
      '--dsw-alias-toast-label': '#f0f0f0',
      '--dsw-alias-toast-action': '#18d1ff',
      '--dsw-alias-tooltip-bg': '#1a1b1c',
      '--dsw-alias-tooltip-label': '#f0f0f0',
      '--dsw-alias-hovercard-bg': '#1a1b1c',
      '--dsw-alias-hovercard-label-primary': '#f0f0f0',
      '--dsw-alias-hovercard-label-secondary': '#c9c9c9',
      '--dsw-alias-hovercard-label-tertiary': '#9c9e9f',
      '--dsw-alias-hovercard-state-done': '#bf96ed',
      '--dsw-alias-hovercard-state-error': '#ff5c5c',

      // Scrollbars, charts, JSON tree
      '--dsw-alias-scrollbar-bg-l1': '#3b3d40',
      '--dsw-alias-scrollbar-bg-l2': '#46484b',
      '--dsw-alias-scrollbar-hover-l1': '#4a4c4f',
      '--dsw-alias-scrollbar-hover-l2': '#585a5e',
      '--dsw-alias-chart-messages': '#18d1ff',
      '--dsw-alias-chart-system': '#6f7071',
      '--dsw-alias-chart-tools': '#bf96ed',
      '--dsw-alias-json-tree-keyword': '#7ee5ff',
      '--dsw-alias-json-tree-number': '#7ee5ff',
      '--dsw-alias-json-tree-string': '#ff9433',
      '--dsw-alias-json-tree-property': '#4fd18f',
      '--dsw-alias-json-tree-punctuation': '#d5d7d8',
      '--dsw-alias-json-tree-icon': '#9c9e9f',
      '--dsw-alias-json-tree-hover': 'rgba(24, 209, 255, 0.06)',

      // Conversation bubbles and illustrations
      '--dsw-specific-bubble': '#232425',
      '--dsw-specific-bubble-highlight': '#2d2e30',
      '--dsw-specific-guide-hero': '#2a2c2e',
      '--dsw-alias-illustration-background': '#1a1b1c',
      '--dsw-alias-illustration-surface': '#232425',
      '--dsw-alias-illustration-backing': '#141516',
      '--dsw-alias-illustration-detail': '#8d8d8d',
      '--dsw-alias-illustration-inset': '#141516',
      '--dsw-alias-illustration-shadow': '#141516',
    };

    /** PRTS "日间" (light) palette. Values from packages/tokens, site set. */
    const LIGHT_TOKENS = {
      ...PRTS_EXTRA_LIGHT,
      // Canvas and surfaces
      '--dsw-alias-bg-base': '#f5f5f5',
      '--dsw-alias-bg-layer-1': '#ffffff',
      '--dsw-alias-bg-layer-2': '#f5f5f5',
      '--dsw-alias-bg-layer-3': '#ebebeb',
      '--dsw-alias-bg-overlay': '#ffffff',
      '--dsw-alias-bg-mask-1': 'rgba(15, 15, 16, 0.55)',
      '--dsw-alias-bg-skeleton': 'rgba(0, 0, 0, 0.06)',
      '--dsw-alias-bg-multi-select': '#eef0f1',
      '--dsw-alias-bg-document-preview': '#eef0f1',
      '--dsw-alias-bg-document-selection': 'rgba(0, 152, 220, 0.25)',
      '--dsw-alias-label-document-preview': '#454647',

      // Lines
      '--dsw-alias-border-l1': '#e8eaeb',
      '--dsw-alias-border-l2': '#d9dbdc',
      '--dsw-alias-border-l3': '#c4c7c9',
      '--dsw-alias-border-l4': '#aeb2b5',
      '--dsw-alias-border-inverted': 'rgba(0, 0, 0, 0.05)',
      '--dsw-alias-border-inverted2': 'rgba(0, 0, 0, 0.08)',
      '--dsw-alias-border-selected': '#0098dc',

      // Brand and buttons
      '--dsw-alias-brand-primary': '#0098dc',
      '--dsw-alias-brand-primary-invert': '#1d1f20',
      '--dsw-alias-brand-text': '#0072a8',
      '--dsw-alias-button-primary-fill': '#0098dc',
      '--dsw-alias-button-primary-hover': '#0075a9',
      '--dsw-alias-button-primary-dimmed': '#b8ddec',
      '--dsw-alias-button-contrast-fill': '#1d1f20',
      '--dsw-alias-button-elevated-fill': '#ffffff',
      '--dsw-alias-button-floating-fill': '#ffffff',
      '--dsw-alias-button-floating-hover': '#f5f5f5',
      '--dsw-alias-switch-thumb': '#ffffff',

      // Labels
      '--dsw-alias-label-on-color': '#ffffff',
      '--dsw-alias-label-primary': '#1d1f20',
      '--dsw-alias-label-primary-bluish': '#1d1f20',
      '--dsw-alias-label-primary-dimmed': '#2f3133',
      '--dsw-alias-label-primary-inverted': '#ffffff',
      '--dsw-alias-label-secondary': '#454647',
      '--dsw-alias-label-tertiary': '#626262',
      '--dsw-alias-label-caption': '#8d8d8d',
      '--dsw-alias-label-dimmed': '#b1b1b1',
      '--dsw-alias-label-shimmer': 'rgba(0, 0, 0, 0.22)',
      '--dsw-alias-label-deep-diving': '#0098dc',
      '--dsw-alias-link': '#0072a8',
      '--dsw-alias-menu-icon': '#535353',

      // States
      '--dsw-alias-state-business-primary': '#0098dc',
      '--dsw-alias-state-business-tertiary': '#b8ddec',
      '--dsw-alias-state-done-primary': '#9266b2',
      '--dsw-alias-state-error-primary': '#c8102e',
      '--dsw-alias-state-error-secondary': '#d83c3c',
      '--dsw-alias-state-idle-primary': '#8d8d8d',
      '--dsw-alias-state-success-primary': '#1f8f5f',
      '--dsw-alias-state-success-secondary': '#2fac78',
      '--dsw-alias-state-warn-primary': '#b86f00',
      '--dsw-alias-state-warn-secondary': '#eab841',
      '--dsw-alias-state-warn-label': '#b86f00',

      // Interaction
      '--dsw-alias-interactive-bg-hover': 'rgba(0, 0, 0, 0.05)',
      '--dsw-alias-interactive-bg-active': 'rgba(0, 0, 0, 0.09)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(0, 152, 220, 0.12)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(200, 16, 46, 0.10)',

      // Chrome: sidebar, menus, cards
      '--dsw-specific-sidebar-fill': '#fafafa',
      '--dsw-specific-menu': 'rgba(255, 255, 255, 0.78)',
      '--dsw-menu-surface-fill': 'rgba(255, 255, 255, 0.72)',
      '--dsw-alias-menu-group-header-fill': 'rgba(250, 250, 250, 0.94)',
      '--dsw-specific-selector': '#eef0f1',
      '--dsw-specific-input-major': '#ffffff',
      '--dsw-specific-tip': '#f5f5f5',
      '--dsw-specific-sidebar-nav-item-active': '#ebebeb',
      '--dsw-specific-sidebar-nav-item-active-accent': '#dcecf3',
      '--dsw-alias-card-fill': '#ffffff',
      '--dsw-alias-card-fill-hover': '#fafafa',
      '--dsw-alias-card-tile-fill': 'rgba(0, 0, 0, 0.03)',
      '--dsw-alias-settings-card-fill': '#ffffff',
      '--dsw-alias-settings-card-stroke': '#e8eaeb',
      '--dsw-alias-trajectory-accent': '#0098dc',
      '--dsw-alias-turn-trigger-bg': '#ebebeb',
      '--dsw-alias-turn-trigger-bg-hover': '#e0e3e4',

      // Code and markdown
      '--dsw-alias-markdown-code-block': '#eef0f1',
      '--dsw-alias-markdown-code-block-banner': '#f5f5f5',
      '--dsw-alias-markdown-code-segment-selected': '#ebebeb',
      '--dsw-alias-markdown-code-segment-unselected': '#eef0f1',
      '--dsw-alias-markdown-inline-code': '#ebebeb',
      '--dsw-alias-markdown-placeholder': '#ebebeb',
      '--dsw-alias-markdown-tag': '#ebebeb',
      '--dsw-alias-markdown-citation': '#eef0f1',
      '--dsw-alias-code-diff-added': 'rgba(31, 143, 95, 0.12)',
      '--dsw-alias-code-diff-deleted': 'rgba(200, 16, 46, 0.10)',
      '--dsw-alias-file-diff-added-bg': '#eaf6ef',
      '--dsw-alias-file-diff-added-gutter': '#e0f0e6',
      '--dsw-alias-file-diff-added-marker': '#1f8f5f',
      '--dsw-alias-file-diff-deleted-bg': '#fbecee',
      '--dsw-alias-file-diff-deleted-gutter': '#f6e0e3',
      '--dsw-alias-file-diff-deleted-marker': '#c8102e',

      // Overlays
      '--dsw-alias-toast-bg': '#1d1f20',
      '--dsw-alias-toast-label': '#ffffff',
      '--dsw-alias-toast-action': '#5ddcff',
      '--dsw-alias-tooltip-bg': '#1d1f20',
      '--dsw-alias-tooltip-label': '#ffffff',
      '--dsw-alias-hovercard-bg': '#1d1f20',
      '--dsw-alias-hovercard-label-primary': '#ffffff',
      '--dsw-alias-hovercard-label-secondary': '#c9c9c9',
      '--dsw-alias-hovercard-label-tertiary': '#9c9e9f',
      '--dsw-alias-hovercard-state-done': '#bf96ed',
      '--dsw-alias-hovercard-state-error': '#ff5c5c',

      // Scrollbars, charts, JSON tree
      '--dsw-alias-scrollbar-bg-l1': '#c4c7c9',
      '--dsw-alias-scrollbar-bg-l2': '#b1b1b1',
      '--dsw-alias-scrollbar-hover-l1': '#aeb2b5',
      '--dsw-alias-scrollbar-hover-l2': '#8d8d8d',
      '--dsw-alias-chart-messages': '#0098dc',
      '--dsw-alias-chart-system': '#8d8d8d',
      '--dsw-alias-chart-tools': '#9266b2',
      '--dsw-alias-json-tree-keyword': '#0072a8',
      '--dsw-alias-json-tree-number': '#0072a8',
      '--dsw-alias-json-tree-string': '#c82a36',
      '--dsw-alias-json-tree-property': '#1f8f5f',
      '--dsw-alias-json-tree-punctuation': '#1d1f20',
      '--dsw-alias-json-tree-icon': '#8d8d8d',
      '--dsw-alias-json-tree-hover': 'rgba(0, 152, 220, 0.06)',

      // Conversation bubbles and illustrations
      '--dsw-specific-bubble': '#eef5f8',
      '--dsw-specific-bubble-highlight': '#dcecf3',
      '--dsw-specific-guide-hero': '#ebebeb',
      '--dsw-alias-illustration-background': '#f5f5f5',
      '--dsw-alias-illustration-surface': '#ffffff',
      '--dsw-alias-illustration-backing': '#ebebeb',
      '--dsw-alias-illustration-detail': '#8d8d8d',
      '--dsw-alias-illustration-inset': '#ebebeb',
      '--dsw-alias-illustration-shadow': '#e8eaeb',
    };

    /**
     * PRTS frame language: the design system cuts almost every corner square
     * and outlines raised surfaces with a hairline. Radii and the elevation
     * stroke are plain CSS, so the skin carries them in one stylesheet that
     * only applies while a PRTS theme is active.
     */
    /**
     * The palette travels in this stylesheet, not only through the theme
     * service: ui-theme restores its persisted preference (usually `system`)
     * right after mount, which would otherwise repaint the app with built-in
     * tokens on every reload. `!important` beats the presenter's inline
     * custom properties, so the PRTS palette survives that restore until the
     * user really picks a built-in appearance.
     */
    const tokenRules = (selector, tokens) => {
      const body = Object.keys(tokens)
        .map((name) => `  ${name}: ${tokens[name]} !important;`)
        .join('\n');
      return `${selector} {\n${body}\n}\n`;
    };
    const TOKEN_CSS =
      "html[data-prts-theme='dark'] { color-scheme: dark; }\n" +
      "html[data-prts-theme='light'] { color-scheme: light; }\n" +
      tokenRules("html[data-prts-theme='dark'] body", DARK_TOKENS) +
      tokenRules("html[data-prts-theme='light'] body", LIGHT_TOKENS);

    const STYLE = `
html[data-prts-theme] body {
  --dsw-radius-xs: 2px;
  --dsw-radius-sm: 2px;
  --dsw-radius-md: 3px;
  --dsw-radius-lg: 4px;
  --dsw-radius-xl: 4px;
  --dsw-radius-panel: 6px;
}
html[data-prts-theme='dark'] body { --dsw-elevation-stroke-color: rgba(24, 209, 255, 0.20); }
html[data-prts-theme='light'] body { --dsw-elevation-stroke-color: rgba(0, 152, 220, 0.24); }
html[data-prts-theme='dark'] ::selection { background: rgba(24, 209, 255, 0.30); color: #f0f0f0; }
html[data-prts-theme='light'] ::selection { background: rgba(0, 152, 220, 0.24); color: #1d1f20; }

/* ---------- PRTS chrome: redrawn controls ---------- */
html[data-prts-theme] body {
  --prts-accent: #18d1ff;
  --prts-accent-soft: rgba(24, 209, 255, 0.13);
  --prts-accent-line: rgba(24, 209, 255, 0.42);
  --prts-hairline: rgba(255, 255, 255, 0.10);
  --prts-ink: #eafaff;
  --prts-cta-bg: linear-gradient(180deg, rgba(24, 209, 255, 0.18), rgba(24, 209, 255, 0.05) 62%, rgba(24, 209, 255, 0.02)), #16171a;
  --prts-cta-fg: #eafaff;
  --prts-go-bg: linear-gradient(180deg, #7ee5ff, #18d1ff 55%, #00b4e6);
  --prts-go-fg: #04161c;
  --prts-go-line: rgba(24, 209, 255, 0.55);
}
html[data-prts-theme='light'] body {
  --prts-accent: #0098dc;
  --prts-accent-soft: rgba(0, 152, 220, 0.10);
  --prts-accent-line: rgba(0, 152, 220, 0.45);
  --prts-hairline: rgba(29, 31, 32, 0.12);
  --prts-ink: #ffffff;
  --prts-cta-bg: linear-gradient(180deg, #1fa9e6, #0098dc);
  --prts-cta-fg: #ffffff;
  --prts-go-bg: linear-gradient(180deg, #26a9e4, #0098dc);
  --prts-go-fg: #ffffff;
  --prts-go-line: rgba(0, 117, 169, 0.55);
}

/* every rounded chrome edge goes square */
html[data-prts-theme] :where(
  button, [role='button'], [role='tab'], [role='menuitem'],
  input, textarea, select, kbd,
  [class*='card'], [class*='dialog'], [class*='popover'],
  [class*='menu'], [class*='tooltip'], [class*='chip'], [class*='badge']
) { border-radius: 2px !important; }

html[data-prts-theme] button,
html[data-prts-theme] [role='button'] {
  letter-spacing: 0.02em;
  transition: background-color 120ms linear, border-color 120ms linear, color 120ms linear;
}
html[data-prts-theme] button:focus-visible,
html[data-prts-theme] [role='button']:focus-visible,
html[data-prts-theme] [role='tab']:focus-visible {
  outline: 1px solid var(--prts-accent);
  outline-offset: 2px;
}

/* New session: a cut-corner CTA plate, not a pill */
html[data-prts-theme] button[class*='newSession'] {
  position: relative;
  border: 1px solid var(--prts-accent-line) !important;
  background: var(--prts-cta-bg) !important;
  color: var(--prts-cta-fg) !important;
  font-weight: 600;
  letter-spacing: 0.10em;
  clip-path: polygon(9px 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%, 0 9px);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.35);
}
html[data-prts-theme] button[class*='newSession']::before {
  content: '';
  position: absolute;
  top: 0;
  left: 12px;
  width: 52px;
  height: 2px;
  background: var(--prts-accent);
  pointer-events: none;
}
html[data-prts-theme] button[class*='newSession']:hover {
  border-color: var(--prts-accent) !important;
  box-shadow: inset 0 0 24px rgba(24, 209, 255, 0.18), 0 0 0 1px rgba(24, 209, 255, 0.20);
}
html[data-prts-theme] button[class*='newSession']:active { transform: translateY(1px); }
html[data-prts-theme] [class*='newSessionLabel'] {
  letter-spacing: 0.14em;
  font-size: 12.5px;
  text-transform: uppercase;
}
html[data-prts-theme] [class*='newSessionShortcut'] {
  border: 1px solid var(--prts-hairline);
  border-radius: 2px;
  padding: 1px 5px;
  font-size: 10px;
  letter-spacing: 0.06em;
  color: var(--dsw-alias-label-tertiary);
  background: rgba(255, 255, 255, 0.04);
}

/* Toolbar icon buttons: hairline squares */
html[data-prts-theme] button[class*='iconButton'] {
  border: 1px solid transparent;
  border-radius: 2px !important;
  color: var(--dsw-alias-label-secondary);
}
html[data-prts-theme] button[class*='iconButton']:hover {
  border-color: var(--prts-accent-line);
  background: var(--prts-accent-soft);
  color: var(--prts-ink);
}

/* Sidebar rows: hover wash plus a 2px accent bar when active */
html[data-prts-theme] [class*='panelRow']:hover,
html[data-prts-theme] [class*='panelEntry']:hover { background: var(--prts-accent-soft); }
html[data-prts-theme] [class*='panelEntryActive'],
html[data-prts-theme] [class*='panelRow'][aria-expanded='true'] {
  box-shadow: inset 2px 0 0 var(--prts-accent);
  background: var(--prts-accent-soft);
}

/* Primary / send buttons: chamfered cyan plate with dark glyph */
html[data-prts-theme] button[class*='primary'] {
  background: var(--prts-go-bg) !important;
  color: var(--prts-go-fg) !important;
  border: 1px solid var(--prts-go-line) !important;
  clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
  box-shadow: 0 2px 12px rgba(24, 209, 255, 0.22);
}
html[data-prts-theme] button[class*='primary']:hover:not(:disabled) { filter: brightness(1.08); }
html[data-prts-theme] button[class*='primary']:disabled { filter: grayscale(0.35) brightness(0.9); }

/* Add / select affordances in the composer */
html[data-prts-theme] button[class*='add'] {
  border-radius: 2px !important;
  border: 1px solid var(--prts-hairline) !important;
  background: transparent !important;
  color: var(--dsw-alias-label-secondary) !important;
}
html[data-prts-theme] button[class*='add']:hover {
  border-color: var(--prts-accent-line) !important;
  color: var(--prts-ink) !important;
  background: var(--prts-accent-soft) !important;
}
html[data-prts-theme] kbd {
  border: 1px solid var(--prts-hairline);
  background: rgba(255, 255, 255, 0.04);
  padding: 1px 5px;
  font-size: 10.5px;
}

/* Tabs, menus, sidebar chrome */
html[data-prts-theme] [role='tab'][aria-selected='true'] {
  color: var(--prts-accent);
  box-shadow: inset 0 -2px 0 var(--prts-accent);
}
html[data-prts-theme] [role='menuitem']:hover,
html[data-prts-theme] [role='menuitemcheckbox']:hover,
html[data-prts-theme] [role='option']:hover {
  background: var(--prts-accent-soft);
}
html[data-prts-theme] [class*='topStrip'] {
  border-bottom: 1px solid var(--prts-hairline);
  box-shadow: 0 1px 0 rgba(24, 209, 255, 0.14);
}
html[data-prts-theme] [class*='footArea'],
html[data-prts-theme] [class*='settingsArea'] {
  border-top: 1px solid var(--prts-hairline);
}
html[data-prts-theme] [class*='older'] button {
  border: 1px solid var(--prts-hairline);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
}
html[data-prts-theme] [class*='older'] button:hover {
  border-color: var(--prts-accent-line);
  color: var(--prts-ink);
}
html[data-prts-theme] ::-webkit-scrollbar-thumb {
  border-radius: 0;
  background: var(--dsw-alias-scrollbar-bg-l1);
  border: 1px solid transparent;
  background-clip: content-box;
}
html[data-prts-theme] ::-webkit-scrollbar-thumb:hover {
  background: var(--prts-accent-line);
  background-clip: content-box;
}

/* Header controls + inline chips */
html[data-prts-theme] header button,
html[data-prts-theme] [data-conversation-header-leading] button {
  border-radius: 2px !important;
}
html[data-prts-theme] header button:hover,
html[data-prts-theme] [data-conversation-header-leading] button:hover {
  box-shadow: inset 0 0 0 1px var(--prts-accent-line);
}
html[data-prts-theme] [class*='select'] {
  border-radius: 2px !important;
}
html[data-prts-theme] kbd {
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* The PRTS theme row in Settings > General */
.dsh-prts-row { display: flex; flex-direction: column; gap: 10px; }
.dsh-prts-row__head { display: flex; align-items: baseline; gap: 8px; }
.dsh-prts-row__title { color: var(--dsw-alias-label-primary); font-size: 14px; font-weight: 500; }
.dsh-prts-row__tag {
  color: var(--dsw-alias-label-caption);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.dsh-prts-row__cubes { display: flex; flex-wrap: wrap; gap: 8px; }
.dsh-prts-cube {
  align-items: flex-start;
  appearance: none;
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-sm);
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 104px;
  padding: 10px 12px 9px;
  text-align: left;
  transition: background var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}
.dsh-prts-cube:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-prts-cube.is-selected {
  border-color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-interactive-bg-hover-accent);
  color: var(--dsw-alias-label-primary);
}
.dsh-prts-cube__mark {
  width: 100%;
  height: 3px;
  margin-bottom: 6px;
  background: var(--dsw-alias-border-l2);
}
.dsh-prts-cube.is-selected .dsh-prts-cube__mark { background: var(--dsw-alias-brand-primary); }
.dsh-prts-cube__label { font-size: 13px; font-weight: 500; }
.dsh-prts-cube__hint { color: var(--dsw-alias-label-caption); font-size: 11px; }
.dsh-prts-row__foot {
  color: var(--dsw-alias-label-caption);
  font-size: 11px;
  letter-spacing: 0.02em;
}
/* ---------- PRTS Progress: timeline meters ---------- */
/* Spec lifted from prts-design packages/css/src/components/progress.css:
   flat track (--ak-bg-surface-3), square 8px meter, accent fill, optional
   -45deg stripe reserve, .ak-progress-label typography. */
html[data-prts-theme] body {
  --prts-meter-track: #22262a;
  --prts-meter-edge: rgba(255, 255, 255, 0.12);
  --prts-meter-stripe: rgba(0, 0, 0, 0.24);
  --prts-meter-label: #8d8d8d;
}
html[data-prts-theme='light'] body {
  --prts-meter-track: #e3e7ea;
  --prts-meter-edge: rgba(29, 31, 32, 0.14);
  --prts-meter-stripe: rgba(0, 0, 0, 0.13);
  --prts-meter-label: #626262;
}

/* .ak-progress — flat track, square ends, hairline instead of a 0.5px border */
html[data-prts-theme] .timeline-progress {
  --prts-meter-fill: var(--dsw-alias-brand-primary);
  height: 8px;
  border: 0 !important;
  border-radius: 0 !important;
  background: var(--prts-meter-track) !important;
  box-shadow: inset 0 0 0 1px var(--prts-meter-edge);
  overflow: hidden;
}
html[data-prts-theme] .timeline-progress > span,
html[data-prts-theme] .timeline-progress[data-segmented] > [data-part] {
  border-radius: 0 !important;
  transition: width 320ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 180ms linear !important;
}

/* .ak-progress::before — plain meter fills flat with the accent */
html[data-prts-theme] .timeline-progress:not([data-segmented]) > span {
  background: var(--prts-meter-fill) !important;
}

/* .ak-progress--stripes — queued work reads as a striped reserve */
html[data-prts-theme] .timeline-progress[data-segmented] > [data-part='pending'] {
  background-color: var(--prts-meter-track) !important;
  background-image: repeating-linear-gradient(
    -45deg,
    transparent 0 4px,
    var(--prts-meter-stripe) 4px 8px
  ) !important;
}
html[data-prts-theme] .timeline-progress[data-segmented] > [data-part='blocked'] {
  background-color: var(--prts-meter-track) !important;
  background-image: repeating-linear-gradient(
    -45deg,
    transparent 0 3px,
    color-mix(in srgb, var(--dsw-alias-state-warn-primary) 34%, transparent) 3px 6px
  ) !important;
}

/* .ak-progress--segmented > i + i { gap } — hairline seams keep 100% exact */
html[data-prts-theme] .timeline-progress[data-segmented] > [data-part] + [data-part] {
  box-shadow: inset 1px 0 0 var(--prts-meter-track);
}
html[data-prts-theme] .timeline-progress:focus-visible {
  outline: 1px solid var(--prts-accent);
  outline-offset: 3px;
}

/* the sheen becomes a scan line rather than a gloss */
html[data-prts-theme] :is(
  .timeline-progress > [data-flow='true'],
  .timeline-progress:not([data-segmented])[data-status='active'] > span
):after {
  background: linear-gradient(
    100deg,
    transparent 26%,
    rgba(255, 255, 255, 0.18) 50%,
    transparent 74%
  ) !important;
}

/* .ak-progress-label — 600 label type, muted, percent in tabular numerals */
html[data-prts-theme] .timeline-dock-bar {
  border-radius: 2px !important;
  letter-spacing: 0.02em;
}
html[data-prts-theme] .timeline-dock-title {
  font-weight: 600;
  letter-spacing: 0.04em;
}
html[data-prts-theme] .timeline-dock-percent {
  font-family: var(--dsw-font-family-brand, inherit);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: color-mix(in srgb, var(--dsw-alias-brand-primary) 58%, var(--prts-meter-label));
  font-variant-numeric: tabular-nums;
}
html[data-prts-theme] .timeline-dock-action {
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 2px !important;
  color: var(--dsw-alias-label-secondary);
}
html[data-prts-theme] .timeline-dock-action:hover:not(:disabled) {
  border-color: var(--prts-accent-line);
  color: var(--dsw-alias-label-primary);
}

/* .ak-progress--sm — the inline meter on task rows */
html[data-prts-theme] .timeline-task .timeline-progress {
  height: 4px;
  box-shadow: none;
}

/* ---------- PRTS Dialog & Menu: surfaces, rails, headers ---------- */
/* Specs lifted from prts-design components/{dialog,dropdown,panel}.css:
   surface fill + 1px border + shadow-lg; head/foot split by hairlines with a
   short accent stub; menu items 7px/14px rows with a 2px left rail that lights
   up on hover; overlays dim with a 2px blur. */
:root,
html[data-prts-theme] body {
  --prts-scrim: rgba(6, 8, 10, 0.62);
  --prts-menu-fill: var(--dsw-alias-bg-layer-1);
  --prts-menu-hover: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
  --prts-menu-border: var(--dsw-alias-border-l2);
  --prts-dialog-shadow: 0 24px 64px rgba(0, 0, 0, 0.55), 0 2px 0 rgba(0, 0, 0, 0.3);
}

/* .ak-menu — square card, hairline border, flat top padding for the caption */
[role='menu'],
[role='listbox'] {
  --dsw-menu-surface-fill: var(--prts-menu-fill);
  padding: 4px 0 0;
  border: 1px solid var(--prts-menu-border);
  border-radius: 0 !important;
  background: transparent;
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.42), inset 0 0 0 1px rgba(255, 255, 255, 0.03);
  backdrop-filter: none;
}
[role='menu'] > div:first-child,
[role='listbox'] > div:first-child {
  border-radius: 0 !important;
  backdrop-filter: none;
}

/* .ak-menu__item — 2px rail stays transparent until hover / current */
[role='menuitem'],
[role='menuitemradio'],
[role='menuitemcheckbox'],
[role='option'] {
  border-left: 2px solid transparent;
  border-radius: 0 !important;
  padding: 7px 14px;
  gap: 8px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--dsw-alias-label-primary);
  transition: background-color 90ms linear, border-color 90ms linear, color 90ms linear;
}
[role='menuitem']:hover,
[role='menuitem']:focus-visible,
[role='menuitemradio']:hover,
[role='menuitemradio']:focus-visible,
[role='menuitemcheckbox']:hover,
[role='menuitemcheckbox']:focus-visible,
[role='option']:hover,
[role='option']:focus-visible,
[role='menuitem'][data-highlighted],
[role='option'][data-highlighted] {
  background: var(--prts-menu-hover) !important;
  border-left-color: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary);
  outline: none;
}
[role='menuitem'][aria-checked='true'],
[role='menuitemradio'][aria-checked='true'],
[role='menuitemcheckbox'][aria-checked='true'],
[role='option'][aria-selected='true'] {
  color: var(--dsw-alias-brand-primary);
  border-left-color: var(--dsw-alias-brand-primary);
}
[role='menuitem'][aria-disabled='true'],
[role='option'][aria-disabled='true'] {
  color: var(--dsw-alias-label-tertiary);
  border-left-color: transparent;
  background: none !important;
}
[role='menu'] [role='separator'],
[role='listbox'] [role='separator'] {
  height: 1px;
  margin: 4px 0;
  border: 0;
  background: var(--dsw-alias-border-l1);
}
[role='menu'] [role='menuitem'] > span:first-child,
[role='menu'] [role='menuitem'] > svg:first-child {
  color: var(--dsw-alias-label-tertiary);
  flex: none;
}
[role='menu'] [role='menuitem']:hover > span:first-child,
[role='menu'] [role='menuitem']:hover > svg:first-child {
  color: var(--dsw-alias-brand-primary);
}
[role='menu'] [role='menuitem'] > span:last-child {
  letter-spacing: 0.01em;
}

/* .ak-dialog — square plate, 1px hairline, accent stub on the top edge */
[role='dialog'][aria-modal='true'],
[role='alertdialog'] {
  position: relative;
  border: 1px solid var(--prts-menu-border);
  border-radius: 0 !important;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: var(--prts-dialog-shadow);
}
[role='dialog'][aria-modal='true']::before,
[role='alertdialog']::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 84px;
  height: 2px;
  background: var(--dsw-alias-brand-primary);
  pointer-events: none;
  z-index: 2;
}
/* .ak-dialog::backdrop — dim once, blur 2px, no colour cast */
[role='presentation']:has(> [role='dialog'][aria-modal='true']) > [aria-hidden='true'] {
  background: var(--prts-scrim);
  backdrop-filter: blur(2px);
}
dialog[open] {
  border: 1px solid var(--prts-menu-border);
  border-radius: 0;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: var(--prts-dialog-shadow);
}
dialog[open]::backdrop {
  background: var(--prts-scrim);
  backdrop-filter: blur(2px);
}

/* settings-style dialogs: nav cells become PRTS list rows with the same rail */
[role='dialog'] nav button {
  border-radius: 0 !important;
  border-left: 2px solid transparent;
  transition: background-color 90ms linear, border-color 90ms linear, color 90ms linear;
}
[role='dialog'] nav button:hover {
  background: var(--prts-menu-hover);
}
[role='dialog'] nav button[aria-current='true'] {
  color: var(--dsw-alias-brand-primary);
  border-left-color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
}
[role='dialog'] nav button[aria-current='true'] span {
  color: inherit;
}
`;

    function readChoice() {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === 'default' || PRTS_IDS.includes(stored)) return stored;
      } catch (error) {
        /* storage can be unavailable; fall through to the first-run default */
      }
      return 'prts-dark';
    }

    function writeChoice(choice) {
      try {
        window.localStorage.setItem(STORAGE_KEY, choice);
      } catch (error) {
        /* keep the in-memory choice when storage is unavailable */
      }
    }

    /** One General-settings row: pick the PRTS skin or surrender to the built-in appearance. */
    function PrtsThemeRow(props) {
      const [choice, setChoice] = React.useState(() => props.readChoice());
      const select = (id) => {
        setChoice(id);
        props.selectTheme(id);
      };
      return h('div', { className: 'dsh-prts-row' },
        h('div', { className: 'dsh-prts-row__head' },
          h('span', { className: 'dsh-prts-row__title' }, 'PRTS 主题'),
          h('span', { className: 'dsh-prts-row__tag' }, 'TERMINAL / DAYLIGHT'),
        ),
        h('div', { className: 'dsh-prts-row__cubes' },
          CHOICES.map(entry => h('button', {
            key: entry.id,
            type: 'button',
            className: `dsh-prts-cube${choice === entry.id ? ' is-selected' : ''}`,
            'aria-pressed': choice === entry.id,
            onClick: () => select(entry.id),
          },
            h('span', { className: 'dsh-prts-cube__mark' }),
            h('span', { className: 'dsh-prts-cube__label' }, entry.label),
            h('span', { className: 'dsh-prts-cube__hint' }, entry.hint),
          )),
        ),
        h('div', { className: 'dsh-prts-row__foot' }, '配色取自 prts-design（MooncellWiki），选用内置外观即恢复默认皮肤。'),
      );
    }

    return {
      inject: ['theme', 'slots'],
      apply(ctx) {
        const theme = ctx.theme;
        const root = document.documentElement;

        const paintSelection = (preference) => {
          const skin = PRTS_IDS.includes(preference)
            ? (preference === 'prts-dark' ? 'dark' : 'light')
            : null;
          const paint = (el) => {
            if (!el) return;
            if (skin) el.setAttribute('data-prts-theme', skin);
            else el.removeAttribute('data-prts-theme');
          };
          paint(document.documentElement);
          paint(document.body);
        };

        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-prts-theme-style', '');
          style.textContent = STYLE;
          document.head.appendChild(style);
          const tokens = document.createElement('style');
          tokens.setAttribute('data-prts-theme-tokens', '');
          tokens.textContent = TOKEN_CSS;
          document.head.appendChild(tokens);
          return () => {
            style.remove();
            tokens.remove();
          };
        }, 'prts-theme: shell stylesheet');

        ctx.effect(
          () => theme.register({ id: 'prts-dark', colorScheme: 'dark', tokens: DARK_TOKENS }),
          'prts-theme: prts-dark registration',
        );
        ctx.effect(
          () => theme.register({ id: 'prts-light', colorScheme: 'light', tokens: LIGHT_TOKENS }),
          'prts-theme: prts-light registration',
        );

        // setTheme() is best effort: it keeps the service snapshot (and icon set)
        // in sync when the id is accepted, but the palette no longer depends on it.
        let lastPushed = null;
        const startedAt = Date.now();

        const pushTheme = (id) => {
          try {
            if (theme.getTheme().preference !== id) {
              lastPushed = { id, at: Date.now() };
              theme.setTheme(id);
            }
          } catch (error) {
            /* ids the service does not persist are simply skipped */
          }
        };

        const selectTheme = (id) => {
          writeChoice(id);
          if (id === 'default') {
            paintSelection('system');
            pushTheme('system');
            return;
          }
          paintSelection(id);
          pushTheme(id);
        };

        const initial = readChoice();
        if (PRTS_IDS.includes(initial)) {
          paintSelection(initial);
          pushTheme(initial);
        } else {
          paintSelection('system');
        }

        ctx.on('theme/change', (snapshot) => {
          if (
            lastPushed &&
            lastPushed.id === snapshot.preference &&
            Date.now() - lastPushed.at < 600
          ) {
            lastPushed = null;
            return;
          }
          const preference = snapshot.preference;
          if (PRTS_IDS.includes(preference)) {
            paintSelection(preference);
            return;
          }
          // Right after mount the service restores the persisted preference;
          // that is not a user gesture, so the stored skin stays put.
          if (Date.now() - startedAt < 2000) return;
          paintSelection(preference);
          writeChoice('default');
        });

        ctx.effect(() => ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'prts-theme',
          order: 12,
          inject: () => ({ readChoice, selectTheme }),
        }, PrtsThemeRow)), 'prts-theme: settings row');



      },
    };
  },
});
