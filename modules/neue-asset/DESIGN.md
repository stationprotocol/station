---
version: alpha
name: Neue
description: >-
  Neue is a modern, editorial documentation and publishing system for
  long-form reading and design-system reference. Its material thesis is paper
  and hairline: flat achromatic surfaces separated by 1px rules rather than
  shadow, with elevation reserved exclusively for things that float above the
  page. Its typographic thesis is one voice at two temperaments — a single
  geometric sans (DM Sans) carrying every reading and interface role at weight
  400/500 only, and a monospace (JetBrains Mono) that marks everything
  machine-authored: section numbers, token names, code. Colour is achromatic by
  default; chroma appears only where it carries meaning (status, syntax). All
  base token values in this file are the LIGHT theme; `themes.dark` overrides
  by role.

palette:
  # ---------------------------------------------------------------------------
  # 11-step OKLCH ramps per the org colour standard. Shade meanings are fixed:
  # 50 soft bg · 100 subtle fill · 200 interactive bg · 300 border · 400 muted
  # accent · 500 canonical · 600 hover · 700 active · 800 high emphasis ·
  # 900 strong contrast · 950 maximum depth.
  # Components NEVER reference these. They exist so semantic tokens have a
  # principled source and so a re-theme is a ramp swap, not a hunt.
  # ---------------------------------------------------------------------------
  neutral-0:     "oklch(1 0 0)"
  neutral-50:    "oklch(0.985 0 0)"
  neutral-100:   "oklch(0.97 0 0)"
  neutral-200:   "oklch(0.94 0 0)"
  neutral-300:   "oklch(0.89 0 0)"
  neutral-400:   "oklch(0.76 0 0)"
  neutral-500:   "oklch(0.62 0 0)"
  neutral-600:   "oklch(0.52 0 0)"
  neutral-700:   "oklch(0.44 0 0)"
  neutral-800:   "oklch(0.32 0 0)"
  neutral-900:   "oklch(0.18 0 0)"
  neutral-950:   "oklch(0.11 0 0)"

  red-50:        "oklch(0.97 0.014 25)"
  red-100:       "oklch(0.94 0.030 25)"
  red-200:       "oklch(0.88 0.060 25)"
  red-300:       "oklch(0.80 0.100 25)"
  red-400:       "oklch(0.68 0.160 25)"
  red-500:       "oklch(0.58 0.200 25)"
  red-600:       "oklch(0.52 0.200 25)"
  red-700:       "oklch(0.46 0.180 25)"
  red-800:       "oklch(0.39 0.150 25)"
  red-900:       "oklch(0.32 0.120 25)"
  red-950:       "oklch(0.22 0.080 25)"

  amber-50:      "oklch(0.97 0.020 75)"
  amber-100:     "oklch(0.95 0.040 75)"
  amber-200:     "oklch(0.90 0.070 75)"
  amber-300:     "oklch(0.83 0.100 75)"
  amber-400:     "oklch(0.72 0.120 75)"
  amber-500:     "oklch(0.62 0.120 75)"
  amber-600:     "oklch(0.50 0.110 75)"
  amber-700:     "oklch(0.44 0.100 75)"
  amber-800:     "oklch(0.37 0.085 75)"
  amber-900:     "oklch(0.30 0.070 75)"
  amber-950:     "oklch(0.21 0.050 75)"

  green-50:      "oklch(0.97 0.018 150)"
  green-100:     "oklch(0.94 0.036 150)"
  green-200:     "oklch(0.89 0.065 150)"
  green-300:     "oklch(0.81 0.095 150)"
  green-400:     "oklch(0.70 0.125 150)"
  green-500:     "oklch(0.60 0.135 150)"
  green-600:     "oklch(0.50 0.130 150)"
  green-700:     "oklch(0.43 0.115 150)"
  green-800:     "oklch(0.36 0.095 150)"
  green-900:     "oklch(0.29 0.075 150)"
  green-950:     "oklch(0.20 0.055 150)"

  blue-50:       "oklch(0.97 0.018 250)"
  blue-100:      "oklch(0.94 0.038 250)"
  blue-200:      "oklch(0.88 0.070 250)"
  blue-300:      "oklch(0.80 0.110 250)"
  blue-400:      "oklch(0.68 0.150 250)"
  blue-500:      "oklch(0.58 0.170 250)"
  blue-600:      "oklch(0.50 0.160 250)"
  blue-700:      "oklch(0.44 0.145 250)"
  blue-800:      "oklch(0.37 0.120 250)"
  blue-900:      "oklch(0.30 0.095 250)"
  blue-950:      "oklch(0.21 0.070 250)"

  # Categorical series for data visualisation. Hues are spaced around the
  # wheel and every entry is tuned to clear 3:1 against both page surfaces,
  # so a series colour is legible as a 2px line, not only as a fill.
  viz-1:         "oklch(0.55 0.160 250)"
  viz-2:         "oklch(0.58 0.145 150)"
  viz-3:         "oklch(0.58 0.180 25)"
  viz-4:         "oklch(0.60 0.125 75)"
  viz-5:         "oklch(0.55 0.170 305)"
  viz-6:         "oklch(0.60 0.110 195)"
  viz-7:         "oklch(0.52 0.140 335)"
  viz-8:         "oklch(0.62 0.130 115)"

colors:
  # ---- brand / action ------------------------------------------------------
  primary:            "oklch(0.18 0 0)"      # near-black; the single action colour
  primary-hover:      "oklch(0.28 0 0)"
  primary-active:     "oklch(0.12 0 0)"
  on-primary:         "oklch(0.98 0 0)"

  # ---- surfaces (ordinal, not semantic-depth) ------------------------------
  background:         "oklch(0.965 0 0)"     # page field
  surface:            "oklch(1 0 0)"         # cards, nav islands, inputs
  surface-2:          "oklch(0.98 0 0)"      # recessed wells, code, table zebra
  surface-3:          "oklch(0.95 0 0)"      # tracks, disabled fills, skeletons

  # ---- ink -----------------------------------------------------------------
  on-surface:         "oklch(0.18 0 0)"      # primary text
  on-surface-2:       "oklch(0.38 0 0)"      # secondary text, deks
  on-surface-3:       "oklch(0.52 0 0)"      # muted labels, captions, placeholders
  on-background:      "{colors.on-surface}"

  # ---- lines ---------------------------------------------------------------
  outline:            "oklch(0.92 0 0)"      # decorative hairline (non-essential)
  outline-soft:       "oklch(0.95 0 0)"      # internal dividers
  outline-strong:     "oklch(0.62 0 0)"      # boundary of an interactive control (>=3:1)

  # ---- focus + scrims ------------------------------------------------------
  focus:              "{colors.primary}"     # focus indicator colour
  focus-halo:         "oklch(0.18 0 0 / 0.16)"
  focus-offset:       "{colors.surface}"     # gap colour between control and ring
  scrim:              "oklch(0.18 0 0 / 0.05)"   # hover wash on ghost controls
  scrim-strong:       "oklch(0.18 0 0 / 0.09)"   # active wash
  overlay:            "oklch(0.14 0 0 / 0.44)"   # modal / drawer backdrop

  # ---- status (text- and icon-safe on surface..surface-3) ------------------
  error:              "oklch(0.52 0.20 25)"
  on-error:           "oklch(1 0 0)"            # label on a filled error control; was a literal in components.css
  success:            "oklch(0.50 0.13 150)"
  warning:            "oklch(0.50 0.11 75)"
  info:               "oklch(0.50 0.16 250)"
  error-surface:      "oklch(0.96 0.02 25)"
  success-surface:    "oklch(0.96 0.02 150)"
  warning-surface:    "oklch(0.96 0.03 75)"
  info-surface:       "oklch(0.96 0.02 250)"

  # ---- code / syntax (all >=4.5:1 on `code-surface`) -----------------------
  code-surface:       "{colors.surface-2}"
  code-gutter:        "oklch(0.52 0 0)"
  code-plain:         "oklch(0.28 0 0)"
  code-comment:       "oklch(0.52 0 0)"
  code-keyword:       "oklch(0.45 0.19 300)"
  code-string:        "oklch(0.45 0.13 150)"
  code-number:        "oklch(0.48 0.15 45)"
  code-function:      "oklch(0.45 0.17 255)"
  code-attr:          "oklch(0.48 0.14 80)"
  code-tag:           "oklch(0.48 0.19 20)"
  code-punctuation:   "oklch(0.55 0 0)"
  code-added:         "oklch(0.48 0.14 150)"
  code-removed:       "oklch(0.52 0.20 25)"
  code-highlight:     "oklch(0.18 0 0 / 0.06)"

  # ---- data visualisation ----------------------------------------------------
  # Series roles. Charts read these, never `palette.viz-*` directly, so a
  # product can re-map the series order without touching a chart config.
  series-1:           "{palette.viz-1}"
  series-2:           "{palette.viz-2}"
  series-3:           "{palette.viz-3}"
  series-4:           "{palette.viz-4}"
  series-5:           "{palette.viz-5}"
  series-6:           "{palette.viz-6}"
  series-7:           "{palette.viz-7}"
  series-8:           "{palette.viz-8}"
  chart-grid:         "oklch(0.92 0 0)"          # gridlines — decorative, not a boundary
  chart-axis:         "oklch(0.62 0 0)"          # axis rule and ticks (>=3:1)
  chart-label:        "oklch(0.52 0 0)"          # axis labels (>=4.5:1)
  chart-track:        "oklch(0.94 0 0)"          # the unfilled part of a bar/gauge
  chart-tooltip:      "oklch(0.18 0 0)"          # tooltip surface (inverted)
  on-chart-tooltip:   "oklch(0.98 0 0)"
  chart-tooltip-rule: "oklch(1 0 0 / 0.15)"     # tooltip title divider; was a literal in charts.css

  # ---- org standard aliases --------------------------------------------------
  # The colour standard names surfaces and text differently from this system.
  # Both vocabularies point at the same values; neither is a second source of
  # truth. Neue components use the names above; org tooling uses these.
  border:             "{colors.outline}"
  text:               "{colors.on-surface}"
  text-secondary:     "{colors.on-surface-2}"
  text-muted:         "{colors.on-surface-3}"

typography:
  headline-display:
    fontFamily: "DM Sans"
    fontSize: "56px"          # fluid: clamp(36px, 8vw, 56px) — ceiling recorded
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline-lg:
    fontFamily: "DM Sans"
    fontSize: "44px"          # fluid: clamp(32px, 6vw, 44px)
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline-md:
    fontFamily: "DM Sans"
    fontSize: "32px"          # fluid: clamp(26px, 4vw, 32px)
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  headline-sm:
    fontFamily: "DM Sans"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  headline-xs:
    fontFamily: "DM Sans"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body-lg:
    fontFamily: "DM Sans"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "-0.015em"
  body-md:
    fontFamily: "DM Sans"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  body-sm:
    fontFamily: "DM Sans"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  body-xs:
    fontFamily: "DM Sans"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label-lg:
    fontFamily: "DM Sans"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.2
  label-md:
    fontFamily: "DM Sans"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.2
  label-sm:
    fontFamily: "DM Sans"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.2
  caption-md:
    fontFamily: "DM Sans"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.65
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
  mono-xs:
    fontFamily: "JetBrains Mono"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"

spacing:
  # 4px rhythm scale
  s-1:  "4px"
  s-2:  "8px"
  s-3:  "12px"
  s-4:  "16px"
  s-5:  "20px"
  s-6:  "24px"
  s-7:  "32px"
  s-8:  "40px"
  s-9:  "48px"
  s-10: "64px"
  s-11: "80px"
  s-12: "112px"
  # named layout metrics
  gutter:          "16px"     # page inline padding, < sm
  gutter-md:       "24px"     # page inline padding, >= sm
  gutter-lg:       "32px"     # page inline padding, >= lg
  content:         "780px"    # primary reading container (was 640/720)
  wide:            "1120px"   # galleries, grids, tables that outgrow prose
  shell:           "1440px"   # outermost docs shell incl. rails
  rail:            "248px"    # BOTH shell rails — deliberately one token, so
                              # the two sides cannot drift apart
  sidebar:         "260px"    # persistent docs nav rail, >= lg
  toc:             "220px"    # "on this page" rail, >= xl
  measure:         "72ch"     # hard cap on prose line length
  nav-top:         "12px"     # float gap from the viewport top
  nav-h:           "56px"     # floating island height
  nav-stack:       "80px"     # nav-top + nav-h + nav-top
  scroll-offset:   "112px"    # derived: nav-stack + s-7. scroll-margin-top
                              # for anchor targets. Was 108px, which is
                              # nav-stack + 28px and 28px is not a step on
                              # the 4px scale; v1.0 records 112px.
  control-h:       "44px"     # default button / tap target
  control-h-sm:    "36px"
  control-h-lg:    "52px"
  field-h:         "48px"     # text input height
  tap-min:         "44px"     # minimum pointer target (WCAG 2.5.8 + margin)

rounded:
  none: "0px"
  xs:   "6px"
  sm:   "10px"
  md:   "16px"
  lg:   "24px"
  xl:   "32px"
  pill: "999px"
  full: "50%"

elevation:
  # Extension group. Each key is an elevation TIER; `components.*.shadow` names a
  # tier, never a raw shadow. Tiers are documented in "Elevation & Depth".
  flat:    "none"
  raised:  "0 1px 2px oklch(0.18 0 0 / 0.04), 0 2px 8px oklch(0.18 0 0 / 0.04)"
  float:   "0 2px 6px oklch(0.18 0 0 / 0.05), 0 12px 28px oklch(0.18 0 0 / 0.07)"
  popover: "0 4px 10px oklch(0.18 0 0 / 0.06), 0 18px 42px oklch(0.18 0 0 / 0.10)"
  modal:   "0 8px 20px oklch(0.18 0 0 / 0.08), 0 36px 72px oklch(0.18 0 0 / 0.16)"

motion:
  ease:             "cubic-bezier(0.22, 1, 0.36, 1)"
  ease-out:         "cubic-bezier(0.16, 1, 0.3, 1)"
  ease-in-out:      "cubic-bezier(0.65, 0, 0.35, 1)"
  ease-spring:      "cubic-bezier(0.34, 1.4, 0.64, 1)"
  duration-instant: "90ms"
  duration-fast:    "180ms"
  duration-normal:  "280ms"
  duration-slow:    "520ms"
  duration-theme:   "280ms"
  stagger-step:     "60ms"

breakpoints:
  xs:  "480px"
  sm:  "560px"
  md:  "768px"
  lg:  "1024px"
  xl:  "1280px"
  2xl: "1536px"

sizes:
  # Container size classes. A different axis from `breakpoints`: these are
  # container queries and govern structure (how many panes, where navigation
  # lives); breakpoints are viewport queries and govern presentation (fluid
  # type ceilings, gutters, gallery columns).
  compact:   "0px"
  medium:    "600px"
  expanded:  "905px"
  large:     "1280px"
  xlarge:    "1920px"

density:
  compact:       "0.75"
  comfortable:   "1"
  spacious:      "1.35"

themes:
  light:
    color-scheme: "light"
  dark:
    color-scheme: "dark"
    primary:            "oklch(0.97 0 0)"
    primary-hover:      "oklch(0.90 0 0)"
    primary-active:     "oklch(1 0 0)"
    on-primary:         "oklch(0.17 0 0)"
    background:         "oklch(0.14 0 0)"
    surface:            "oklch(0.18 0 0)"
    surface-2:          "oklch(0.21 0 0)"
    surface-3:          "oklch(0.24 0 0)"
    on-surface:         "oklch(0.97 0 0)"
    on-surface-2:       "oklch(0.80 0 0)"
    on-surface-3:       "oklch(0.68 0 0)"
    outline:            "oklch(0.28 0 0)"
    outline-soft:       "oklch(0.24 0 0)"
    outline-strong:     "oklch(0.54 0 0)"
    focus-halo:         "oklch(0.97 0 0 / 0.20)"
    scrim:              "oklch(1 0 0 / 0.07)"
    scrim-strong:       "oklch(1 0 0 / 0.12)"
    overlay:            "oklch(0.08 0 0 / 0.64)"
    error:              "oklch(0.72 0.17 25)"
    success:            "oklch(0.78 0.16 150)"
    warning:            "oklch(0.83 0.13 75)"
    info:               "oklch(0.76 0.13 250)"
    error-surface:      "oklch(0.26 0.06 25)"
    success-surface:    "oklch(0.26 0.05 150)"
    warning-surface:    "oklch(0.26 0.05 75)"
    info-surface:       "oklch(0.26 0.05 250)"
    code-surface:       "oklch(0.16 0 0)"
    code-gutter:        "oklch(0.60 0 0)"
    code-plain:         "oklch(0.90 0 0)"
    code-comment:       "oklch(0.65 0 0)"
    code-keyword:       "oklch(0.78 0.14 300)"
    code-string:        "oklch(0.82 0.15 150)"
    code-number:        "oklch(0.83 0.13 60)"
    code-function:      "oklch(0.80 0.13 255)"
    code-attr:          "oklch(0.86 0.14 90)"
    code-tag:           "oklch(0.76 0.15 20)"
    code-punctuation:   "oklch(0.70 0 0)"
    code-added:         "oklch(0.80 0.15 150)"
    code-removed:       "oklch(0.75 0.16 25)"
    code-highlight:     "oklch(1 0 0 / 0.07)"
    # data visualisation: gridlines and labels invert; the series ramps do not,
    # because a hue that reads on both page surfaces reads on both themes.
    chart-grid:         "oklch(0.28 0 0)"
    chart-axis:         "oklch(0.54 0 0)"
    chart-label:        "oklch(0.72 0 0)"
    chart-track:        "oklch(0.26 0 0)"
    chart-tooltip:      "oklch(0.95 0 0)"
    on-chart-tooltip:   "oklch(0.18 0 0)"
    # elevation is re-tuned for dark: shadow reads as haze, so borders carry more
    elevation-raised:   "0 1px 2px oklch(0 0 0 / 0.30)"
    elevation-float:    "0 4px 14px oklch(0 0 0 / 0.44)"
    elevation-popover:  "0 8px 24px oklch(0 0 0 / 0.52)"
    elevation-modal:    "0 24px 64px oklch(0 0 0 / 0.64)"

components:
  # ---- buttons -------------------------------------------------------------
  button:
    height: "{spacing.control-h}"
    padding: "0 {spacing.s-5}"
    rounded: "{rounded.pill}"
    typography: "{typography.label-lg}"
    gap: "{spacing.s-2}"
    borderWidth: "1px"
    borderColor: "transparent"
    shadow: "flat"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-primary-active: {}                     # transform-only: scale(0.97)
  button-primary-disabled:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.on-surface-3}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.outline-strong}"
  button-secondary-hover:
    backgroundColor: "{colors.surface-2}"
    borderColor: "{colors.primary}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
  button-ghost-hover:
    backgroundColor: "{colors.scrim}"
  button-danger:
    backgroundColor: "{colors.error}"
    textColor: "oklch(1 0 0)"
  button-icon:
    width: "{spacing.control-h}"
    height: "{spacing.control-h}"
    padding: "0px"
    rounded: "{rounded.pill}"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline-strong}"
    textColor: "{colors.on-surface}"
  button-sm:
    height: "{spacing.control-h-sm}"
    padding: "0 {spacing.s-4}"
    typography: "{typography.label-md}"
  button-lg:
    height: "{spacing.control-h-lg}"
    padding: "0 {spacing.s-6}"

  # ---- navigation ----------------------------------------------------------
  nav-island:
    height: "{spacing.nav-h}"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
    rounded: "{rounded.pill}"
    padding: "{spacing.s-2}"
    gap: "{spacing.s-1}"
    shadow: "float"
  nav-island-scrolled:
    shadow: "popover"
  nav-link:
    height: "{spacing.control-h-sm}"
    padding: "0 {spacing.s-4}"
    rounded: "{rounded.pill}"
    typography: "{typography.label-sm}"
    textColor: "{colors.on-surface-2}"
  nav-link-hover:
    backgroundColor: "{colors.scrim}"
    textColor: "{colors.on-surface}"
  nav-link-current:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  sidebar-link:
    height: "{spacing.control-h-sm}"
    padding: "0 {spacing.s-3}"
    rounded: "{rounded.sm}"
    typography: "{typography.body-xs}"
    textColor: "{colors.on-surface-2}"
  sidebar-link-current:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.on-surface}"
  drawer:
    width: "min(88vw, 380px)"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    padding: "{spacing.s-6} {spacing.s-5}"
    shadow: "modal"
  skip-link:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    padding: "{spacing.s-3} {spacing.s-5}"
    rounded: "{rounded.pill}"
    typography: "{typography.label-md}"
    shadow: "popover"

  # ---- form controls -------------------------------------------------------
  input:
    height: "{spacing.field-h}"
    padding: "0 {spacing.s-4}"
    rounded: "{rounded.md}"
    typography: "{typography.body-sm}"
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.outline-strong}"
    borderWidth: "1px"
  input-hover:
    borderColor: "{colors.on-surface-3}"
  input-focus:
    borderColor: "{colors.primary}"
  input-invalid:
    borderColor: "{colors.error}"
  input-disabled:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.on-surface-3}"
  textarea:
    rounded: "{rounded.md}"
    padding: "{spacing.s-4} {spacing.s-5}"
    height: "auto"
    typography: "{typography.body-sm}"
  input-group:
    rounded: "{rounded.md}"
    padding: "4px"
    gap: "4px"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline-strong}"
    borderWidth: "1px"
  checkbox:
    size: "20px"
    rounded: "{rounded.xs}"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline-strong}"
    borderWidth: "1px"
  checkbox-checked:
    backgroundColor: "{colors.primary}"
    borderColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  radio:
    size: "20px"
    rounded: "{rounded.full}"
    borderColor: "{colors.outline-strong}"
    borderWidth: "1px"
  radio-checked:
    backgroundColor: "{colors.primary}"
    borderColor: "{colors.primary}"
  toggle-track:
    width: "44px"
    height: "26px"
    rounded: "{rounded.pill}"
    backgroundColor: "{colors.surface-3}"
    borderColor: "{colors.outline-strong}"
    borderWidth: "1px"
  toggle-track-checked:
    backgroundColor: "{colors.primary}"
    borderColor: "{colors.primary}"
  toggle-thumb:
    size: "20px"
    rounded: "{rounded.full}"
    backgroundColor: "{colors.surface}"
    shadow: "raised"
  select-trigger:
    height: "{spacing.field-h}"
    padding: "0 {spacing.s-3} 0 {spacing.s-4}"
    rounded: "{rounded.md}"
    typography: "{typography.body-sm}"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline-strong}"
    borderWidth: "1px"
    gap: "{spacing.s-3}"
  select-menu:
    rounded: "{rounded.md}"
    padding: "{spacing.s-2}"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
    shadow: "popover"
  select-option:
    height: "{spacing.control-h-sm}"
    padding: "0 {spacing.s-3}"
    rounded: "{rounded.sm}"
    typography: "{typography.body-sm}"
    gap: "{spacing.s-3}"
  select-option-active:
    backgroundColor: "{colors.surface-3}"
  select-option-selected:
    textColor: "{colors.on-surface}"
    backgroundColor: "{colors.scrim}"
  segmented:
    height: "{spacing.control-h}"
    rounded: "{rounded.md}"
    padding: "4px"
    gap: "2px"
    backgroundColor: "{colors.surface-2}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
  segmented-item:
    height: "36px"
    padding: "0 {spacing.s-4}"
    rounded: "{rounded.sm}"
    typography: "{typography.label-md}"
    textColor: "{colors.on-surface-2}"
  segmented-item-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.outline}"
    shadow: "raised"
  otp-cell:
    width: "48px"
    height: "56px"
    rounded: "{rounded.sm}"
    typography: "{typography.headline-sm}"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline-strong}"
    borderWidth: "1px"
  otp-cell-filled:
    borderColor: "{colors.on-surface-3}"
  otp-cell-invalid:
    borderColor: "{colors.error}"

  # ---- disclosure / overlay ------------------------------------------------
  modal:
    width: "min(92vw, 520px)"
    rounded: "{rounded.lg}"
    padding: "{spacing.s-6}"
    gap: "{spacing.s-5}"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
    shadow: "modal"
  modal-backdrop:
    backgroundColor: "{colors.overlay}"
  menu:
    width: "260px"
    rounded: "{rounded.md}"
    padding: "{spacing.s-2}"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
    shadow: "popover"
  menu-item:
    height: "{spacing.control-h-sm}"
    padding: "0 {spacing.s-3}"
    rounded: "{rounded.sm}"
    typography: "{typography.body-sm}"
    gap: "{spacing.s-3}"
  menu-item-hover:
    backgroundColor: "{colors.surface-3}"
  menu-item-danger:
    textColor: "{colors.error}"
  accordion-item:
    borderColor: "{colors.outline}"
    borderWidth: "1px"
    rounded: "{rounded.md}"
    backgroundColor: "{colors.surface}"
  accordion-trigger:
    padding: "{spacing.s-4} {spacing.s-5}"
    typography: "{typography.headline-xs}"
    gap: "{spacing.s-4}"
    textColor: "{colors.on-surface}"
  accordion-panel:
    padding: "0 {spacing.s-5} {spacing.s-5}"
    typography: "{typography.body-sm}"
    textColor: "{colors.on-surface-2}"

  # ---- display -------------------------------------------------------------
  card:
    rounded: "{rounded.lg}"
    padding: "{spacing.s-5}"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
    shadow: "flat"
  card-hover:
    borderColor: "{colors.outline-strong}"
    shadow: "raised"
  pill:
    height: "34px"
    padding: "0 {spacing.s-4}"
    rounded: "{rounded.pill}"
    typography: "{typography.label-sm}"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
    gap: "{spacing.s-2}"
  pill-filled:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    borderColor: "transparent"
  badge-dot:
    size: "7px"
    rounded: "{rounded.full}"
  callout:
    rounded: "{rounded.md}"
    padding: "{spacing.s-4} {spacing.s-5}"
    gap: "{spacing.s-3}"
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
  callout-error:
    backgroundColor: "{colors.error-surface}"
    borderColor: "{colors.error}"
  callout-success:
    backgroundColor: "{colors.success-surface}"
    borderColor: "{colors.success}"
  callout-warning:
    backgroundColor: "{colors.warning-surface}"
    borderColor: "{colors.warning}"
  callout-info:
    backgroundColor: "{colors.info-surface}"
    borderColor: "{colors.info}"
  table:
    typography: "{typography.body-xs}"
    rounded: "{rounded.md}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
    backgroundColor: "{colors.surface}"
  table-header:
    typography: "{typography.caption-md}"
    textColor: "{colors.on-surface-3}"
    padding: "{spacing.s-4}"
    backgroundColor: "{colors.surface-2}"
  table-cell:
    padding: "{spacing.s-4}"
    borderColor: "{colors.outline-soft}"
  avatar:
    size: "48px"
    rounded: "{rounded.full}"
    backgroundColor: "{colors.surface-2}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
  code-inline:
    typography: "{typography.mono-md}"
    padding: "2px 6px"
    rounded: "{rounded.xs}"
    backgroundColor: "{colors.surface-2}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
    textColor: "{colors.on-surface}"
  code-block:
    typography: "{typography.mono-md}"
    padding: "{spacing.s-4} 0"
    rounded: "{rounded.md}"
    backgroundColor: "{colors.code-surface}"
    borderColor: "{colors.outline}"
    borderWidth: "1px"
    textColor: "{colors.code-plain}"
  code-toolbar:
    height: "{spacing.control-h-sm}"
    padding: "0 {spacing.s-3} 0 {spacing.s-4}"
    typography: "{typography.mono-xs}"
    textColor: "{colors.on-surface-3}"
    backgroundColor: "{colors.surface-2}"
    borderColor: "{colors.outline}"
  skeleton:
    rounded: "{rounded.sm}"
    backgroundColor: "{colors.surface-3}"
---

# Neue

## Overview

Neue is the design system behind a reading-first publication and its
documentation surface. Everything it renders is either **prose to be read** or
**reference to be scanned**, and the system is tuned so those two modes can sit
on the same page without fighting: prose gets a measured column and generous
leading, reference gets hairline rules, monospace labels, and dense rows.

The material is paper. Surfaces are flat and achromatic, separated by 1px rules
rather than by shadow or by tint. Shadow is not decoration here — it is a
statement that an element has physically left the page, so only four things
ever carry it: the floating navigation, popovers, drawers, and modals.

The palette is greyscale by construction. `primary` is near-black in light and
near-white in dark; there is no brand hue. Chroma is a semantic signal and
appears in exactly two places: **status** (error, success, warning, info) and
**syntax** (code highlighting). If something is coloured, it means something.

This revision of the system adds five things to the original style guide:

1. **A single, aligned top navigation** — one sticky bar in three balanced
   sections (brand · navigation · actions), sharing the shell's gutters so the
   chrome lines up with the content at every width. In-page navigation lives in
   the rails, not in a second bar.
2. **A real code presentation layer** — tokenised syntax colours, a code
   toolbar with filename/language/copy, line numbers, and line highlighting.
3. **A wider primary container** — `content` moves from 640px to 780px, with a
   `wide` 1120px escape hatch for galleries, grids, and tables.
4. **A custom focus system** — the browser default outline is replaced
   everywhere by one token-driven indicator that survives both themes.
5. **Six new foundational components** — modal, custom select, segmented
   control, OTP field, avatar dropdown menu, accordion.

Tokens in the frontmatter are normative. If a value appears in a component,
in the reference site, or in a build, it resolves to a token above.

## Design Philosophy

**Hairline over shadow.** Separation is drawn, not implied. A 1px rule at
`outline` is the default boundary between any two regions. Reach for
`elevation` only when the element genuinely floats and must be readable against
arbitrary content scrolling beneath it.

**One typeface, two temperaments.** DM Sans at 400 and 500 carries every human
sentence. JetBrains Mono carries everything a machine authored or a machine
consumes: token names, section numbers, code, keyboard shortcuts, IDs. The
switch in typeface is itself information — never use mono for emphasis.

**Weight 400 and 500 only.** Hierarchy comes from size, colour, and space. Bold
(600+) is not in the system; if a heading is not loud enough, it is the wrong
size or sitting in the wrong amount of space.

**Colour means something.** Achromatic by default; chroma reserved for status
and syntax. A decorative accent hue would erode the only signal the palette has.

**The measure is sacred.** Prose never exceeds `measure` (72ch) regardless of
how wide the viewport or the container becomes. A wider container buys wider
*tables, galleries, and code*, not wider paragraphs.

**Round or square, never in between.** Radius is bimodal: interactive controls
are `pill`, containers are `md`/`lg`. Nothing interactive gets a container
radius; nothing containing gets a pill radius. This is what makes "is this
clickable?" answerable at a glance in a palette with no colour cues.

**Reduced motion is a first-class theme.** Every animation in the system has a
defined still state, and that still state is complete — never a mid-transition
frame with `opacity: 0`.

## Target Users

| Audience | What they need from the system |
|---|---|
| **Readers** (primary) — arrive from search or a shared link, read one long article on mobile, may never return | Immediate legibility, no layout shift, no interaction required to read, theme that matches OS preference on first paint |
| **Writers / editors** — publish long-form content through a CMS, do not write CSS | A prose contract: any heading, list, quote, table, figure, or code block they author renders correctly with zero classes |
| **Engineers** — implement product surfaces against this file | Complete tokens, named component states, explicit keyboard contracts, copy-pasteable code |
| **AI coding agents** — generate or modify UI from this file alone | Machine-readable tokens with no values hiding in prose; one canonical name per concept; behaviour stated as rules rather than examples |
| **Assistive-technology users** (cuts across all four) | AA contrast in both themes, a visible focus indicator on every interactive element, full keyboard operation, no meaning conveyed by colour alone |

Assumed environment: evergreen browsers with support for `oklch()`, CSS custom
properties, `:focus-visible`, `dvh` units, and `prefers-reduced-motion`. Mobile
is the majority-traffic case and is the default drawing of every component.

## Colors

The palette is defined in OKLCH so that the greyscale ramp is perceptually even
and the dark theme is a lightness inversion rather than a hand-tuned second
palette. Original OKLCH values are the source of truth; the hex values in the
verification table below are sRGB conversions supplied for tooling that cannot
parse OKLCH.

### Roles

| Role | Use | Never use for |
|---|---|---|
| `background` | The page field, behind everything | Cards, inputs |
| `surface` | Cards, nav islands, inputs, menus, modals | Full-page background |
| `surface-2` | Recessed wells: code, table headers, input groups | Anything that should read as raised |
| `surface-3` | Tracks, disabled fills, skeletons, current-item wash | Text backgrounds in prose |
| `on-surface` | Body text, headings, icons that carry meaning | Decorative rules |
| `on-surface-2` | Deks, secondary copy, inactive nav labels | Body text at ≤14px on `surface-3` |
| `on-surface-3` | Captions, placeholders, mono labels, disabled text | Anything the reader must act on |
| `outline` | Decorative and structural hairlines | The boundary of an interactive control |
| `outline-strong` | The boundary of an interactive control (input, secondary button, select, OTP cell) | Prose dividers — it is deliberately loud |
| `primary` | The single action colour: filled buttons, current nav item, focus ring | Large fields of colour |
| `error` / `success` / `warning` / `info` | Status text and icons | Decorative accents |
| `*-surface` (status) | Tinted callout backgrounds only | Text colour |

`primary` is `on-surface` at the same lightness in both themes. That is
intentional: a filled button in this system is an *inversion of the page*, not
a coloured object. The pair is exposed as two tokens anyway, because a downstream
product may introduce a brand hue for `primary` without touching text colour.

### Interactive-boundary rule

`outline` (1.27:1 against `surface`) is a **decorative** hairline and is only
permitted where the boundary is not needed to identify a control — card edges,
dividers, table rules, nav island edges. The perimeter of any control the user
must find and operate uses `outline-strong` (3.64:1), which satisfies WCAG 1.4.11
Non-text Contrast. This is the single most common way this system gets
implemented wrong: a text input drawn with `outline` looks correct and fails.

### Status colour is never alone

Every status use pairs the hue with a second channel — an icon glyph, a text
label, or both. A `dot` on its own is decorative; a `dot` plus its label is the
component. This satisfies WCAG 1.4.1 Use of Color.

### Verification — measured contrast (sRGB)

Light theme, ratio against `background` / `surface` / `surface-2` / `surface-3`:

| Token | sRGB | vs bg | vs surface | vs s-2 | vs s-3 | Verdict |
|---|---|---|---|---|---|---|
| `on-surface` | `#121212` | 16.99 | 18.81 | 17.75 | 16.25 | AAA |
| `on-surface-2` | `#424242` | 9.05 | 10.01 | 9.45 | 8.65 | AAA |
| `on-surface-3` | `#696969` | 4.98 | 5.51 | 5.20 | 4.76 | AA |
| `error` | `#C21725` | 5.53 | 6.12 | 5.77 | 5.29 | AA |
| `success` | `#137738` | 5.10 | 5.65 | 5.33 | 4.88 | AA |
| `warning` | `#875800` | 5.52 | 6.11 | 5.77 | 5.28 | AA |
| `info` | `#0064B9` | 5.36 | 5.94 | 5.60 | 5.13 | AA |

Dark theme:

| Token | sRGB | vs bg | vs surface | vs s-2 | vs s-3 | Verdict |
|---|---|---|---|---|---|---|
| `on-surface` | `#F5F5F5` | 18.25 | 17.24 | 16.24 | 15.08 | AAA |
| `on-surface-2` | `#BEBEBE` | 10.66 | 10.07 | 9.48 | 8.81 | AAA |
| `on-surface-3` | `#989898` | 6.91 | 6.53 | 6.15 | 5.71 | AA |
| `error` | `#FD736D` | 7.45 | 7.04 | 6.63 | 6.16 | AA |
| `success` | `#5FD37F` | 10.57 | 9.98 | 9.41 | 8.73 | AAA |
| `warning` | `#F9BA5F` | 11.60 | 10.96 | 10.33 | 9.59 | AAA |
| `info` | `#6DB6FF` | 9.31 | 8.79 | 8.28 | 7.69 | AAA |

Non-text and paired values:

| Pair | Light | Dark | Requirement |
|---|---|---|---|
| `outline-strong` on `surface` | 3.64 | 3.72 | ≥3.0 (1.4.11) |
| `outline-strong` on `background` | 3.29 | 3.93 | ≥3.0 |
| `outline-strong` on `surface-3` | 3.09 | 3.25 | ≥3.0 — the worst case in the system |
| `primary` on `on-primary` (filled button) | 17.75 | 17.53 | ≥4.5 |
| `focus` on `surface` | 18.81 | 17.24 | ≥3.0 (focus indicator) |
| `error` on `error-surface` | 5.41 | 5.94 | ≥4.5 |
| `success` on `success-surface` | 5.06 | 8.11 | ≥4.5 |
| `warning` on `warning-surface` | 5.43 | 9.11 | ≥4.5 |
| `info` on `info-surface` | 5.29 | 7.25 | ≥4.5 |

Every syntax token clears 4.5:1 against `code-surface` in both themes; the
lowest is `code-punctuation` at 4.58 (light).

Two roles are **theme-invariant by design**: `focus-offset` follows `surface`,
and the `primary`/`on-primary` *relationship* inverts rather than being
re-picked. Everything else in `themes.dark` is an explicit override.

### Palette ramps and the org standard

Every colour in this system now resolves to an **11-step OKLCH ramp** under
`palette`, per the org colour standard: `50` soft background · `100` subtle
fill · `200` interactive background · `300` border · `400` muted accent · `500`
canonical · `600` hover · `700` active · `800` high emphasis · `900` strong
contrast · `950` maximum depth. Five families are defined — `neutral`, `red`,
`amber`, `green`, `blue` — plus the `viz-*` categorical series.

**Components never reference a ramp.** They read semantic tokens, which is the
standard's central rule and also what makes the two themes a values-only
change. The ramps exist so the semantic layer has a principled source and so a
re-theme is a ramp swap rather than a hunt.

Neue is achromatic by construction, so it defines the five families it actually
uses and not the sixteen the standard lists. Adding a family later means adding
a ramp; it does not mean touching a component.

**Two vocabularies, one set of values.** The standard names surfaces and text
differently from this system, which had 76 components referencing its own names
before the standard arrived. Rather than rename them — a large, purely lexical
change with real breakage risk — both vocabularies are published and the
org-standard names are defined as references:

| Org standard | Neue | Value |
|---|---|---|
| `--color-border` | `--color-outline` | `neutral-300` |
| `--color-text` | `--color-on-surface` | `neutral-900` |
| `--color-text-secondary` | `--color-on-surface-2` | `neutral-700`-ish |
| `--color-text-muted` | `--color-on-surface-3` | `neutral-600` |
| `--color-background` `--color-surface` `--color-surface-2` `--color-surface-3` | *(identical)* | `neutral-50/0/100/200` |
| `--color-primary{,-hover,-active}` | *(identical)* | `neutral-900/800/950` |
| `--color-success` `--color-warning` `--color-error` `--color-info` | *(identical)* | green/amber/red/blue `600` |

Neither is a second source of truth — the aliases are `{colors.*}` references,
so they cannot drift. This is flagged in Open Questions: if the org would rather
have one vocabulary, the rename is mechanical and I would do it in one pass
rather than leave both indefinitely.

**A note on the `500` rule.** The standard makes `500` canonical for every
family. Neue's semantic status colours point at `600`, not `500`, because `500`
in these ramps lands at roughly 3.6–4.2:1 on white — fine for a fill, short of
4.5:1 as text, and status colours here are text. The shade *meanings* are
preserved; the semantic layer simply selects the step that meets the contrast
floor, which is the point of having a semantic layer.

## Typography

### Families

- **DM Sans** — `fontFamily: "DM Sans"`, weights 400 and 500 only. Fallback
  stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- **JetBrains Mono** — `fontFamily: "JetBrains Mono"`, weights 400 and 500.
  Fallback: `ui-monospace, SFMono-Regular, Menlo, monospace`.

Both are loaded `font-display: swap`. The fallback stacks are metric-similar
enough that the swap does not reflow layout beyond one line in a headline.
`font-feature-settings: "ss01", "cv11"` is applied at the root for DM Sans's
single-storey `a` alternates, which is a large part of the system's voice.

### Scale

| Token | Size | Weight | Line height | Tracking | Applied to |
|---|---|---|---|---|---|
| `headline-display` | 56px fluid | 500 | 1.05 | −0.025em | Page title, one per page |
| `headline-lg` | 44px fluid | 500 | 1.10 | −0.025em | Article H1 in prose |
| `headline-md` | 32px fluid | 500 | 1.15 | −0.015em | Section title (H2) |
| `headline-sm` | 22px | 500 | 1.25 | −0.015em | Subsection (H3), card title, accordion trigger |
| `headline-xs` | 18px | 500 | 1.30 | −0.015em | H4, modal title, dense card title |
| `body-lg` | 18px | 400 | 1.55 | −0.015em | Deck / lede under a page title |
| `body-md` | 17px | 400 | 1.70 | 0 | Prose paragraphs |
| `body-sm` | 15px | 400 | 1.55 | 0 | UI default: inputs, menu items, list rows |
| `body-xs` | 14px | 400 | 1.50 | 0 | Table cells, helper text, footnotes |
| `label-lg` | 15px | 500 | 1.20 | 0 | Default button |
| `label-md` | 14px | 500 | 1.20 | 0 | Field label, small button, segmented item |
| `label-sm` | 13px | 500 | 1.20 | 0 | Pill, nav link, tag |
| `caption-md` | 12px | 500 | 1.40 | +0.06em | Eyebrows, table headers (uppercase) |
| `mono-md` | 13px | 400 | 1.65 | 0 | Code blocks, inline code |
| `mono-sm` | 12px | 500 | 1.40 | +0.06em | Section numbers, keyboard hints |
| `mono-xs` | 11px | 500 | 1.40 | +0.06em | Sub-labels, token names, code toolbar |

### Fluid sizes

Three tokens are fluid. The token records the **desktop ceiling**; the clamp
formula lives here because `Dimension` cannot express `clamp()`:

```css
--type-headline-display: clamp(36px, 8vw, 56px);
--type-headline-lg:      clamp(32px, 6vw, 44px);
--type-headline-md:      clamp(26px, 4vw, 32px);
```

The `vw` middle terms are chosen so all three reach their ceiling at the `md`
breakpoint (768px) — headlines stop growing exactly where the container starts
growing, so a desktop page never has a headline that overwhelms its column.

### Rules

- Negative tracking scales with size: −0.025em above 32px, −0.015em from 18–31px,
  0 below 18px. Never apply negative tracking to `body-md` or smaller.
- Positive tracking (+0.06em) belongs only to uppercase text, and uppercase
  belongs only to `caption-md`, `mono-sm`, and `mono-xs`.
- Headings are never uppercase, never letter-spaced positive, never bold.
- Prose sets `text-wrap: pretty`; headlines set `text-wrap: balance`.
- Minimum rendered size anywhere in the system is 11px, and 11px is only ever
  mono, uppercase, and used for labels of at most three words.

## Layout & Spacing

### The 4px rhythm

Every spatial value in the system is a multiple of 4 and comes from `s-1`…`s-12`.
The scale is deliberately non-linear — tight at the bottom for control interiors,
loose at the top for section rhythm.

| Token | Value | Role |
|---|---|---|
| `s-1` | 4px | Icon-to-text in dense chips, control insets |
| `s-2` | 8px | Icon-to-label, stacked label + field |
| `s-3` | 12px | Related controls in a row, list row padding |
| `s-4` | 16px | Card interior (dense), page gutter on mobile |
| `s-5` | 20px | Card interior (default), field horizontal padding |
| `s-6` | 24px | Between subsection blocks |
| `s-7` | 32px | Between a heading and its content |
| `s-8` | 40px | Between subsections |
| `s-9` | 48px | Section vertical padding (mobile) |
| `s-10` | 64px | Section vertical padding (desktop) |
| `s-11` | 80px | Page header padding |
| `s-12` | 112px | Major page breaks, pre-footer |

**Rule:** if a gap is not on this scale, it is a bug. The two exceptions are
optical insets inside controls (`4px` toggle/segmented tracks, `2px` icon nudges),
which are `s-1` and sub-token nudges respectively.

### Containers

The primary container widens from the original 640/720px to **780px**. That is
the largest width at which `body-md` (17px/1.7) still lands under 72ch with the
gutters applied, so the reading experience is unchanged while the page stops
feeling stranded on a 27" display. Anything that is not prose gets a second,
wider container instead of being crammed into the reading column.

| Token | Width | Contents |
|---|---|---|
| `content` | 780px | Prose, forms, section headers, single-column component demos |
| `wide` | 1120px | Component galleries, color grids, wide tables, image rows |
| `shell` | 1440px | Outermost bound including sidebar and TOC rails |
| `measure` | 72ch | Hard cap on paragraph line length inside any container |

`wide` is a **break-out**, not a page mode: a `wide` block sits inside a
`content` page and extends symmetrically past it. On viewports narrower than
`wide` + gutters, the break-out collapses back to full width with no visual
change other than the loss of the extra room.

```css
.content { width: 100%; max-width: var(--content); margin-inline: auto;
           padding-inline: var(--gutter); }
.content > .bleed-wide { width: min(var(--wide), 100vw - var(--gutter) * 2);
                         margin-inline: calc(50% - min(var(--wide), 100vw - var(--gutter) * 2) / 2); }
.prose p, .prose li, .prose blockquote { max-width: var(--measure); }
```

### The documentation shell

At `lg` and above the page becomes a three-track grid. Both rails are sticky,
scroll independently, and are `overflow-y: auto` with their own thin scrollbars.

```
>= xl (1280px)                    shell 1440px
+-----------+------------------------------+-----------+
| sidebar   |  content 780px               | toc 220px |
| 260px     |  (prose, forms)              | on this   |
| sticky    |  ...wide 1120px break-out... | page      |
+-----------+------------------------------+-----------+

>= lg (1024px)                    rail + content + empty rail (symmetric)
+-----------+------------------------------------------+
| sidebar   |  content                                  |
+-----------+------------------------------------------+

< lg                              single column; sidebar -> drawer,
                                  TOC -> horizontal section rail
+-------------------------------------------------------+
|  content (full width, gutter 16px)                     |
+-------------------------------------------------------+
```

Grid definition:

```css
.shell { display: grid; gap: var(--s-8); max-width: var(--shell);
         margin-inline: auto; grid-template-columns: 1fr; }
@media (min-width: 1024px) { .shell { grid-template-columns: var(--sidebar) minmax(0, 1fr); } }
@media (min-width: 1280px) { .shell { grid-template-columns: var(--sidebar) minmax(0, 1fr) var(--toc); } }
```

`minmax(0, 1fr)` on the content track is required — without the `0` minimum, a
wide code block or table forces the grid past the viewport and breaks the sticky
rails.

### Vertical rhythm

- Section: `s-9` top/bottom on mobile, `s-10` on `md`+, separated by a 1px
  `outline` rule. The first section on a page has no top rule.
- Section head to first content block: `s-7`.
- Subsection to subsection: `s-8`.
- Heading to its own paragraph: `s-4`. Paragraph to paragraph: `s-5`.
- Anchor targets set `scroll-margin-top: var(--scroll-offset)` so a
  deep-linked heading lands *below* the sticky nav stack rather than under it.
  This is a WCAG 2.4.11 (Focus Not Obscured) requirement, not a nicety.

### Grid patterns

| Pattern | < sm | sm | md | lg+ |
|---|---|---|---|---|
| Color swatches | 2 col | 3 col | 4 col | 4 col |
| Card gallery | 1 col | 2 col | 2 col | 3 col |
| Component demo pairs | 1 col | 1 col | 2 col | 2 col |
| Footer columns | 2 col | 2 col | 3 col | 3 col |

All grids use `gap: var(--s-3)` for swatch-density content and `var(--s-6)` for
card-density content, and use `repeat(auto-fill, minmax(…, 1fr))` where the item
count is unknown at author time.

### The layout kit

Two layers sit beneath every screen: **six shells** and **twelve primitives**.
Together they are meant to cover any deliverable the organisation ships without
a single screen ever needing layout CSS of its own. If a screen is growing its
own layout rules, the arrangement it wants is almost always a primitive nobody
reached for.

**Shells** are named region sets, declared with one attribute:

| Shell | Regions | For |
|---|---|---|
| `app` | `nav` `toolbar` `content` `inspector` `bar` | The default product screen. The other five are specialisations of it. |
| `browse` | `nav` `panel` `toolbar` `content` `bar` | An index and the thing it indexes. |
| `canvas` | `nav` `toolbar` `surface` `dock` `inspector` | Editors, maps, timelines — chrome floats, the surface pans. |
| `reading` | `toolbar` `content` `inspector` | Articles and documentation at a measure. |
| `site` | `toolbar` `sections` `footer` | Marketing and docs — the one shell where the *page* scrolls. |
| `focus` | `content` `panel` | One task, no navigation, because navigation is a way out of it. |

`tv` is not a seventh shell: it is `app` with `data-platform="tv"`, which
reserves overscan manually (televisions have no safe-area API), scales metrics,
and promotes focus to the primary state because a remote cannot hover.

**Primitives** — `Container` `Stack` `Row` `Grid` `Columns` `Split` `Switcher`
`Frame` `Center` `Cover` `Scroller` `Sticky`. They arrange their children and
nothing else: no colour, no type, no self-positioning. Every knob is a custom
property, so any of them is tunable inline (`<div class="l-grid" style="--min:
320px">`) without a new class.

**The two-axis rule.** Shells and their regions adapt on **container** queries
against the five `sizes` classes; type, gutters and galleries adapt on
**viewport** breakpoints. A pane should respond to the room it was given; a
headline should respond to the screen a person is holding. Using one axis for
the other's job is the specific mistake this split exists to prevent, and it is
why `sizes` and `breakpoints` are separate token groups with deliberately
different names rather than one shared scale.

**Density** is `data-density` on any subtree, opt-in so a dense table can sit
inside a comfortable page without either leaking. It scales spacing only: never
type below its token size, never a target below `tap-min`.

## Responsive Strategy

Mobile-first: every rule is written for the narrow case and widened with
`min-width` queries only. There are no `max-width` queries in the system except
the reduced-motion and print blocks.

| Breakpoint | Min width | What changes |
|---|---|---|
| *(base)* | 0 | Single column, gutter `s-4`, drawer nav, stacked forms, 2-col swatches |
| `xs` | 480px | Brand wordmark appears beside the mark; OTP cells reach full 48px width |
| `sm` | 560px | Gutter → `s-6`; 3-col swatches; demo rows stop scrolling horizontally |
| `md` | 768px | Fluid headlines reach ceiling; 4-col swatches; 3-col footer; modal gains its `520px` cap |
| `lg` | 1024px | The navigation island appears with inline links; sidebar rail appears (drawer retired); gutter → `s-8`; section padding `s-10`; card gallery 3-col |
| `xl` | 1280px | TOC rail appears; `wide` break-outs reach full 1120px |
| `2xl` | 1536px | No new layout; shell is already capped at 1440px. Reserved for future editorial spreads. |

Rules that hold at every width:

- **No horizontal page scroll, ever.** `html, body { overflow-x: hidden }` is a
  safety net, not a strategy: every wide child (`table`, `pre`, `.demo-row`)
  owns its own `overflow-x: auto` with `-webkit-overflow-scrolling: touch`.
- **Touch targets never shrink.** `tap-min` (44px) is the floor for every
  interactive element at every breakpoint, including the 34px `pill` — which
  gets `margin-block: 5px` when interactive so its *spacing-inclusive* target
  clears 44px. WCAG 2.5.8 requires 24px; the system holds 44px.
- **Type does not scale down.** No token drops below its stated size on mobile.
  Fluid headlines scale *up*, never below their floor.
- **`dvh` for full-height surfaces** (drawer, modal on mobile) so mobile browser
  chrome does not clip the bottom of a dialog.
- **Orientation-agnostic.** Nothing is locked to portrait; a landscape phone
  gets the `sm`/`md` layout naturally.
- **Container queries** are used for card and callout internals so a card in the
  `wide` gallery and the same card in a `toc`-adjacent slot both lay out from
  their own width, not the viewport's.

### Galleries size against their column, not the window

A gallery inside the reading column is not the width of the viewport: the two
rails take `rail` (248px) each as they appear at `lg` and `xl`. Driving a
gallery from viewport media queries therefore adds a column at the exact moment
its container *loses* 248px, and the cards visibly jump and re-wrap while a
window is being dragged. Every gallery is intrinsic instead —
`repeat(auto-fit, minmax(min(<floor>, 100%), 1fr))` — and the demonstration
grid queries `main`, the reading column, which is a named container. The rule
generalises: **inside a shell, size against the container; only page-level
chrome may size against the viewport.**

### The rails are symmetric and pinned to one line

Both rails sticky-pin at `--rail-top` — `nav-stack` plus one step of rhythm —
so the sidebar's first group label and the contents rail's heading sit level
with each other and read as a pair beneath the floating islands. The column gap
is `s-10` rather than `s-9`, because at the tighter value the contents rail read
as an edge of the content column rather than as a sibling of it.

### The rails are symmetric

Both rails are `rail`, one token, so the two sides cannot drift apart, and the
centre track is flanked by a rail on each side from `lg` upward — at `lg` the
right one is an empty spacer. The reading column is therefore centred in the
viewport rather than pushed left by a wide rail with a narrower one opposite,
and crossing `xl` changes what is *in* the right rail, never the geometry. An
earlier revision used `sidebar` (260px) against `toc` (220px) with the content
filling whatever was left, which is why the page read as lopsided and why
resizing moved the text sideways.

## Elevation & Depth

Depth is expressed by *rules first, shadow last*. Five tiers exist; the tier
name is what components reference in `components.*.shadow`.

| Tier | Token | Used by | Reads as |
|---|---|---|---|
| `flat` | `elevation.flat` | Cards, callouts, tables, code blocks, inputs, buttons | On the page |
| `raised` | `elevation.raised` | Card hover, segmented selected thumb, toggle knob | Lifted a hair |
| `float` | `elevation.float` | The three navigation islands at rest | Floating above scrolling content |
| `popover` | `elevation.popover` | Select menu, avatar dropdown, skip link, nav islands once scrolled | Temporarily above everything |
| `modal` | `elevation.modal` | Modal dialog, drawer | Owns the screen |

Rules:

- A component may not invent a shadow. If `flat` is wrong, the answer is the
  next tier up or a border, never a bespoke `box-shadow`.
- Nothing gains elevation on hover except `card` (`flat` → `raised`). Buttons
  respond to hover with colour and to press with scale, not with depth.
- **Dark theme re-tunes, does not reuse.** A light-theme shadow over a dark
  surface reads as haze. `themes.dark` overrides all four non-flat tiers with
  tighter, darker, higher-alpha values, and dark-theme surfaces additionally
  lean on `outline` to carry the separation the shadow no longer can.
- Elevation and border are additive, not alternatives: every floating surface
  also has a 1px `outline` so it stays legible when a shadow is invisible
  (dark theme, forced-colors, low-quality displays).
- `z-index` is a fixed ladder, never ad-hoc: `1` inline, `10` sticky sidebar
  and TOC rails, `30` the nav islands, `40` dropdown/select menu, `50` drawer +
  backdrop, `60` modal + backdrop, `70` skip link + toast. Tier `20` is
  deliberately vacant — it belonged to the removed section rail.

## Motion

Motion in a reading system exists to explain state changes, never to entertain.
Three durations, four easings, one rule about where each belongs.

| Token | Value | Use |
|---|---|---|
| `duration-instant` | 90ms | Press feedback (`scale(0.97)`), checkbox tick |
| `duration-fast` | 180ms | Hover, focus ring, colour, small toggles |
| `duration-normal` | 280ms | Theme change, accordion panel, menu open, nav condense |
| `duration-slow` | 520ms | Drawer slide, modal entrance, first-paint reveal |
| `ease` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default; everything unless listed below |
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances: menus, modals, reveals |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Reversible movement: drawer, segmented thumb |
| `ease-spring` | `cubic-bezier(0.34, 1.4, 0.64, 1)` | Exactly one place: the OTP cell fill pop |
| `stagger-step` | 60ms | Delay increment for sequenced reveals, max 4 steps |

Patterns:

- **Entrance**: `opacity 0→1` + `translateY(12px→0)` over `duration-slow` with
  `ease`. Staggered at most four items; the fifth and beyond share the fourth's
  delay. Used on first paint for the nav, title, dek, and TOC only.
- **Scroll reveal**: `IntersectionObserver` adds `.in`; threshold 0.15, fires
  once, `rootMargin: 0px 0px -10% 0px`. Content is visible without JS — the
  observer only adds the transition, and the no-JS state is the final state.
- **Press**: `transform: scale(0.97)` on `:active` for buttons, `0.95` for icon
  buttons. This is the system's only transform-based affordance and it is why
  `button-primary-active` is an empty variant map.
- **Theme change**: `background-color` and `color` transition over
  `duration-theme`; `box-shadow` and `border-color` do not, because animating
  four shadow layers on a full page drops frames.
- Only `transform`, `opacity`, `background-color`, `border-color`, `color`, and
  `box-shadow` are animated. Never `height`, `width`, `top`, or `left` — the
  accordion animates `grid-template-rows: 0fr → 1fr`, which is compositor-safe
  and needs no measured height.

### Reduced motion

`prefers-reduced-motion: reduce` is honoured globally and the still state is
always the *finished* state:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
    scroll-behavior: auto !important;
  }
  .fade-up, .reveal { opacity: 1 !important; transform: none !important; }
}
```

Three behaviours change beyond duration: smooth anchor scrolling becomes instant
jumping, the drawer and modal appear without sliding, and the scroll-reveal
observer is skipped entirely rather than run at 1ms. State changes remain
*visible* — an accordion still opens, it just does not animate.

## Shapes

Radius is bimodal, and the two modes carry meaning.

| Token | Value | Applied to |
|---|---|---|
| `none` | 0 | Rules, dividers, table cell edges, full-bleed media |
| `xs` | 6px | Inline code, checkbox, keyboard key |
| `sm` | 10px | Menu items, sidebar links, OTP cells, skeletons |
| `md` | 16px | Containers: callouts, code blocks, tables, textareas, menus, image frames |
| `lg` | 24px | Large containers: cards, modals, footer |
| `xl` | 32px | Reserved for full-bleed hero panels |
| `pill` | 999px | Controls you *press*: buttons, tag pills, toggles, avatars, icon buttons |
| `full` | 50% | Avatars, status dots, radio buttons |

**The shape rule — press vs. type vs. contain.** Shape is the affordance signal
in a palette with no accent colour, so it carries three distinct meanings:

| Shape | Meaning | Components |
|---|---|---|
| `pill` | *Press me* | Buttons, icon buttons, tag pills, switches, avatars |
| `sm` / `md` | *Type in me, or read me* | Inputs, textareas, select triggers, OTP cells, segmented controls |
| `md` / `lg` | *I contain other controls* | Cards, menus, modals, accordions, code blocks, the drawer |

An earlier revision made every interactive control `pill`, including 48px text
fields and the segmented control. The result read as decoration rather than
signal: when everything is a capsule, the capsule stops meaning "press". Text
entry is now visibly rectangular, which also gives the caret a square field to
sit in and stops long values from colliding with the curve.

Nesting: a child's radius should be the parent's radius minus the padding
between them, snapped to the nearest token. A `sm` (10px) menu item inside an
`md` (16px) menu with `s-2` (8px) padding is the canonical example — 16 − 8 = 8,
snapped up to 10. Never nest two `pill` shapes with less than `s-1` between them.

Other shape facts: hairlines are always exactly 1px (never 0.5px or 2px, which
render inconsistently across DPRs); the only 2px rule in the system is the
blockquote's left border, where the weight is doing typographic work; media
frames use `aspect-ratio` (16/9 figures, 16/10 card media, 1.6/1 swatches)
rather than fixed heights, so nothing shifts as images load.

## Iconography

**Vocabulary: Phosphor. Delivery: inline SVG.** The org icon standard specifies
Phosphor and shows the three webfont stylesheets. This system adopts Phosphor as
the icon *vocabulary* — the same names, the same 24px grid, the same regular /
fill / duotone weight split — but delivers it as an inline sprite rather than as
`@phosphor-icons/web`.

That is a deliberate, narrow deviation, and the reasoning is worth stating
because it is not a matter of taste:

- An icon font that fails to load renders **tofu** inside icon-only controls.
  Every one of those controls is unusable until the CDN recovers; the label is
  the icon, so there is nothing left.
- Ligature-based icon fonts are announced as their ligature text by several
  screen readers, so an icon-only button reads out its glyph name.
- `unpkg.com` is a third-party request in the critical path of every page, and
  this kit has a hard no-network-dependency rule elsewhere.

**How to comply if the webfont is mandatory.** Nothing else in the system
depends on the delivery mechanism: swap the sprite `<use>` for `<i class="ph
ph-magnifying-glass">`, keep the `aria-hidden` and `aria-label` contract below
unchanged, and add a `font-display: block` fallback. The sizing, weight-pairing
and labelling rules in this section apply either way. Brand marks follow the
standard directly — Simple Icons at 24px, `alt=""`, since those are third-party
logos we should not be redrawing.

- **Grid:** 24×24 viewBox, 1.5px stroke, round caps and joins, `currentColor`
  for both stroke and fill. Optical size 20px in `control-h` buttons, 16px in
  `button-sm` and pills, 18px in callouts, 22px in the nav islands.
- **Theme control:** one button, showing the mode it will switch *to*. A
  two-button toggle keeps an inactive control on screen permanently, which
  reads as a disabled state rather than as an alternative. The explicit
  two-option form survives only inside the account menu, where both modes are
  being listed rather than toggled.
- **Weight pairing:** stroke icons everywhere; filled icons only for *state*
  (checkbox tick, selected radio, current theme in the toggle, status glyph in a
  callout). Filled = "this is on".
- **Alignment:** icons in a text row are vertically centred on the cap height,
  not the line box, and separated from their label by `s-2`.
- **Accessibility:** decorative icons take `aria-hidden="true"` and are always
  accompanied by a text label. An icon-only control takes `aria-label` and, at
  ≥`md`, a tooltip is *not* substituted for the label — the label ships either
  way.
- **Directionality:** chevrons rotate rather than swap glyphs (accordion 0→180°,
  select 0→180°, drawer arrow 0→90°) so the transition is a single transform.

## Component Guidelines

Every component below is specified as: **anatomy → variants → states → keyboard
→ notes**. All visual values resolve to `components.*` in the frontmatter; none
are restated here as raw numbers. States common to every interactive component
are defined once, in Interaction Patterns, and are not repeated per component.

### Button

Anatomy: `[optional leading icon] label [optional trailing icon]`, centred, in a
`pill`, height `control-h`.

Variants: `primary` (inverted fill — one per view, the single most important
action), `secondary` (surface + `outline-strong`), `ghost` (no chrome, for
tertiary actions in dense rows), `danger` (destructive confirmation only),
`icon` (square, `aria-label` required), sizes `sm` / default / `lg`.

States: hover (colour only), active (`scale(0.97)`), focus-visible (custom ring),
disabled (`surface-3` fill, `on-surface-3` text, `aria-disabled` rather than the
`disabled` attribute when the control must stay focusable to explain itself),
loading (spinner replaces the leading icon, label stays, width locked to prevent
reflow, `aria-busy="true"`).

Keyboard: `Enter` / `Space` activate. Never remove a button from the tab order to
"disable" it — use `aria-disabled` and keep it reachable.

Notes: a `ghost` button in a row of `secondary` buttons is the correct pattern
for "Cancel"; never use `secondary` for both actions in a pair. Icon-only
buttons in a toolbar get `s-1` between them and rely on the 44px target.

### Input, Textarea, Input group

Anatomy: `label` (`label-md`) → `field` (`field-h`, `pill`) → `hint` or `error`
(`body-xs`). Label is always present and always visible; placeholder is never a
label substitute.

Variants: text input, textarea (radius `md`, min-height 120px, `resize: vertical`
only), input group (a field and a button sharing one `pill` boundary, focus ring
drawn on the group via `:focus-within`).

States: rest, hover, focus, filled, invalid (`error` border + message + 
`aria-invalid="true"`), disabled, read-only (no border change, `surface-2` fill).

Notes: the field boundary uses `outline-strong`, not `outline`. Invalid state is
never colour-only — the message text below is the actual signal and is linked by
`aria-describedby`.

### Checkbox, Radio, Toggle

Anatomy: a 20px box (`xs` radius) or circle (`full`), plus a clickable label at
`body-sm`. The real `<input>` is visually hidden but focusable, and the focus
ring is drawn on the visual box via `:focus-visible + .box`.

States: unchecked, checked (`primary` fill, `on-primary` glyph), indeterminate
(checkbox only, horizontal bar), disabled, invalid (group-level only).

Toggle is for *immediate, self-saving* settings; a checkbox is for values
submitted with a form. A toggle never appears inside a form with a Save button.
Toggle track is `44×26` with a 20px thumb, and carries a 1px `outline-strong`
border so the off state is identifiable at 3:1 without relying on the fill.

Keyboard: `Space` toggles. Radio groups: arrow keys move *and* select within the
group, `Tab` enters and leaves the group as one stop.

### Custom Select  *(new)*

A button-triggered listbox. Used instead of `<select>` when options need icons,
descriptions, or grouping; native `<select>` remains correct for long, plain,
data-entry lists (dates, countries) where the platform picker is better.

Anatomy: `trigger` (value + chevron, `field-h`, `pill`) → `menu` (`md`, popover
elevation, max-height 320px, own scroll) → `option` rows (`sm`, 
`control-h-sm`, leading check slot + label + optional description).

Roles: trigger `role="combobox"` with `aria-expanded`, `aria-haspopup="listbox"`,
`aria-controls`; menu `role="listbox"`; rows `role="option"` with
`aria-selected`. Active row is tracked with `aria-activedescendant` — DOM focus
stays on the trigger throughout, which keeps `Escape` handling trivial.

States: closed, open, option-active (pointer or keyboard `surface-3` wash),
option-selected (check glyph + `scrim` wash), disabled option (`aria-disabled`,
skipped by arrow keys), empty (see Empty States).

Keyboard: `Space`/`Enter`/`↓`/`↑` open; `↓`/`↑` move active; `Home`/`End` jump;
type-ahead matches by prefix within a 500ms buffer; `Enter` selects and closes;
`Escape` closes and restores the previous value; `Tab` closes and commits.

Notes: the menu is positioned below the trigger and flips above when it would
overflow the viewport; it matches the trigger width unless content forces wider.
Opening does not trap focus — this is a listbox, not a dialog.

### Segmented Control  *(new)*

A single-choice control for 2–5 short, mutually exclusive, immediately-applied
options (view mode, theme, timeframe). Not a substitute for tabs (which change
page regions and use `role="tablist"`), and not for more than five options.

Anatomy: a `pill` track at `surface-2` with 4px padding, containing equal-width
items; the selected item is a raised `surface` thumb with `outline-strong` and
`raised` elevation.

Roles: `role="radiogroup"` with `role="radio"` items, or `role="tablist"` when
it genuinely switches panels. Never both.

States: rest, hover (label darkens to `on-surface`), selected, disabled,
focus-visible (ring on the item, not the track).

Keyboard: `Tab` enters at the selected item; `←`/`→`/`Home`/`End` move and
select; the group is a single tab stop.

Notes: the thumb animates by `transform: translateX()` between fixed-width slots
over `duration-fast` with `ease-in-out`; it never resizes mid-transition. Labels
are `label-md`, one to two words, sentence case. Below `xs` a 4-item control
becomes a custom select rather than shrinking below the tap minimum.

### Multi-Input / OTP Field  *(new)*

Anatomy: `label` → a row of 4–8 cells (`48×56`, radius `sm`, `headline-sm`
centred) with `s-2` between them and a wider `s-4` gap at the group midpoint for
6+ cells → hint/error line.

Implementation: one visually-hidden `<input inputmode="numeric"
autocomplete="one-time-code" maxlength="6">` holding the real value, with the
cells as presentational boxes driven by its value. This is what makes paste,
platform autofill, and password managers work — the single most common failure
of hand-rolled OTP fields, and a WCAG 2.2 (3.3.8 Accessible Authentication)
requirement, since users must not be forced to transcribe by hand.

States: empty, focused (ring on the *current* cell, cursor bar), filled
(`outline-strong` → `on-surface-2` border, `ease-spring` pop), complete
(auto-submits after a 150ms settle), invalid (all cells `error`, message below,
value preserved so the user can correct rather than retype), disabled.

Keyboard: digits advance; `Backspace` on an empty cell steps back and clears the
previous; `←`/`→` move; `Cmd/Ctrl+V` fills from the clipboard, non-digits
stripped; `Escape` clears the whole group.

Notes: announce progress politely (`aria-describedby` on a live region reading
"3 of 6 entered") rather than announcing each keystroke. Never mask the digits.

### Avatar Dropdown Menu  *(new)*

Anatomy: `trigger` — avatar (`full`, 36px in nav) with an optional name at `md`+
→ `menu` (260px, `md`, popover elevation) → `header` (avatar + name + email at
`body-xs`/`on-surface-3`) → `s-2` divider → item groups → destructive item last,
separated by a divider and coloured `error`.

Roles: trigger `<button aria-haspopup="menu" aria-expanded>`, menu `role="menu"`,
items `role="menuitem"` (or `menuitemradio` for the theme row, which is a
segmented control inside the menu).

States: closed, open, item hover/active (`surface-3`), destructive item
(`error` text, `error-surface` on hover), disabled item.

Keyboard: `Enter`/`Space`/`↓` open and focus the first item; `↑` opens focusing
the last; arrows wrap; type-ahead by first letter; `Escape` closes and returns
focus to the trigger; `Tab` closes the menu and continues through the page.

Notes: unlike the select, DOM focus *moves into* the menu (menus own their
focus; listboxes do not). The menu is right-aligned to the trigger and flips to
left-aligned within 280px of the viewport edge. On viewports below `sm` it
becomes a bottom sheet with the same roles and the same items.

### Accordion  *(new)*

Anatomy: a stack of items, each `[trigger: heading + chevron]` + `[panel]`.
Trigger is a full-width `<button>` inside an `<h3>`; the heading level matches
the surrounding document outline.

Variants: **bordered** (each item its own `md` card, `s-3` between — for FAQ
lists), **flush** (items separated by `outline` hairlines, no card — for dense
reference and inside sidebars), single-open or multi-open.

States: collapsed, expanded (`aria-expanded="true"`, chevron 180°), hover
(trigger background `scrim`), focus-visible, disabled item.

Keyboard: `Enter`/`Space` toggle; `↑`/`↓` move between triggers; `Home`/`End`
jump to first/last. Each trigger is a tab stop; panel content is in the tab
order only when expanded.

Notes: panels animate with `grid-template-rows: 0fr → 1fr` over
`duration-normal`, which needs no measured height and does not jank.

**Open state lives on the item, not the trigger.** The trigger sits inside its
heading, so the panel is a sibling of the `<h3>` — not of the `<button>`. A
selector written as `.accordion-trigger[aria-expanded="true"] + .accordion-panel`
therefore matches nothing and the panel never opens. The state is carried on the
item instead:

```css
.accordion-item[data-open="true"] > .accordion-panel { grid-template-rows: 1fr; }

/* Same result without JavaScript, for browsers with :has() */
.accordion-item:has(.accordion-trigger[aria-expanded="true"]) > .accordion-panel {
  grid-template-rows: 1fr;
}
```

`aria-expanded` on the trigger remains the accessibility truth; `data-open` on
the item is the styling hook, and the script sets both together.

**The panel owes its trigger a gap.** The trigger paints a full-bleed wash on
hover and while expanded, so panel content starts `s-4` below it (`s-3` in the
flush variant) and ends `s-6` above the item's edge. Without the top padding
the answer sat flush against the washed trigger block and read as part of the
question.

**Find-in-page and the animation are sequenced, not simultaneous.**
`hidden="until-found"` applies `content-visibility: hidden`, which makes the
panel unmeasurable — so it cannot be removed and animated in the same frame. On
open, the attribute is dropped first and `data-open` is set on the next
animation frame; on close, `data-open` is cleared and the attribute is restored
on `transitionend` (with a timeout fallback). Where `beforematch` is
unsupported, the attribute is skipped entirely and only `data-open` is used.
Deep links to an anchor inside a collapsed panel open that panel before
scrolling.

### Modal  *(new)*

Built on `<dialog>` with `showModal()`; the native element supplies the top
layer, backdrop, focus trap, and `Escape` handling, and the polyfilled path is
only for browsers that lack it.

Anatomy: `backdrop` (`overlay`) → `dialog` (`lg`, `min(92vw, 520px)`, `modal`
elevation) → `header` (title `headline-xs` + close icon button) → `body`
(scrollable, `body-sm`) → `footer` (actions, right-aligned on `sm`+, full-width
stacked below `sm`, primary action last in DOM and rightmost).

Sizes: `sm` 400px (confirmations), default 520px, `lg` 720px (forms). Below `sm`
the modal becomes a bottom sheet: full width, `lg` radius on the top corners
only, `max-height: 88dvh`, `s-6` bottom padding for the home indicator.

States: closed, entering (`opacity` + `translateY(16px)` + `scale(0.98)` over
`duration-slow`, `ease-out`), open, exiting (reverse over `duration-normal`).

Keyboard: `Escape` closes; focus moves to the dialog on open (to the first
interactive element, or the dialog itself if none) and returns to the invoking
element on close; `Tab` cycles inside only.

Notes: `aria-labelledby` points at the title, `aria-describedby` at the body's
lead paragraph. Body scroll is locked via `overflow: hidden` plus scrollbar-width
compensation so the page does not shift. A modal never opens another modal;
a destructive confirmation replaces the current modal's content instead.

### Pill, Tag, Badge, Status dot

`pill` is the display chip (category, filter, meta). Filled `pill` is
attention-carrying and rare — one per card at most. Dots are 7px, `full`, and
always adjacent to a text label. An icon-only pill takes `aria-label`.
Interactive pills (filters) get hover and focus states and the 44px effective
target; static pills get neither and are `<span>`, not `<button>`.

### Callout

`[status icon] [title (label-lg)] [body (body-xs)]` in an `md` container with a
tinted `*-surface` background and a `1px` status border. Four tones: error,
success, warning, info. A neutral tone (surface + `outline`) exists for asides.
Callouts announcing a *result of the user's action* get `role="status"`
(polite) or `role="alert"` (assertive, errors only); static editorial callouts
get no role.

### Card

`lg` container, `flat` at rest, `raised` + `outline-strong` on hover, media at
16/10 above a `s-5` body. When the whole card is a link, the anchor wraps the
title and is stretched over the card with a pseudo-element — never wrap the
entire card in an `<a>` containing other interactive elements. Card titles are
`headline-sm`; a card never contains an `h1` or `h2`.

### Table

Wrapped in a `md`, `outline`-bordered, horizontally scrollable container with
`min-width: 480px` on the table. Header row: `caption-md` uppercase on
`surface-2`. Cells: `body-xs`, `s-4` padding, `outline-soft` row rules, last row
ruleless. Numeric columns are right-aligned and use `font-variant-numeric:
tabular-nums`. The scroll container takes `tabindex="0"` and an `aria-label` so
keyboard users can scroll it — a scrollable region must be focusable. **Code in
a table never wraps**: a token or class name is one word, and broken mid-name
(`.l-` / `container`) it reads as two different identifiers. The scroll
container owns horizontal overflow, so a long name scrolls instead.

### Code block

See the code-presentation rules in Interaction Patterns; visually: `md` radius,
`code-surface` fill, a `code-toolbar` strip carrying filename, language, and a
copy button, optional line numbers in a `code-gutter` column, and
`code-highlight` washes for called-out lines. Long lines scroll horizontally;
they never wrap by default, and a wrap toggle is available in the toolbar.

### Avatar

`full` radius, `surface-2` fill, 1px `outline`. Sizes `xs` 28 / `sm` 36 /
`md` 48 / `lg` 64 / `xl` 88. Fallback is initials at `label-md` centred on
`surface-3`, never a generic silhouette. Stacked groups overlap by 30% with a
2px `surface` ring and a `+N` counter chip after the fourth.

### Charts

A chart is a picture of a table, and the table is always in the DOM — not as a
fallback, but as the representation the chart is rendered *from*. Treating it as
a fallback is exactly how it ends up stale, unlabelled or dropped in a
refactor, which is the usual reason charts are inaccessible in practice.

**Library.** ApexCharts, loaded from a CDN in this kit and themed rather than
restyled. `assets/js/charts.js`
reads the computed value of every chart token and returns an options object;
`Neue.chart(options)` deep-merges the caller's options underneath it. A token
change therefore reaches every chart at once, and a theme change re-reads the
tokens through `updateOptions` rather than re-creating the chart. If the token layer cannot be read at all, the series ramp falls back
to literal values rather than letting Apex use its own off-system palette. With
the library absent entirely, the plot is hidden and the table takes over.

**Tokens.** `series-1…8` are categorical roles pointing at the `palette.viz-*`
ramp; charts read the roles, never the ramp, so a product can re-map the order
without touching a config. `chart-grid`, `chart-axis`, `chart-label`,
`chart-track`, `chart-tooltip` and `on-chart-tooltip` carry the chrome, and all
six are re-tuned in the dark theme. The series hues are **not** re-tuned: a hue
chosen to clear 3:1 on both page surfaces already clears it on both themes.

**Contrast floor.** Every series clears 3:1 against `background` and `surface`
(1.4.11 — a series has to be legible as a 2px line, not only as a large fill);
`chart-label` clears 4.5:1. Both are checked by `tools/audit-contrast.py`.

**Never colour alone.** Legend keys carry a shape as well as a hue, lines carry
a dash pattern past four series, and a stat's delta carries an arrow and a sign.
Past four categorical series, a palette stops communicating — use direct
labelling, small multiples, or "top 4 and the rest".

**The legend is ours.** Apex's legend is suppressed and replaced with real
`<button aria-pressed>` entries, so a series can be toggled from the keyboard
and announces its state. The plot carries `role="img"` with `aria-labelledby`
on the title and `aria-describedby` on the table.

**Degradation is specified, not incidental.** Under `prefers-reduced-motion`
entrance animation is disabled in the options object so it never runs; under
`forced-colors` the plot is hidden entirely, because an SVG plot loses its
palette and becomes a set of identical shapes; below `sm` a figure marked
`data-collapse="table"` shows the table instead.

## Navigation Patterns

A documentation page asks two independent "where am I" questions — *what site is
this* and *where am I inside this page*. An earlier revision answered both in the
chrome: two floating islands **plus** a full-width scrollspy section rail pinned
beneath them. The rail was the problem — a second row, a third alignment, and
124px of viewport gone before any content appeared. The islands were not. This
revision keeps the floating split and drops the rail.

### Three islands, one row

```
+------------------+        +--------------------------------+        +---------------+
| [mark]  Neue     |        | Overview  Foundations  ...     |        | [Q] [O] [=]   |
+------------------+        +--------------------------------+        +---------------+
   brand                            navigation                            actions
   1fr, justify start               auto, centred                         1fr, justify end
      <---- page scrolls visibly through these gaps ---->
```

`.nav-stack` is `position: sticky; top: 0` with `nav-top` (12px) of padding, and
holds a single `.nav-inner` row. That row is a three-column grid —
`1fr auto 1fr` — capped at `shell` (1440px) and carrying **the same responsive
gutters as `.shell`** (`gutter` → `gutter-md` → `gutter-lg`). The shared gutter
is what makes the brand island's left edge land on the sidebar rail and the
actions island's right edge land on the contents rail, at every width,
orientation and window size.

The `1fr auto 1fr` split is what balances the row: the navigation island is
optically centred in the viewport regardless of how wide the brand or the action
cluster happens to be, and neither outer island can push it off-centre. Each
island is `nav-h` (56px), `pill`, 1px `outline`, `float` elevation, with a
translucent `surface` and a backdrop blur where supported.

**The gaps are real.** `.nav-inner` sets `pointer-events: none` and each island
re-enables it, so the space between the islands is not an invisible click
blocker across the top of the page. Content scrolls visibly through it, which is
the entire point of a floating navigation in a reading-first system: the page
still reads as a page rather than a screen with a sealed top edge.

**They do not move.** No hide-on-scroll, no condense, no translate. Past 8px the
shadow deepens from `float` to `popover` and nothing else changes, so the layout
underneath never shifts. A navigation that disappears while you are reading is
one you have to hunt for, and it fights WCAG 2.4.11 the moment focus lands under
the returning bar.

### Responsive behaviour

| Width | Brand island | Navigation island | Actions island |
|---|---|---|---|
| `< xs` (480px) | Mark only — wordmark drops | Hidden (drawer) | Search · theme · menu, `control-h` |
| `xs`–`lg` | Mark + wordmark | Hidden (drawer) | Search · theme · menu |
| `lg`+ (1024px) | Mark + wordmark | Inline links, current one filled | Search · theme (menu retired) |

Below `lg` the centre track is empty and the two remaining islands sit at
opposite ends of the row, which is the correct mobile shape: two thumb-reachable
clusters with the whole width between them, rather than three cramped pills.

**Each island declares its own track** (`grid-column: 1 | 2 | 3`). This is not
decoration: with the centre island hidden, auto-placement flows the actions
island into the vacated `auto` track, and the two islands bunch toward the
middle-left instead of spreading to the edges. An empty `auto` track collapses
to zero width, so explicit placement is what keeps the outer islands anchored.

### In-page navigation

There is no second row. In-page section links live in the **TOC rail** at `xl`+,
in the **drawer** below `lg`, and — on any viewport — in the page's own section
headings, which are anchor targets. Neither occupies vertical space in the
reading column.

### Persistent sidebar (`lg`+)

At `lg` the drawer is retired and its contents become a sticky left rail:
grouped links, group labels at `mono-xs` uppercase, current item on `surface-3`
with a 2px `on-surface` left marker. The marker is an absolutely-positioned
pseudo-element with `border-radius: 0`, not a `border-left`: a border inherits
the link's `sm` corner radius and bows away from the text edge, which reads as a
rendering error rather than an indicator. The rail is `<nav aria-label="Docs">`,
scrolls independently, and preserves its scroll position across page loads.

### On-this-page TOC (`xl`+)

A second sticky rail, `<nav aria-label="On this page">`, listing `h2` and `h3`
anchors with the active one marked. Scrollspy is driven by `IntersectionObserver`
with `rootMargin: "-{scroll-offset} 0px -70% 0px"`, which resolves the ambiguity
of "which heading is current" to the topmost heading in the upper third of the
viewport. The active link is marked with `aria-current="location"`.

### Drawer (below `lg`)

Right-side sheet, `min(88vw, 380px)`, `modal` elevation, sliding over
`duration-slow` with `ease-in-out`. Contains: primary links at `headline-sm`,
the full docs tree as a flush accordion, and the theme control. Focus is trapped
while open, `Escape` closes, the trigger's `aria-expanded` reflects state, body
scroll is locked, and focus returns to the trigger on close.

### Rules

- Exactly one item is `aria-current` per navigation region. The navigation
  island uses
  `aria-current="page"`; the sidebar and TOC rails use `aria-current="location"`.
- Current state is never colour-only: the navigation island's current link is a filled
  inversion, the TOC's carries a left marker, and the sidebar's carries both a
  wash and a left marker.
- Skip link is the first focusable element on the page, visible on focus, and
  jumps to `#main` which carries `tabindex="-1"`.
- In-page anchors scroll with `scroll-behavior: smooth` (auto under reduced
  motion) and *move focus* to the target, not just the scroll position.
- Breadcrumbs are used only three levels deep or more; below that the sidebar's
  current-item marker is sufficient and a breadcrumb is noise.

## Interaction Patterns

### The custom focus system

Browser default focus rings are removed **globally and replaced globally**. The
two failure modes this avoids are (a) `outline: none` with no replacement, and
(b) a ring that is invisible in one of the two themes.

```css
:where(a, button, input, select, textarea, summary, [tabindex]):focus { outline: none; }

:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible,
.focus-ring:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
  border-radius: inherit;
}

/* Grouped controls draw one ring on the group, not on each child. */
.input-group:focus-within, .otp-group:focus-within {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}
```

**One indicator, and only one.** An earlier revision stacked three treatments on
a focused field: the 2px ring, a darkened border, *and* a 3px `focus-halo`
box-shadow. Together they read as a 7px band of chrome around a 48px input —
loud enough that the field looked like it was in an error state. The halo is
gone; `focus-halo` is retained as a token only for `forced-colors` fallback
work and is not applied by any component. A focused field shows the ring, and
its border does not change at all.

Contract:

- **`:focus-visible`, never `:focus`.** Mouse users never see a ring; keyboard
  and switch users always do.
- **The ring is 2px at 1px offset.** A 2px offset on top of the control's own
  1px border reads as a 5px band of chrome around a 48px field — heavy enough
  to look like an error state. 1px keeps the indicator concentric and clearly
  separated without shouting.
- **Composite fields size to their contents, not their column.** The OTP group
  is `align-self: start; width: max-content`. As a stretched flex child of
  `.field` it was full-column-width, so the ring was drawn around the whole
  field instead of around the six cells — a 900px indicator for a 340px
  control.
- **A cell does not repeat what the group already says.** While the OTP group
  is focused it draws the ring; the active cell therefore firms its border by
  one step to `on-surface-3` and shows the caret, rather than taking a
  near-black `primary` border. The old `scale(1.03)` on a filled cell is gone
  too: it made the row twitch as each digit landed.
- **Every field reserves 3px of bleed for it.** The ring is painted outside the
  border box, so a control flush against its container's edge gets it clipped on
  hover or focus. `.field`, `.input-group`, `.otp-group` and `.segmented` carry
  `padding: 3px; margin: -3px`, which reserves the space and then removes it
  from the layout — spacing is unchanged and the ring always has somewhere to
  land.
- **Programmatic focus on containers is silent.** `#main` and scroll regions
  carry `tabindex="-1"` so they can be focused by the skip link or after a
  dialog closes; `[tabindex="-1"]:focus` is explicitly ringless, because a
  2px outline around the entire content column is a bug, not an affordance.
- The indicator is `2px` of `focus` (= `primary`) with a `2px` offset of
  `focus-offset` (= `surface`). Against every surface in both themes this is at
  least 17:1 — far past the 3:1 required by 2.4.11/2.4.13.
- `outline-offset` is positive so the ring never overlaps the control's own
  border; `border-radius: inherit` keeps the ring concentric on both pill and
  rounded-rectangle controls.
- Composite widgets draw the ring on the **visual** element, not the hidden
  input: `.check input:focus-visible ~ .box`.
- `:focus-within` drives the ring for grouped controls (input group, OTP field),
  and only one ring is ever visible at a time.
- Anything the sticky nav could cover sets `scroll-margin-top: var(--scroll-offset)`
  so a focused element is never obscured (2.4.11).
- `@media (forced-colors: active)` swaps to `outline: 2px solid CanvasText` and
  restores system colours; no token is trusted in forced-colors mode.

### Controllers bind once

Every controller is bound inside a single `boot()` that is guarded by
`document.documentElement.dataset.neueBooted`. A double-bound toggle fires an
even number of times and cancels itself out, which presents as "the control does
nothing" rather than as an error — the hardest class of bug to see. The guard
makes a duplicate script include harmless.

### Hover, press, and disabled

Hover is a *colour* change (`scrim` wash, border darkening, opacity for filled
surfaces) delivered over `duration-fast`. Press is a *transform* (`scale(0.97)`,
icon buttons `0.95`) over `duration-instant`. Hover states are suppressed under
`@media (hover: none)` so touch devices do not get sticky hover. Disabled
controls lose pointer events and drop to `surface-3`/`on-surface-3`; when the
reason matters, `aria-disabled` is used instead so the control stays focusable
and can explain itself.

### Code presentation

Code is a first-class content type here, not styled `<pre>`.

- **Structure:** `figure.code` → `figcaption.code-toolbar`
  (`[lang badge] filename … [wrap] [copy]`) → `pre[tabindex="0"]` → `code`.
  `tabindex="0"` on the `pre` makes the horizontally-scrollable region keyboard
  reachable, and it carries an `aria-label` naming the sample.
- **Tokenisation:** highlighting is applied by wrapping tokens in
  `<span class="tok-*">`, one class per `colors.code-*` role. Every syntax colour
  is a token; there is no hard-coded hex in any theme. Languages covered by the
  reference implementation: HTML, CSS, JavaScript/JSX, JSON, Markdown, Bash,
  YAML. An unknown language degrades to plain `code-plain` — never to an
  approximate highlighter, which produces confidently wrong colours.
- **Semantics over rainbow:** seven roles carry meaning (keyword, string, number,
  function, attribute, tag, comment) and comments are deliberately the lowest
  contrast in the set (still ≥4.5:1) so they recede without disappearing.
- **Line numbers** are an opt-in `data-line-numbers` attribute, rendered as a
  `code-gutter` column that is `user-select: none` so copied code stays clean.
- **Highlighted lines** (`data-highlight="3,7-9"`) get a full-bleed
  `code-highlight` wash plus a 2px `primary` left marker — not colour alone.
- **Inline chips are tinted when — and only when — the whole chip is one
  machine-readable pattern.** In an achromatic system, token names and values
  set in neutral ink blend into the prose around them, so a chip whose entire
  content is a token (`--color-primary`, `{colors.primary}`), a value (`16px`,
  `4.5:1`), a quoted string, or a literal (`true`, `none`) takes the matching
  audited syntax role. Mixed or prose-ish chips — file names, phrases,
  attribute+value pairs — stay neutral. Whole-chip is the line because
  substring painting turns colour back into decoration, and the point of the
  tint is a guarantee: *this exact string is machine-readable as written*.
  Inline chips sit on `code-surface` rather than `surface-2` for the same
  reason — the syntax roles are audited against `code-surface`, so the chip
  inherits those contrast guarantees without a second audit matrix.
- **Copy** writes to the clipboard, swaps the icon to a check for 1600ms, and
  announces "Copied" through a polite live region.
- **Diff** lines use `code-added`/`code-removed` for the text *and* a `+`/`−`
  gutter glyph.
- Inline `code` is `mono-md` on `surface-2` with a hairline and `xs` radius; it
  never appears inside a heading.

### Scroll and reveal

Sticky elements are `position: sticky` with explicit `top` values from the
z-ladder. Scroll-linked reveals fire once. Anchor navigation both scrolls and
moves focus. `scroll-padding-top: var(--scroll-offset)` is set on the root so
browser-native anchor jumps (back button, find-in-page) also clear the nav.

### Copy, feedback, and undo

Every action that changes state confirms it in the same vocabulary as the
control that triggered it — "Publish" produces "Published". Confirmations for
destructive actions are modals with the destructive verb on the button
("Delete draft", never "OK"). Where undo is possible, it is offered in the
confirmation rather than the action being blocked by a dialog.

## Forms

### Structure

`<form>` → `fieldset` per logical group (legend at `label-md`, visually styled
as a `mono-xs` uppercase eyebrow) → field rows → actions. Fields stack in a
single column at all widths; two-column field rows appear only at `md`+ and only
for genuinely paired values (first/last name, city/postcode). Vertical rhythm:
`s-2` label→field, `s-2` field→hint, `s-5` between fields, `s-7` before actions.

### Labels and help

- Every field has a visible `<label for>`. Placeholder text is an *example*, not
  a label, and disappears on input — it is never the only description.
- Hint text sits below the field at `body-xs`/`on-surface-3`, is linked with
  `aria-describedby`, and states the constraint *before* the user hits it
  ("At least 12 characters"), not after.
- Optional fields are marked "(optional)"; required fields are not marked with
  an asterisk. If most fields are required, marking the exceptions is less
  noise and unambiguous for screen readers.

### Validation

- **Validate on submit, and on blur only for fields the user has already
  completed and left invalid.** Never validate on keystroke — it flags a
  half-typed email as wrong.
- An invalid field gets: `aria-invalid="true"`, an `error`-coloured border, and
  a message below in `error` with a leading status icon. Three channels, not
  colour alone.
- On failed submit, focus moves to the first invalid field and a summary
  `role="alert"` callout appears above the actions listing the failures as links
  to each field.
- Error text names the fix, not the failure: "Enter a date in the future", not
  "Invalid input".
- Success is a `role="status"` callout plus the form returning to a clean state;
  a form that has just been submitted successfully never silently resets.

### WCAG 2.2 specifics

- **3.3.7 Redundant Entry** — information already given in this process is
  pre-filled or offered for selection (e.g. "same as billing address").
- **3.3.8 Accessible Authentication** — the OTP field accepts paste and
  autofill; no field in the system blocks paste; no step requires transcription,
  puzzle-solving, or memorisation.
- **2.5.7 Dragging Movements** — nothing in the system requires a drag; any
  future reorder control must ship keyboard and click alternatives.
- **3.2.6 Consistent Help** — the help affordance sits in the same place in the
  utility island on every page.
- Autocomplete tokens (`name`, `email`, `one-time-code`, `new-password`) are set
  on every field that has one.

## Loading States

Loading is communicated by the shape of the thing that is coming, at the place
it will appear. There are three mechanisms and each has one job.

| Mechanism | Use when | Behaviour |
|---|---|---|
| **Skeleton** | The layout is known and the wait is >300ms | `surface-3` blocks at `sm`/`full` radius matching the real content's shape; a 1.6s shimmer sweep that stops after 10s and holds still. Never for text under two lines. |
| **Inline spinner** | A control is working (button submit, copy, refresh) | 16px, `currentColor`, replaces the leading icon; label unchanged; button width locked; `aria-busy="true"` on the control |
| **Progress bar** | Determinate work with a known total (upload) | 4px `pill` track on `surface-3`, `primary` fill, `aria-valuenow` |

Rules: nothing shows a loading state before 300ms — a fast response that flashes
a skeleton feels slower than no indicator at all. Skeletons preserve the exact
final layout so there is zero cumulative layout shift on resolve. The region
being replaced is `aria-busy="true"`, and the result is announced once through a
polite live region ("12 components loaded"), never per item. A skeleton is
`aria-hidden`; the live region carries the meaning. Under reduced motion the
shimmer is replaced by a static `surface-3` fill.

"Preserves the exact final layout" is a size contract, not a resemblance: a
skeleton block carries the same box as the thing it replaces, so
`.skeleton--media` is `aspect-ratio: 16 / 10` — identical to `.card-media` —
with `flex: 0 0 auto` so it cannot absorb its card's spare height. It must
**not** be capped with `max-height`: on a stretched flex child the browser
resolves *width* from the ratio once height is constrained, and the block comes
out narrower and taller than its card and breaks out of it.

## Empty States

An empty screen is an instruction, not an apology. Every empty state has three
parts and, unless the emptiness is a *result* the user caused, a fourth.

1. **Icon** — 32px, `on-surface-3`, stroke, one that names the missing thing.
2. **Title** — `headline-xs`, states what is not here in the user's words:
   "No components yet".
3. **Body** — `body-sm`, `on-surface-2`, one sentence saying what to do:
   "Add your first component to see it in this gallery."
4. **Action** — a `primary` button performing exactly that, when there is an
   action to take.

Three flavours:

- **First-run** (nothing has been created): all four parts; the action is the
  point of the screen.
- **No results** (a filter or search excluded everything): title names the
  query, body suggests a broader term, action is "Clear filters". Never show a
  first-run illustration here — the user has data, they just cannot see it.
- **Cleared** (the user emptied it deliberately): quiet single line, no
  illustration, no action. Do not congratulate someone for reaching inbox zero
  twice.

Layout: centred in the region it replaces, `s-9` vertical padding, content
capped at 40ch, on `surface` inside the container's existing border — an empty
state never introduces its own card. In menus and selects, the empty state
shrinks to a single `body-sm`/`on-surface-3` row ("No matches") and the region
carries `role="status"` so the change is announced.

## Error States

Errors are matched to blast radius. The system distinguishes four.

| Scope | Presentation | Recovery |
|---|---|---|
| **Field** | Border `error` + message below + `aria-invalid` | Inline, immediate; value preserved |
| **Form** | `role="alert"` callout above the actions, links to each failed field | Fix and resubmit |
| **Region** | The region's content is replaced by an inline error block (icon, one-line cause, "Try again") | Retry that region only; the rest of the page stays usable |
| **Page** | Full-page state using the empty-state layout at `headline-md` | "Reload", plus a route back to something that works |

Rules:

- **Say what happened and what to do.** "Could not load components. Check your
  connection and try again." Not "Something went wrong."
- **Never blame, never apologise.** Errors are in the interface's voice, not a
  person's. No "Oops!", no "Sorry!", no exclamation marks.
- **Preserve the user's work.** A failed submit never clears fields. A failed
  save keeps the draft and says the save failed, rather than reverting.
- **Expose the technical detail behind a disclosure**, not in the message. A
  flush accordion labelled "Technical details" containing the request ID and
  status in `mono-md` serves support without taxing everyone else.
- **Errors announce once.** `role="alert"` on the container; retries update the
  same node rather than stacking new alerts.
- **Offline** is a distinct state, not a generic error: a `warning` callout
  pinned below the nav stack, auto-dismissing when connectivity returns.
- 404 and 500 pages use the page-scope layout, keep the full navigation (a
  broken URL should not also strip the way out), and offer search.

## Accessibility

**Target: WCAG 2.2 Level AA, in both themes, at every breakpoint.** Where the
system already exceeds it, the stricter value is the requirement.

### Colour and contrast

Body text ≥4.5:1, large text ≥3:1 (the system holds ≥4.5:1 for all text),
interactive boundaries and state indicators ≥3:1. Full measurements are in the
Colors section. No information is carried by hue alone anywhere: status pairs
hue with icon and text, the current nav item pairs it with fill, validity pairs
it with a message, and diff lines pair it with `+`/`−` glyphs.

### Keyboard

Every interactive element is reachable and operable by keyboard, in DOM order,
with a visible `:focus-visible` indicator. No positive `tabindex` values. Focus
is trapped only inside modals and the drawer, and is always restored to the
invoking element on close. Composite widgets follow APG roving-tabindex or
`aria-activedescendant` patterns as documented per component. `Escape` closes
the topmost dismissible layer and nothing else.

### Structure and semantics

One `h1` per page; heading levels never skip. Landmarks: `banner`, `navigation`
(each labelled), `main` (`id="main"`, `tabindex="-1"`), `contentinfo`. Lists are
lists, buttons are buttons, links navigate and buttons act. `lang` is set on
`<html>`. Page titles are unique and lead with the page name.

### Motion, timing, targets

Reduced motion is honoured globally with complete still states. Nothing
auto-plays, auto-advances, flashes more than three times per second, or imposes
a time limit. Pointer targets are ≥44px (2.5.8 requires 24px). All
pointer-driven functionality has a keyboard equivalent; nothing requires a drag
(2.5.7); nothing requires a path-based gesture (2.5.1).

### WCAG 2.2 additions, explicitly

| SC | How this system satisfies it |
|---|---|
| 2.4.11 Focus Not Obscured (Min) | `scroll-margin-top`/`scroll-padding-top` at `scroll-offset`; the sticky nav can never cover a focused element |
| 2.4.12 Focus Not Obscured (Enh) | Sticky nav hides on scroll-down, so no persistent overlay covers focus |
| 2.4.13 Focus Appearance | 2px indicator, 2px offset, ≥17:1 against every adjacent surface |
| 2.5.7 Dragging Movements | No drag-only interaction exists |
| 2.5.8 Target Size (Min) | 44px floor, well past the 24px requirement |
| 3.2.6 Consistent Help | Help sits in the actions island, same position sitewide |
| 3.3.7 Redundant Entry | Previously entered values are pre-filled or selectable |
| 3.3.8 Accessible Authentication (Min) | OTP accepts paste and autofill; no transcription or cognitive test |

### Assistive-technology behaviour

Live regions are used sparingly and politely: one polite region for copy/status
confirmations, `role="alert"` reserved for errors the user must act on. Icon-only
controls carry `aria-label`. Decorative SVG is `aria-hidden`. Images have
meaningful `alt`, or `alt=""` when decorative. `prefers-contrast: more` thickens
hairlines to `outline-strong` and raises muted ink to `on-surface-2`.
`forced-colors: active` drops all backgrounds and shadows and relies on system
colours with `CanvasText` borders.

### Testing floor

Before a component is considered done: keyboard-only pass, screen-reader pass
(VoiceOver/Safari and NVDA/Firefox), 200% zoom with no loss of function, 400%
zoom reflow to single column with no horizontal scroll, both themes,
reduced-motion, forced-colors, and automated axe-core with zero violations.

## Do's and Don'ts

### Tokens

| Do | Don't |
|---|---|
| Resolve every value to a token: `var(--color-on-surface-2)` | Write `#424242`, `rgba(0,0,0,.5)`, or `13px` in a component |
| Add a token when a genuinely new role appears | Add a token for a one-off tint |
| Name tokens by role or appearance: `surface-2`, `outline-strong` | Name tokens by content or page: `hero-grey`, `docs-border` |
| Override by role name in `themes.dark` | Duplicate the whole colour block for dark |
| Put consumable scales in the frontmatter | Leave a scale in a prose table where a build cannot read it |

### Colour

| Do | Don't |
|---|---|
| Use `outline-strong` for the boundary of any control | Draw an input with `outline` — it looks right and fails 1.4.11 |
| Pair every status hue with an icon and a label | Rely on a red border alone to mean "invalid" |
| Keep the palette achromatic | Introduce a decorative accent hue; it would break the "colour = meaning" contract |
| Use `*-surface` tints for callout backgrounds only | Set status colours as text on saturated fills |

### Typography

| Do | Don't |
|---|---|
| Build hierarchy from size, colour, and space | Reach for weight 600+; it does not exist here |
| Use mono for machine-authored content | Use mono for emphasis or for a "technical" mood |
| Cap prose at `measure` (72ch) | Let paragraphs stretch to the full `wide` container |
| Set negative tracking above 18px only | Letter-space body text or lowercase labels |

### Layout

| Do | Don't |
|---|---|
| Break wide content out of the reading column | Widen the reading column to fit a table |
| Use the 4px scale for every gap | Type `18px` because `16px` "looked tight" |
| Give every wide child its own `overflow-x: auto` | Rely on `body { overflow-x: hidden }` to hide a layout bug |
| Set `minmax(0, 1fr)` on grid content tracks | Let a code block blow out the shell grid |

### Components and interaction

| Do | Don't |
|---|---|
| Replace the focus ring globally when you remove it | Write `outline: none` anywhere without the paired `:focus-visible` rule |
| Use `pill` for controls, `md`/`lg` for containers | Mix the two — shape is the affordance signal in a colourless palette |
| Use `<dialog>` and native `showModal()` | Hand-roll a focus trap when the platform ships one |
| Keep one `primary` button per view | Stack two filled buttons side by side |
| Let the OTP field accept paste and autofill | Build six separate inputs that break password managers |
| Give a scrollable region `tabindex="0"` and a label | Ship a table a keyboard user cannot scroll |

### Motion and content

| Do | Don't |
|---|---|
| Animate `transform` and `opacity` | Animate `height`, `top`, or `width` |
| Give reduced motion a complete still state | Leave `opacity: 0` behind when animation is disabled |
| Write errors that name the fix | Write "Oops! Something went wrong." |
| Say "Publish" → "Published" | Say "Submit" → "Success!" |

## Assumptions

Everything in this section is inference, not confirmed requirement. Each item
states what was assumed and what it was inferred from.

1. **Product and scope.** The source artefact is a style-guide page for "Neue",
   a Ghost-published reading site (footer credit, article-card and prose
   components). It is assumed to be a publication plus its design-system
   documentation. No product brief, roadmap, or analytics were supplied.
2. **Default theme is light.** The source sets `data-theme="light"` explicitly
   on first paint. Retained, with an added `prefers-color-scheme` default and a
   persisted user override — the source honoured neither.
3. **The palette carries no brand hue.** The source is entirely achromatic
   except for four status colours. Treated as intent rather than as an
   unfinished palette; `primary`/`on-primary` are exposed as separate tokens so
   a brand hue can be introduced later without touching text roles.
4. **Contrast corrections were required and are non-negotiable.** The source's
   muted ink (`oklch(0.58)`) reaches only ~4.0:1 on the page field and was used
   at 11–12px, and its control borders (`oklch(0.92)`) reach 1.27:1. Muted ink
   was darkened to `0.52` and `outline-strong` was introduced. These change the
   rendering slightly; the alternative was shipping known AA failures.
5. **780px for `content`.** Derived, not chosen: it is the widest container in
   which `body-md` still lands under 72ch with gutters applied. "Better utilises
   modern displays" was interpreted as *more room for non-prose*, which is why
   `wide` (1120px) was added rather than widening prose further.
6. **Three islands, and no second row.** The split floating navigation was the
   requirement; the sticky section rail beneath it was my addition, and it was
   the part that cost 124px of viewport and gave the page a third alignment.
   The rail was removed and the islands were rebalanced onto a `1fr auto 1fr`
   grid sharing the shell's gutters. In-page discovery moved to the rails,
   which were already carrying it at `lg`+ anyway.
7. **Icon fonts replaced with inline SVG.** The source used Phosphor via CDN.
   Changed for offline resilience and to avoid tofu inside icon-only controls.
   Glyph shapes are equivalent, not identical.
8. **Fonts self-host in production.** The source loads DM Sans and JetBrains
   Mono from Google Fonts; the reference site keeps that link with a
   metric-similar fallback stack. Self-hosting with `font-display: swap` is
   recommended for production but is not implemented here.
9. **Syntax scheme is authored, not adopted.** No existing highlighting theme
   was specified, so a seven-role scheme was derived from the palette and tuned
   to ≥4.5:1 on `code-surface` in both themes. Any highlighter can be adapted by
   mapping its classes onto `colors.code-*`.
10. **`elevation` is an extension token group.** The base standard has shadow
    tiers named in prose. Tiers are consumed by a build, so they are tokenised
    as an accept-with-warning group *and* documented in Elevation & Depth, which
    satisfies both the "shadow names a tier" rule and "no consumable values in
    prose".
11. **Section naming follows the format standard, not the request's wording**,
    where the two differ. Mapping: "Color System" → §4 Colors; "Layout &
    Spacing" and "Component Guidelines" and "Navigation Patterns" are accepted
    aliases; "Empty / Loading / Error States" ship as three top-level sections
    in the standard's required order (Loading, Empty, Error).
12. **No content model, auth, search backend, or i18n requirement was given.**
    Search is specified as a UI affordance only. The system is LTR-authored;
    logical properties are used throughout so RTL is mechanical, but RTL is
    untested.
13. **Component states are inferred from convention** (WAI-ARIA Authoring
    Practices) wherever the source had no equivalent component — which is all
    six new components.

14. **Six shells cover the organisation's deliverables.** Taken from the Studio
    layout kit, which had already validated the set. Adapted rather than
    adopted: Studio's cascade layers, `slk-` prefix and adapter targets were
    left behind, and the region vocabulary, size classes and primitive API were
    kept because they are the parts a second team has to agree with.
15. **ApexCharts is the charting library.** Stated as a preference, taken as a
    decision. The theme adapter is a thin translation layer — roughly 60 lines
    of it are Apex-shaped — so a move to ECharts or Chart.js would be a rewrite
    of `charts.js` and nothing else. No chart tokens are Apex-specific.
16. **Phosphor is the icon vocabulary, not the delivery mechanism.** See
    Iconography for the reasoning and for how to comply with the webfont form
    if that is required.

## Open Questions


1. **Is there a brand hue coming?** If a marketing palette exists, `primary`
   and `on-primary` are the only tokens that should change, and the status
   ramp would need re-checking against it. Confirm before anyone hard-codes
   "primary = black".
2. **Should `wide` break-outs exist below `xl`?** They currently collapse to
   full width at `lg`, which means a 1180px laptop shows galleries at ~940px
   while the sidebar takes 260px. An alternative is to suppress the sidebar on
   gallery-heavy pages. Needs a decision informed by real traffic widths.
3. **Search: local or backend?** The utility island reserves the slot and the
   keyboard shortcut (`/`), but scope, indexing, and result presentation are
   undefined. If it is remote, it needs its own loading, empty, and error
   states from this file's patterns.
4. **Does the drawer survive at `lg`+?** It is currently retired in favour of
   the sidebar. If mobile-style navigation is wanted on desktop for narrow
   windows, the crossover point needs to be a token rather than a media query.
5. **Toast / notification pattern is unspecified.** Live-region confirmations
   are defined, but nothing persistent. If toasts are needed, they need a stack
   position, a dismissal contract, and a slot in the z-ladder (`70` is
   provisionally reserved).
6. **Data-visualisation palette.** An achromatic system has no categorical
   colour ramp. Charts would need a defined sequence that does not collide with
   the status four, plus non-colour encoding for AA compliance.
7. **Dark-theme first paint.** The reference implementation reads
   `prefers-color-scheme` in a blocking inline script to avoid a flash. Confirm
   this is acceptable to the CMS's script policy, or move the theme attribute to
   server-side rendering.
8. **Localisation and long strings.** Segmented control labels and nav links are
   sized for English. German or Finnish would overflow the segmented control at
   `xs`; the fallback (collapsing to a select) is specified but the trigger
   threshold is a guess.
9. **Print styles.** Not specified. A reading-first system probably wants them:
   hide navigation, expand accordions, print link URLs, force light theme.
10. **Does the OTP field need a resend timer?** The component handles entry but
    not the surrounding flow (send, expiry, resend cooldown), which is a
    product decision with its own copy requirements.

11. **One colour vocabulary, or two?** The org standard's names
    (`--color-border`, `--color-text`) and this system's (`--color-outline`,
    `--color-on-surface`) are both published, with the standard's defined as
    references. Two vocabularies is a comprehension cost even when it is not a
    correctness one. If the org wants a single set, say which, and the rename
    is one mechanical pass across 76 component definitions.
12. **Does the `500`-is-canonical rule survive contact with the contrast
    floor?** Neue's status colours point at `600` because `500` does not reach
    4.5:1 as text on white in these ramps. Either the standard's ramps should be
    darkened at `500`, or the rule should be stated as "`500` is canonical for
    fills; text selects the first step that meets the floor". This is worth
    resolving centrally rather than per-product.
13. **Should the layout kit ship as a separate package?** It is currently four
    files inside this system. A second product adopting the shells but not the
    Neue component library would want `layouts.css` alone, which argues for
    splitting it — but a split invites the two halves to drift.
14. **Which chart types still need specifying?** Area, bar, line, scatter and
    sparkline are specified and demonstrated. Stacked bars, box plots,
    histograms, heatmaps and geographic maps have tokens but no worked pattern
    and no accessibility contract yet.
15. **The Studio font stack was not adopted.** Studio ships Bounded, Certia,
    Editorial New and Space Grotesk, all licensed. Neue stays on DM Sans and
    JetBrains Mono. If the org intends one typographic identity across both
    kits, that is a decision above this document — and a licensing question
    before it is a design one.
