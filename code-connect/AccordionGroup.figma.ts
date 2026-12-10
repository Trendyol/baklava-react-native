// url=https://www.figma.com/design/Dkp0DYbxpt76atpJ4kkTnf/Baklava-Mobile-Component-Library?node-id=8548-974
// source=src/components/Accordion/AccordionGroup.tsx
// component=AccordionGroup
import figma from 'figma';
const instance = figma.selectedInstance;

/**
 * `Accordion_list` can contain any number of Accordion instances. Collecting
 * all connected Accordion items avoids dropping rows when the list grows.
 */
const items = instance
  .findConnectedInstances(n => n.codeConnectId() === 'accordion', {
    traverseInstances: true,
  })
  .filter(n => n.type === 'INSTANCE')
  .map(n => n.executeTemplate().example);

export default {
  example: figma.code`
    <AccordionGroup>
      ${items}
    </AccordionGroup>
  `,
  imports: ["import { AccordionGroup } from '@trendyol/baklava-react-native'"],
  id: 'accordion-group',
  metadata: { nestable: false },
};
