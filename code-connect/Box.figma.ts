// url=https://www.figma.com/design/Dkp0DYbxpt76atpJ4kkTnf/Baklava-Mobile-Component-Library?node-id=14417-3366
// source=src/components/Box/Box.tsx
// component=Box
import figma from 'figma';
const instance = figma.selectedInstance;

const shadow = instance.getEnum('Shadow', {
  True: true,
  False: false,
});

export default {
  example: figma.code`
    <Box
      backgroundColor="neutralFull"
      borderRadius="m"
      ${
        shadow
          ? figma.code`
        shadowColor="black"
        shadowOffset={{ width: 0, height: 4 }}
        shadowOpacity={0.1}
        shadowRadius={20}
        elevation={4}`
          : ''
      }
    >
      {/* Add content */}
    </Box>
  `,
  imports: ["import { Box } from '@trendyol/baklava-react-native'"],
  id: 'box',
  metadata: { nestable: true },
};
