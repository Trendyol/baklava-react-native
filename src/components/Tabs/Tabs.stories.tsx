import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import Box from '../Box/Box';
import Text from '../Text/Text';
import Tabs from './Tabs';
import { useWindowDimensions } from 'react-native';

const TabsMeta: Meta<typeof Tabs> = {
  title: 'Tabs',
  component: Tabs,
  argTypes: {
    onValueChange: { action: 'pressed the button' },
  },
  args: {
    value: 'tab1',
    defaultValue: 'tab1',
  },
};

export default TabsMeta;

type Story = StoryObj<typeof TabsMeta>;

export const Basic: Story = {
  render: args => {
    const [value, setValue] = React.useState('');
    React.useEffect(() => {
      setValue(args.value);
    }, [args.value]);
    return (
      <>
        <Text p="2xs" variant="subtitle01Bold">
          Tabs
        </Text>
        <Tabs
          {...args}
          onValueChange={setValue}
          value={value}
          defaultValue="tab1">
          <Tabs.List>
            <Tabs.Option value="tab1" title="Tab Title" caption="Caption" />
            <Tabs.Option value="tab2" title="Tab Title" />
          </Tabs.List>
          <Tabs.Content value="tab1">
            <Text>Tab 1 Content</Text>
          </Tabs.Content>
          <Tabs.Content value="tab2">
            <Text>Tab 2 Content</Text>
          </Tabs.Content>
        </Tabs>
      </>
    );
  },
};

export const TabTypes: Story = {
  render: () => {
    return (
      <>
        <Text p="2xs" variant="subtitle01Bold">
          Tab Types
        </Text>
        <Box px="m" py="2xs">
          <Tabs value={'tab1'} onValueChange={() => {}} defaultValue="tab1">
            <Tabs.List>
              <Tabs.Option value="tab1" title="Active Tab" caption="Caption" />
              <Tabs.Option
                value="tab2"
                title="Inactive Tab"
                caption="Caption"
              />
              <Tabs.Option
                value="tab2"
                title="Disabled Tab"
                caption="Caption"
                disabled
              />
            </Tabs.List>
          </Tabs>
        </Box>
      </>
    );
  },
};

export const Cases: Story = {
  render: () => {
    const [value, setValue] = useState('tab1');
    const [value2, setValue2] = useState('tab1');
    const [value3, setValue3] = useState('tab1');
    const [value4, setValue4] = useState('tab1');

    return (
      <>
        <Text p="2xs" variant="subtitle01Bold">
          Tab Cases
        </Text>
        <Box px="m" py="2xs">
          <Tabs value={value} onValueChange={setValue} defaultValue="tab1">
            <Tabs.List>
              <Tabs.Option value="tab1" title="Tab Title" caption="Caption" />
              <Tabs.Option value="tab2" title="Tab Title" />
            </Tabs.List>
            <Tabs.Content value="tab1">
              <Text>Tab 1 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab2">
              <Text>Tab 2 Content</Text>
            </Tabs.Content>
          </Tabs>
        </Box>

        <Box px="m" py="2xs" mt="5xl">
          <Tabs value={value2} onValueChange={setValue2} defaultValue="tab1">
            <Tabs.List>
              <Tabs.Option value="tab1" title="Tab Title" caption="Caption" />
              <Tabs.Option value="tab2" title="Tab Title" caption="Caption" />
              <Tabs.Option
                value="tab3"
                title="Tab Title"
                caption="Caption"
                disabled
              />
            </Tabs.List>
            <Tabs.Content value="tab1">
              <Text>Tab 1 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab2">
              <Text>Tab 2 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab3">
              <Text>Tab 3 Content</Text>
            </Tabs.Content>
          </Tabs>
        </Box>

        <Box px="m" py="2xs" mt="5xl">
          <Tabs value={value3} onValueChange={setValue3} defaultValue="tab1">
            <Tabs.List>
              <Tabs.Option
                value="tab1"
                title="Lorem ipsum dolor sit amet"
                caption="Caption"
              />
              <Tabs.Option value="tab2" title="Tab Title" caption="Caption" />
            </Tabs.List>
            <Tabs.Content value="tab1">
              <Text>Tab 1 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab2">
              <Text>Tab 2 Content</Text>
            </Tabs.Content>
          </Tabs>
        </Box>

        <Box px="m" py="2xs" mt="5xl">
          <Tabs value={value4} onValueChange={setValue4} defaultValue="tab1">
            <Tabs.List>
              <Tabs.Option value="tab1" title="Tab Title" caption="Caption" />
              <Tabs.Option value="tab2" title="Tab Title" caption="Caption" />
              <Tabs.Option value="tab3" title="Tab Title" />
              <Tabs.Option value="tab4" title="Tab Title" caption="Caption" />
              <Tabs.Option value="tab5" title="Tab Title" caption="Caption" />
            </Tabs.List>
            <Tabs.Content value="tab1">
              <Text>Tab 1 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab2">
              <Text>Tab 2 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab3">
              <Text>Tab 3 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab4">
              <Text>Tab 4 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab5">
              <Text>Tab 5 Content</Text>
            </Tabs.Content>
          </Tabs>
        </Box>
      </>
    );
  },
};

export const IconAndBadge: Story = {
  render: () => {
    const [value1, setValue1] = useState('tab1');
    const [value2, setValue2] = useState('tab1');
    const [value3, setValue3] = useState('tab1');
    const [value4, setValue4] = useState('tab1');

    return (
      <>
        <Text p="2xs" variant="subtitle01Bold">
          Icon And Badge Tab Cases
        </Text>

        <Box px="m" py="2xs" mt="5xl">
          <Tabs value={value1} onValueChange={setValue1} defaultValue="tab1">
            <Tabs.List>
              <Tabs.Option value="tab1" title="Tab Title" caption="Caption" />
              <Tabs.Option
                value="tab2"
                title="Tab Title"
                caption="Caption"
                iconName="heart"
              />
              <Tabs.Option value="tab3" title="Tab Title" />
            </Tabs.List>
            <Tabs.Content value="tab1">
              <Text>Tab 1 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab2">
              <Text>Tab 2 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab3">
              <Text>Tab 3 Content</Text>
            </Tabs.Content>
          </Tabs>
        </Box>

        <Box px="m" py="2xs" mt="5xl">
          <Tabs value={value2} onValueChange={setValue2} defaultValue="tab1">
            <Tabs.List>
              <Tabs.Option value="tab1" title="Tab Title" caption="Caption" />
              <Tabs.Option
                value="tab2"
                title="Tab Title"
                caption="Caption"
                badgeText="New"
              />
              <Tabs.Option value="tab3" title="Tab Title" />
            </Tabs.List>
            <Tabs.Content value="tab1">
              <Text>Tab 1 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab2">
              <Text>Tab 2 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab3">
              <Text>Tab 3 Content</Text>
            </Tabs.Content>
          </Tabs>
        </Box>

        <Box px="m" py="2xs" mt="5xl">
          <Tabs value={value3} onValueChange={setValue3} defaultValue="tab1">
            <Tabs.List>
              <Tabs.Option value="tab1" title="Tab Title" caption="Caption" />
              <Tabs.Option
                value="tab2"
                title="Tab Title"
                caption="Caption"
                iconName="confetti"
                badgeText="Lorem"
              />
              <Tabs.Option value="tab3" title="Tab Title" />
            </Tabs.List>
            <Tabs.Content value="tab1">
              <Text>Tab 1 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab2">
              <Text>Tab 2 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab3">
              <Text>Tab 3 Content</Text>
            </Tabs.Content>
          </Tabs>
        </Box>

        <Box px="m" py="2xs" mt="5xl">
          <Tabs value={value4} onValueChange={setValue4} defaultValue="tab1">
            <Tabs.List>
              <Tabs.Option value="tab1" title="Tab Title" caption="Caption" />
              <Tabs.Option
                value="tab2"
                title="Tab Title"
                caption="Caption"
                redDot
              />
              <Tabs.Option value="tab3" title="Tab Title" redDot />
            </Tabs.List>
            <Tabs.Content value="tab1">
              <Text>Tab 1 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab2">
              <Text>Tab 2 Content</Text>
            </Tabs.Content>
            <Tabs.Content value="tab3">
              <Text>Tab 3 Content</Text>
            </Tabs.Content>
          </Tabs>
        </Box>
      </>
    );
  },
};

export const Example: Story = {
  render: () => {
    const [value, setValue] = useState('tab1');
    const dims = useWindowDimensions();

    return (
      <Box height={dims.height} backgroundColor="dangerContrast">
        <Tabs value={value} onValueChange={setValue} defaultValue="tab1">
          <Tabs.List>
            <Tabs.Option value="tab1" title="Tab Title" caption="Caption" />
            <Tabs.Option value="tab2" title="Tab Title" caption="Caption" />
          </Tabs.List>
          <Tabs.Content flex={1} value="tab1" backgroundColor="infoKey">
            <Text>Tab 1 Content</Text>
          </Tabs.Content>
          <Tabs.Content flex={1} value="tab2" backgroundColor="infoKey">
            <Text>Tab 2 Content</Text>
          </Tabs.Content>
        </Tabs>
      </Box>
    );
  },
};

/**
 * Figma `Tab_Container` content slot: 16 px padding + 16 px gap between
 * children, full width and content-driven height.
 */
export const ContentSpacing: Story = {
  name: 'Content Spacing',
  render: () => {
    const [value, setValue] = useState('tab1');

    return (
      <>
        <Text p="2xs" variant="subtitle01Bold">
          Content Spacing
        </Text>
        <Text px="m" pb="2xs" variant="body3" color="neutralDark">
          default 16 px padding/gap vs custom overrides
        </Text>
        <Box px="m" py="2xs" gap="m" backgroundColor="neutralLightest">
          <Tabs value={value} onValueChange={setValue}>
            <Tabs.List>
              <Tabs.Option value="tab1" title="Default" />
              <Tabs.Option value="tab2" title="Custom" />
            </Tabs.List>
            <Tabs.Content value="tab1">
              <Box backgroundColor="infoContrast" padding="s">
                <Text>First item</Text>
              </Box>
              <Box backgroundColor="infoContrast" padding="s">
                <Text>Second item</Text>
              </Box>
            </Tabs.Content>
            <Tabs.Content value="tab2" padding="s" gap="xs">
              <Box backgroundColor="featuredContrast" padding="s">
                <Text>Overridden spacing</Text>
              </Box>
            </Tabs.Content>
          </Tabs>
        </Box>
      </>
    );
  },
};
