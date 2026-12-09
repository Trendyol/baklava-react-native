import * as restyle from '@ergenekonyigit/restyle';
import * as React from 'react';
import { Text as RNText } from 'react-native';
import {
  BoxProps,
  TextProps,
  Theme,
  ThemeContext,
  ThemeProvider,
  VariantProps,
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
} from '.';
import theme from './theme';
import { render } from './test-utils';

// Type level guarantee: `Theme` and `VariantProps` are importable from the
// package root, so custom components no longer need `@ergenekonyigit/restyle`.
const textVariantProps: VariantProps<Theme, 'textVariants'> = {
  variant: 'body1',
};

const customBoxProps: BoxProps<Theme> = {
  p: '2xs',
  backgroundColor: 'primaryKey',
};

const customTextProps: TextProps<Theme> = {
  variant: 'body2',
  color: 'contentPrimary',
};

const ThemedBox = createBox<Theme>();
const ThemedText = createText<Theme>();

const ThemeReporter = () => {
  const resolvedTheme = useTheme<Theme>();

  return (
    <RNText testID="theme-reporter">{resolvedTheme.colors.primaryKey}</RNText>
  );
};

describe('styling API exports', () => {
  it('re-exports the restyle values from the package root', () => {
    expect(ThemeProvider).toBe(restyle.ThemeProvider);
    expect(ThemeContext).toBe(restyle.ThemeContext);
    expect(useTheme).toBe(restyle.useTheme);
    expect(useRestyle).toBe(restyle.useRestyle);
    expect(useResponsiveProp).toBe(restyle.useResponsiveProp);
    expect(createTheme).toBe(restyle.createTheme);
    expect(createBox).toBe(restyle.createBox);
    expect(createText).toBe(restyle.createText);
    expect(createVariant).toBe(restyle.createVariant);
    expect(createRestyleComponent).toBe(restyle.createRestyleComponent);
    expect(createRestyleFunction).toBe(restyle.createRestyleFunction);
    expect(composeRestyleFunctions).toBe(restyle.composeRestyleFunctions);
  });

  it('exports the Theme type so VariantProps can be built from it', () => {
    expect(textVariantProps).toStrictEqual({ variant: 'body1' });
    expect(theme.textVariants).toHaveProperty('body1');
  });

  it('resolves the Baklava theme through the re-exported ThemeProvider', () => {
    // when
    const { getByTestId } = render(
      <ThemeProvider theme={theme}>
        <ThemeReporter />
      </ThemeProvider>,
      { wrapper: undefined },
    );

    // then
    expect(getByTestId('theme-reporter').props.children).toBe(
      theme.colors.primaryKey,
    );
  });

  it('builds a custom component from the re-exported helpers', () => {
    // when
    const { getByTestId } = render(
      <ThemedBox testID="box" {...customBoxProps}>
        <ThemedText testID="text" {...customTextProps}>
          Custom
        </ThemedText>
      </ThemedBox>,
    );

    // then
    expect(getByTestId('box')).toBeTruthy();
    expect(getByTestId('text').props.children).toBe('Custom');
  });
});
