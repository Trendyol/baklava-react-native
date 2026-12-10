// url=https://www.figma.com/design/Dkp0DYbxpt76atpJ4kkTnf/Baklava-Mobile-Component-Library?node-id=8025-16806
// source=src/components/Accordion/Accordion.tsx
// component=Accordion
import figma from 'figma';
import { findText, hasSlotContent } from './template-helpers';

const instance = figma.selectedInstance;

const title = findText(instance, 'Accordion Title');
const open = instance.getEnum('Open', {
  True: true,
  False: false,
});
const fullWidth = instance.getEnum('Full Width', {
  True: true,
  False: false,
});
const showIcon = instance.getBoolean('Icon');

/**
 * Placeholder variants expose their body through Slot 1 or Slot 2 depending on
 * `Full Width`; pick whichever slot actually contains content.
 */
const slot1 = instance.getSlot('Slot 1');
const slot2 = instance.getSlot('Slot 2');
const content = hasSlotContent(slot1)
  ? slot1
  : hasSlotContent(slot2)
  ? slot2
  : undefined;

/**
 * The Figma footer row can hold Button 1 and Button 2. Collecting every
 * connected Button keeps both actions in the snippet and respects the
 * `Buttons` / `Button 1` / `Button 2` visibility properties.
 */
const showButtons = instance.getBoolean('Buttons');
const buttons = showButtons
  ? instance
      .findConnectedInstances(n => n.codeConnectId() === 'button', {
        traverseInstances: true,
      })
      .filter(n => n.type === 'INSTANCE')
      .map(n => n.executeTemplate().example)
  : [];

export default {
  example: figma.code`
    <Accordion
      title="${title}"
      open={${open}}
      fullWidth={${fullWidth}}
      headerIcon={${showIcon}}
    >
      ${hasSlotContent(content) ? content : ''}
      ${
        buttons.length > 0
          ? figma.code`<Box flexDirection="row" gap="m">
        ${buttons}
      </Box>`
          : ''
      }
    </Accordion>
  `,
  imports: ["import { Accordion, Box } from '@trendyol/baklava-react-native'"],
  id: 'accordion',
  metadata: { nestable: true },
};
