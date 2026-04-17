import { createTamagui, createTokens, createFont } from 'tamagui'
import { shorthands } from '@tamagui/shorthands'
import { themes, tokens as defaultTokens } from '@tamagui/themes'
import { createMedia } from '@tamagui/react-native-media-driver'

// Catppuccin Mocha color palette
const catppuccinMocha = {
  rosewater: '#f5e0dc',
  flamingo: '#f2cdcd',
  pink: '#f5c2e7',
  mauve: '#cba6f7',
  red: '#f38ba8',
  maroon: '#eba0ac',
  peach: '#fab387',
  yellow: '#f9e2af',
  green: '#a6e3a1',
  teal: '#94e2d5',
  sky: '#89dceb',
  sapphire: '#74c7ec',
  blue: '#89b4fa',
  lavender: '#b4befe',
  text: '#cdd6f4',
  subtext1: '#bac2de',
  subtext0: '#a6adc8',
  overlay2: '#9399b2',
  overlay1: '#7f849c',
  overlay0: '#6c7086',
  surface2: '#585b70',
  surface1: '#45475a',
  surface0: '#313244',
  base: '#1e1e2e',
  mantle: '#181825',
  crust: '#11111b',
}

// Create custom tokens based on Catppuccin
const tokens = createTokens({
  color: {
    // Catppuccin colors
    rosewater: catppuccinMocha.rosewater,
    flamingo: catppuccinMocha.flamingo,
    pink: catppuccinMocha.pink,
    mauve: catppuccinMocha.mauve,
    red: catppuccinMocha.red,
    maroon: catppuccinMocha.maroon,
    peach: catppuccinMocha.peach,
    yellow: catppuccinMocha.yellow,
    green: catppuccinMocha.green,
    teal: catppuccinMocha.teal,
    sky: catppuccinMocha.sky,
    sapphire: catppuccinMocha.sapphire,
    blue: catppuccinMocha.blue,
    lavender: catppuccinMocha.lavender,
    text: catppuccinMocha.text,
    subtext1: catppuccinMocha.subtext1,
    subtext0: catppuccinMocha.subtext0,
    overlay2: catppuccinMocha.overlay2,
    overlay1: catppuccinMocha.overlay1,
    overlay0: catppuccinMocha.overlay0,
    surface2: catppuccinMocha.surface2,
    surface1: catppuccinMocha.surface1,
    surface0: catppuccinMocha.surface0,
    base: catppuccinMocha.base,
    mantle: catppuccinMocha.mantle,
    crust: catppuccinMocha.crust,
  },
  space: defaultTokens.space,
  size: defaultTokens.size,
  radius: defaultTokens.radius,
  zIndex: defaultTokens.zIndex,
})

// Create fonts
const interFont = createFont({
  family: 'Inter',
  size: {
    1: 11,
    2: 12,
    3: 13,
    4: 14,
    5: 16,
    6: 18,
    7: 20,
    8: 22,
    9: 30,
    10: 42,
    11: 52,
    12: 62,
    13: 72,
    14: 92,
    15: 114,
    16: 124,
  },
  lineHeight: {
    1: 17,
    2: 18,
    3: 19,
    4: 20,
    5: 22,
    6: 24,
    7: 26,
    8: 28,
    9: 36,
    10: 48,
    11: 58,
    12: 68,
    13: 78,
    14: 98,
    15: 120,
    16: 130,
  },
  weight: {
    4: '400',
    7: '700',
  },
  letterSpacing: {
    4: 0,
    7: -1,
  },
})

// Create custom dark theme using Catppuccin colors
const catppuccinDarkTheme = {
  background: catppuccinMocha.base,
  backgroundHover: catppuccinMocha.surface0,
  backgroundPress: catppuccinMocha.surface1,
  backgroundFocus: catppuccinMocha.surface0,
  backgroundStrong: catppuccinMocha.mantle,
  backgroundTransparent: 'rgba(30, 30, 46, 0)',
  color: catppuccinMocha.text,
  colorHover: catppuccinMocha.subtext1,
  colorPress: catppuccinMocha.text,
  colorFocus: catppuccinMocha.subtext1,
  colorTransparent: 'rgba(205, 214, 244, 0)',
  borderColor: catppuccinMocha.surface0,
  borderColorHover: catppuccinMocha.surface1,
  borderColorFocus: catppuccinMocha.surface2,
  borderColorPress: catppuccinMocha.surface1,
  placeholderColor: catppuccinMocha.overlay0,
  outlineColor: catppuccinMocha.overlay1,

  // Accent colors
  blue1: catppuccinMocha.crust,
  blue2: catppuccinMocha.mantle,
  blue3: catppuccinMocha.base,
  blue4: catppuccinMocha.surface0,
  blue5: catppuccinMocha.surface1,
  blue6: catppuccinMocha.surface2,
  blue7: catppuccinMocha.blue,
  blue8: catppuccinMocha.blue,
  blue9: catppuccinMocha.blue,
  blue10: catppuccinMocha.sapphire,
  blue11: catppuccinMocha.sky,
  blue12: catppuccinMocha.text,

  green1: catppuccinMocha.crust,
  green2: catppuccinMocha.mantle,
  green3: catppuccinMocha.base,
  green4: catppuccinMocha.surface0,
  green5: catppuccinMocha.surface1,
  green6: catppuccinMocha.surface2,
  green7: catppuccinMocha.green,
  green8: catppuccinMocha.green,
  green9: catppuccinMocha.green,
  green10: catppuccinMocha.teal,
  green11: catppuccinMocha.green,
  green12: catppuccinMocha.text,

  red1: catppuccinMocha.crust,
  red2: catppuccinMocha.mantle,
  red3: catppuccinMocha.base,
  red4: catppuccinMocha.surface0,
  red5: catppuccinMocha.surface1,
  red6: catppuccinMocha.surface2,
  red7: catppuccinMocha.red,
  red8: catppuccinMocha.red,
  red9: catppuccinMocha.red,
  red10: catppuccinMocha.maroon,
  red11: catppuccinMocha.red,
  red12: catppuccinMocha.text,

  yellow1: catppuccinMocha.crust,
  yellow2: catppuccinMocha.mantle,
  yellow3: catppuccinMocha.base,
  yellow4: catppuccinMocha.surface0,
  yellow5: catppuccinMocha.surface1,
  yellow6: catppuccinMocha.surface2,
  yellow7: catppuccinMocha.yellow,
  yellow8: catppuccinMocha.yellow,
  yellow9: catppuccinMocha.yellow,
  yellow10: catppuccinMocha.peach,
  yellow11: catppuccinMocha.yellow,
  yellow12: catppuccinMocha.text,
}

export const config = createTamagui({
  tokens,
  themes: {
    ...themes,
    dark: catppuccinDarkTheme,
    light: catppuccinDarkTheme, // Use dark theme for both since we want dark mode
  },
  fonts: {
    heading: interFont,
    body: interFont,
  },
  shorthands,
  media: createMedia({
    xs: { maxWidth: 660 },
    sm: { maxWidth: 800 },
    md: { maxWidth: 1020 },
    lg: { maxWidth: 1280 },
    xl: { maxWidth: 1420 },
    xxl: { maxWidth: 1600 },
    gtXs: { minWidth: 660 + 1 },
    gtSm: { minWidth: 800 + 1 },
    gtMd: { minWidth: 1020 + 1 },
    gtLg: { minWidth: 1280 + 1 },
    short: { maxHeight: 820 },
    tall: { minHeight: 820 },
    hoverNone: { hover: 'none' },
    pointerCoarse: { pointer: 'coarse' },
  }),
})

export default config

export type Conf = typeof config

declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}
