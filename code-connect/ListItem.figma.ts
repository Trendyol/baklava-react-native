// url=https://www.figma.com/design/Dkp0DYbxpt76atpJ4kkTnf/Baklava-Mobile-Component-Library?node-id=15002-9711
// source=src/components/ListItem/ListItem.tsx
// component=ListItem
import figma from 'figma';
import { findText, hasSlotContent } from './template-helpers';

const instance = figma.selectedInstance;

const type = instance.getEnum('Type', {
  Product: 'product',
  Basic: 'basic',
});
const variant = instance.getEnum('Variant', {
  Default: 'default',
  Divider: 'divider',
  Box: 'box',
  Border: 'border',
});
const state = instance.getEnum('State', {
  Default: 'default',
  Pressed: 'pressed',
  Selected: 'selected',
  Disabled: 'disabled',
});
const selected = state === 'selected';
const disabled = state === 'disabled';

const showTopContent = instance.getBoolean('Show Top Content');
const showBadgeGroup = instance.getBoolean('Show Badge Group');
const showFooterContent = instance.getBoolean('Show Footer Content');
const showOpposite = instance.getBoolean('Oppsite Content');

const topContent = showTopContent ? instance.getSlot('Top Content') : undefined;
const badges = showBadgeGroup ? instance.getSlot('Badge Group') : undefined;
const footerContent = showFooterContent
  ? instance.getSlot('Footer Content')
  : undefined;
const rightColumn = showOpposite ? instance.getSlot('Right Colums') : undefined;

/**
 * Badge instances live in the Top Content slot or in the Badge Group slot. A
 * hidden slot must not contribute badges, so both visibility booleans and the
 * layer path are checked.
 */
const badgeInstances = instance
  .findLayers(n => n.type === 'INSTANCE' && n.name === 'Badge', {
    traverseInstances: true,
  })
  .filter((n): n is import('figma').InstanceHandle => n.type === 'INSTANCE')
  .map(badge => {
    const path = badge.path ?? [];
    const textLayer = badge.findLayers(n => n.type === 'TEXT')[0];
    const text =
      textLayer && textLayer.type === 'TEXT' ? textLayer.textContent : '';
    return {
      text,
      inTopContent: path.some(part => part.startsWith('Top Content')),
      inBadgeGroup: path.includes('Badge Group'),
    };
  });

const renderBadges = (items: typeof badgeInstances) =>
  items
    .filter(item => item.text)
    .map(item => figma.code`<Badge text="${item.text}" />`);

const topBadges = showTopContent
  ? renderBadges(badgeInstances.filter(item => item.inTopContent))
  : [];
const groupBadges = showBadgeGroup
  ? renderBadges(badgeInstances.filter(item => item.inBadgeGroup))
  : [];

/** Product type keeps its content in the `Content Area` slot. */
const contentArea = instance.getSlot('Content Area');
const contentHasContent = hasSlotContent(contentArea);
const title = contentHasContent ? '' : findText(instance, 'Baslik');
const description = contentHasContent ? '' : findText(instance, 'Description');

/** Basic type splits its content into two column slots. */
const leftColumn = instance.getSlot('Left Colums');
const leftHasContent = hasSlotContent(leftColumn);
const leftTitle = leftHasContent ? '' : findText(instance, 'Title');

const showImage = instance.getBoolean('Image');
const imageInstance = instance.findInstance('_List_Item/Image_');
const imageSize =
  imageInstance && imageInstance.type === 'INSTANCE'
    ? imageInstance.getEnum('Size', {
        Small: 'small',
        Medium: 'medium',
        Large: 'large',
      })
    : undefined;
const imageBadge =
  imageInstance && imageInstance.type === 'INSTANCE'
    ? imageInstance.getEnum('Count', {
        True: '1',
        False: undefined,
      })
    : undefined;

const showActionButton = instance.getBoolean('Right Button');

/** Elements is a swap: Radio, Check, Icon or the Buybox badge. */
const showElements = instance.getBoolean('Elements');
const elements = showElements
  ? instance.findInstance('_List_Item/Elements_')
  : null;
let leading;
if (elements && elements.type === 'INSTANCE') {
  const elementType = elements.getEnum('Type', {
    Buybox: 'buybox',
    Radio: 'radio',
    Check: 'check',
    Icon: 'icon',
  });

  if (elementType === 'radio') {
    const radio = elements.findInstance('Radio');
    const isSelected =
      radio && radio.type === 'INSTANCE'
        ? radio.getEnum('Selected', { True: true, False: false }) ?? false
        : false;
    leading = figma.code`<RadioButton selected={${isSelected}} onPress={() => {}} />`;
  } else if (elementType === 'check') {
    const checkbox = elements.findInstance('Checkbox');
    const checked =
      checkbox && checkbox.type === 'INSTANCE'
        ? checkbox.getEnum('State', {
            Default: false,
            Selected: true,
            Indeterminate: true,
            Danger: false,
          }) ?? false
        : false;
    leading = figma.code`<Checkbox checked={${checked}} onPress={() => {}} />`;
  } else if (elementType === 'icon') {
    const icon = elements.findInstance('check_fill');
    const iconName =
      icon && icon.type === 'INSTANCE' ? icon.name : 'check_fill';
    leading = figma.code`<Icon name="${iconName}" />`;
  } else if (elementType === 'buybox') {
    leading = figma.code`<Badge text="Buybox" />`;
  }
}

const showSwitch = instance.getBoolean('Switch');
const switchInstance = showSwitch ? instance.findInstance('Switch') : null;
let trailing;
if (switchInstance && switchInstance.type === 'INSTANCE') {
  const active =
    switchInstance.getEnum('Active', { True: true, False: false }) ?? false;
  trailing = figma.code`<Switch value={${active}} onValueChange={() => {}} />`;
}

/** Collapse footer types become the ListItem collapse props. */
const footerInstance = showFooterContent
  ? instance.findInstance('_List_Item/Footer_')
  : null;
const footerType =
  footerInstance && footerInstance.type === 'INSTANCE'
    ? footerInstance.getEnum('Type', {
        'Collapse Closed': 'collapsed',
        'Collapse Open': 'expanded',
        Button: 'button',
        'Button Group': 'button-group',
      })
    : undefined;
const footerLabel =
  footerInstance && footerInstance.type === 'INSTANCE'
    ? footerInstance.getString('Label')
    : '';

const collapseProps =
  footerType === 'collapsed'
    ? figma.code`collapsible expanded={false} expandLabel="${footerLabel}"`
    : footerType === 'expanded'
    ? figma.code`collapsible expanded collapseLabel="${footerLabel}"`
    : '';

export default {
  example: figma.code`
    <ListItem
      type="${type}"
      variant="${variant}"
      ${selected ? figma.code`selected` : ''}
      ${disabled ? figma.code`disabled` : ''}
      ${showActionButton ? figma.code`showActionButton` : ''}
      ${showImage ? figma.code`image="https://picsum.photos/300/300"` : ''}
      ${showImage && imageSize ? figma.code`imageSize="${imageSize}"` : ''}
      ${showImage && imageBadge ? figma.code`imageBadge="${imageBadge}"` : ''}
      ${leading ? figma.code`leading={${leading}}` : ''}
      ${trailing ? figma.code`trailing={${trailing}}` : ''}
      ${
        title
          ? figma.code`title="${title}"`
          : leftTitle
          ? figma.code`title="${leftTitle}"`
          : ''
      }
      ${collapseProps}
      ${
        hasSlotContent(topContent)
          ? figma.code`topContent={<>${topContent}</>}`
          : topBadges.length > 0
          ? figma.code`topContent={<>${topBadges}</>}`
          : ''
      }
      ${
        hasSlotContent(badges)
          ? figma.code`badges={<>${badges}</>}`
          : groupBadges.length > 0
          ? figma.code`badges={<>${groupBadges}</>}`
          : ''
      }
      ${
        hasSlotContent(rightColumn)
          ? figma.code`oppositeContent={<>${rightColumn}</>}`
          : ''
      }
      ${
        !collapseProps && hasSlotContent(footerContent)
          ? figma.code`footer={<>${footerContent}</>}`
          : ''
      }
    >
      ${
        contentHasContent
          ? contentArea
          : leftHasContent
          ? leftColumn
          : description
      }
    </ListItem>
  `,
  imports: [
    "import { Badge, Checkbox, Icon, ListItem, RadioButton, Switch } from '@trendyol/baklava-react-native'",
  ],
  id: 'list-item',
  metadata: { nestable: true },
};
