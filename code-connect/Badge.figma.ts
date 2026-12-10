// url=https://www.figma.com/design/Dkp0DYbxpt76atpJ4kkTnf/Baklava-Mobile-Component-Library?node-id=3782-38572
// source=src/components/Badge/Badge.tsx
// component=Badge
import figma from 'figma';
const instance = figma.selectedInstance;

const text = instance.getString('Text');
const figmaVariant = instance.getEnum('Select Badge', {
  Info: 'info',
  Success: 'success',
  Warning: 'warning',
  Primary: 'primary',
  Danger: 'danger',
  Accent: 'accent',
  Neutral: 'neutral',
});
const size = instance.getEnum('Size', {
  Large: 'large',
  Medium: 'medium',
  Small: 'small',
});
const background = instance.getEnum('Background', {
  None: 'none',
  Light: 'light',
  Dark: 'dark',
});
const showIcon = instance.getBoolean('Left Icon');
const iconSwap = instance.getInstanceSwap('Left Icon Type');
const iconName =
  iconSwap && iconSwap.type === 'INSTANCE' ? iconSwap.name : undefined;

/**
 * Figma exposes Info / Primary / Accent as separate badge colours. The React
 * Badge keeps one `default` variant plus the semantic variants, so Info and
 * Accent are expressed through the `color` / `backgroundColor` overrides.
 */
const variant =
  figmaVariant === 'success' ||
  figmaVariant === 'warning' ||
  figmaVariant === 'danger' ||
  figmaVariant === 'neutral'
    ? figmaVariant
    : figmaVariant === 'accent'
    ? 'ai'
    : 'default';

const darkBackground =
  figmaVariant === 'info'
    ? 'infoKey'
    : figmaVariant === 'accent'
    ? 'featuredKey'
    : figmaVariant === 'primary'
    ? 'primaryKey'
    : figmaVariant === 'neutral'
    ? 'neutralDarker'
    : figmaVariant === 'success'
    ? 'successKey'
    : figmaVariant === 'warning'
    ? 'warningKey'
    : 'dangerKey';

const backgroundColor =
  background === 'dark'
    ? darkBackground
    : background === 'light'
    ? figmaVariant === 'info'
      ? 'infoContrast'
      : figmaVariant === 'accent'
      ? 'featuredContrast'
      : undefined
    : undefined;

const color =
  background === 'dark'
    ? 'neutralFull'
    : figmaVariant === 'info'
    ? 'infoKey'
    : figmaVariant === 'accent'
    ? 'featuredKey'
    : undefined;

const transparent = background !== 'light' || backgroundColor !== undefined;
const icon = showIcon
  ? iconName
    ? figma.code`icon="${iconName}"`
    : ''
  : figma.code`icon={null}`;

export default {
  example: figma.code`
    <Badge
      variant="${variant}"
      size="${size}"
      text="${text}"
      ${transparent ? figma.code`transparent` : ''}
      ${color ? figma.code`color="${color}"` : ''}
      ${backgroundColor ? figma.code`backgroundColor="${backgroundColor}"` : ''}
      ${icon}
    />
  `,
  imports: ["import { Badge } from '@trendyol/baklava-react-native'"],
  id: 'badge',
  metadata: { nestable: true },
};
