// url=https://www.figma.com/design/Dkp0DYbxpt76atpJ4kkTnf/Baklava-Mobile-Component-Library?node-id=14330-28
// source=src/components/Text/Text.tsx
// component=Text
import figma from 'figma';
import { findText } from './template-helpers';

const instance = figma.selectedInstance;

const text = findText(instance, 'Text');

export default {
  example: figma.code`
    <Text variant="subtitle3Regular">${text}</Text>
  `,
  imports: ["import { Text } from '@trendyol/baklava-react-native'"],
  id: 'text',
  metadata: { nestable: true },
};
