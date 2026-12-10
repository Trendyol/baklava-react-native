// url=https://www.figma.com/design/Dkp0DYbxpt76atpJ4kkTnf/Baklava-Mobile-Component-Library?node-id=14754-1923
// source=src/components/Tabs/Tabs.tsx
// component=Tabs.Option
import figma from 'figma';
const instance = figma.selectedInstance;

const title = instance.getString('Tab Title');
const showCaption = instance.getBoolean('Show Caption');
const caption = instance.getString('Caption Text');
const showBadge = instance.getBoolean('Badge');
const redDot = instance.getBoolean('Dot');
const showIcon = instance.getBoolean('Icon');
const disabled = instance.getEnum('State', {
  Active: false,
  Inactive: false,
  Disabled: true,
});

/**
 * The icon layer is named after the chosen icon in Figma (`heart_fill` by
 * default). The Tab component accepts the same icon names through `iconName`.
 */
const iconInstance = showIcon
  ? instance.findInstance('heart_fill', { traverseInstances: true })
  : null;
const iconName =
  iconInstance && iconInstance.type === 'INSTANCE'
    ? iconInstance.name
    : undefined;

export default {
  example: figma.code`
    <Tabs.Option
      value="${title}"
      title="${title}"
      disabled={${disabled}}
      redDot={${redDot}}
      ${iconName ? figma.code`iconName="${iconName}"` : ''}
      ${showCaption ? figma.code`caption="${caption}"` : ''}
      ${showBadge ? figma.code`badgeText="1"` : ''}
    />
  `,
  imports: ["import { Tabs } from '@trendyol/baklava-react-native'"],
  id: 'tab',
  metadata: { nestable: true },
};
