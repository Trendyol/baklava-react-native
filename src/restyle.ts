/**
 * Styling API that Baklava components are built on.
 *
 * Baklava already depends on `@ergenekonyigit/restyle`, so everything a
 * consumer needs to write custom components on top of the design system is
 * re-exported here. Prefer importing from `@trendyol/baklava-react-native`
 * instead of `@ergenekonyigit/restyle` directly: that keeps a single styling
 * dependency in the app and the `Theme` type in sync with the shipped theme.
 */

// values
export {
  ThemeContext,
  ThemeProvider,
  composeRestyleFunctions,
  createBox,
  createRestyleComponent,
  createRestyleFunction,
  createText,
  createTheme,
  createVariant,
  useResponsiveProp,
  useRestyle,
  useTheme,
} from '@ergenekonyigit/restyle';

// types
export type {
  AllProps,
  BackgroundColorProps,
  BaseTheme,
  BorderProps,
  BoxProps,
  ColorProps,
  LayoutProps,
  OpacityProps,
  PositionProps,
  ResponsiveValue,
  SafeVariants,
  ShadowProps,
  SpacingProps,
  TextProps,
  TextShadowProps,
  TypographyProps,
  VariantProps,
  VisibleProps,
} from '@ergenekonyigit/restyle';

/**
 * The resolved Baklava theme, e.g. `VariantProps<Theme, 'textVariants'>`.
 */
export type { Theme } from './theme';
