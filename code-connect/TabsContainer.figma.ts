// url=https://www.figma.com/design/Dkp0DYbxpt76atpJ4kkTnf/Baklava-Mobile-Component-Library?node-id=14754-2041
// source=src/components/Tabs/Tabs.tsx
// component=Tabs
import figma from 'figma';
const instance = figma.selectedInstance;

/**
 * `Tab_Container` is the only published Tabs component. It owns the tab bar
 * (`Tab Group`), the tabs (`Tab`) and the content slot (`Slot`), so it
 * generates the complete Tabs structure:
 * `Tabs` + `Tabs.List` + `Tabs.Option` + `Tabs.Content`.
 */
const tabInstances = instance
  .findConnectedInstances(n => n.codeConnectId() === 'tab', {
    traverseInstances: true,
  })
  .filter((n): n is import('figma').InstanceHandle => n.type === 'INSTANCE');

const getTabState = (tab: import('figma').InstanceHandle) =>
  tab.getEnum('State', {
    Active: 'active',
    Inactive: 'inactive',
    Disabled: 'disabled',
  });

const activeTab = tabInstances.find(tab => getTabState(tab) === 'active');
const value =
  (activeTab ?? tabInstances[0])?.getString('Tab Title') || 'Tab Title';

const tabOptions = tabInstances.map(tab => {
  const title = tab.getString('Tab Title');
  const state = getTabState(tab);
  const caption = tab.getString('Caption Text');

  return figma.code`
    <Tabs.Option
      value="${title}"
      title="${title}"
      ${state !== 'disabled' ? figma.code`caption="${caption}"` : ''}
      ${state === 'inactive' ? figma.code`badgeText="1"` : ''}
      ${state === 'disabled' ? figma.code`disabled` : ''}
    />`;
});

/**
 * The content slot is rendered as a plain slot. When the designer leaves it
 * empty Figma reports a `SLOT`-only result, so the snippet falls back to a
 * short comment instead of a "cannot be rendered" placeholder.
 */
const slot = instance.getSlot('Slot');
const hasRenderableContent = (slot ?? []).some(
  section => section.type !== 'SLOT' && section.type !== 'ERROR',
);
const content = hasRenderableContent
  ? slot
  : figma.code`{/* Add the content of the active tab */}`;

export default {
  example: figma.code`
    <Tabs value="${value}" onValueChange={() => {}}>
      <Tabs.List>
        ${tabOptions}
      </Tabs.List>
      <Tabs.Content value="${value}">
        ${content}
      </Tabs.Content>
    </Tabs>
  `,
  imports: ["import { Tabs } from '@trendyol/baklava-react-native'"],
  id: 'tabs',
  metadata: { nestable: false },
};
