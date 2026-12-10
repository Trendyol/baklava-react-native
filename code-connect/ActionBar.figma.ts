// url=https://www.figma.com/design/Dkp0DYbxpt76atpJ4kkTnf/Baklava-Mobile-Component-Library?node-id=3179-37894
// source=src/components/ActionBar/ActionBar.tsx
// component=ActionBar
import figma from 'figma';
const instance = figma.selectedInstance;

const type = instance.getEnum('Type', {
  Placeholder: 'placeholder',
  Vertical: 'vertical',
  Checkbox: 'checkbox',
  Horizontal: 'horizontal',
});
const direction = type === 'horizontal' ? 'horizontal' : 'vertical';

const slot1 = type === 'placeholder' ? instance.getSlot('Slot 1') : undefined;

/**
 * `Button Count` can be 1-3 and every variant keeps its buttons as direct
 * children. Collecting the connected Button instances keeps the generated
 * snippet in sync with the count and with the Button mapping.
 */
const buttons = instance
  .findConnectedInstances(n => n.codeConnectId() === 'button', {
    traverseInstances: true,
  })
  .filter(n => n.type === 'INSTANCE')
  .map(n => n.executeTemplate().example);

const checkboxLabel = instance
  .findLayers(n => n.type === 'TEXT')
  .map(n => (n.type === 'TEXT' ? n.textContent : ''))
  .find(Boolean);

const checkbox =
  type === 'checkbox'
    ? figma.code`<Checkbox checked label="${
        checkboxLabel ?? 'Checkbox'
      }" onPress={() => {}} />`
    : '';

export default {
  example: figma.code`
    <ActionBar direction="${direction}">
      ${slot1 ? slot1 : ''}
      ${checkbox}
      ${buttons}
    </ActionBar>
  `,
  imports: [
    "import { ActionBar, Checkbox } from '@trendyol/baklava-react-native'",
  ],
  id: 'action-bar',
  metadata: { nestable: false },
};
