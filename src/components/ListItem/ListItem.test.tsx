import React from 'react';
import { StyleSheet } from 'react-native';
import theme from '../../theme';
import { fireEvent, render } from '../../test-utils';
import Text from '../Text/Text';
import Badge from '../Badge/Badge';
import Checkbox from '../Checkbox/Checkbox';
import RadioButton from '../RadioButton/RadioButton';
import ListItem from './ListItem';

const SAMPLE_IMAGE =
  'https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/44/e5/9c/44e59caf-c7f4-90c0-fac6-2b22d3a66a5a/AppIcon-1x_U007emarketing-0-10-0-sRGB-85-220.png/1200x600wa.png';

describe('ListItem', () => {
  test('should render basic ListItem correctly', () => {
    const { toJSON, getByTestId } = render(
      <ListItem title="Product Title">
        <Text>Detail</Text>
      </ListItem>,
    );

    expect(toJSON()).toMatchSnapshot();
    expect(getByTestId('list-item-title').props.children).toBe('Product Title');
    expect(getByTestId('list-item-content')).toBeTruthy();
  });

  test('should render children without title', () => {
    const { getByText, queryByTestId } = render(
      <ListItem>
        <Text>Custom content</Text>
      </ListItem>,
    );

    expect(getByText('Custom content')).toBeTruthy();
    expect(queryByTestId('list-item-title')).toBeNull();
  });

  test('should render leading slot', () => {
    const { getByTestId } = render(
      <ListItem
        title="Title"
        leading={<Checkbox checked={false} testID="row-checkbox" />}
      />,
    );

    expect(getByTestId('list-item-leading')).toBeTruthy();
    expect(getByTestId('row-checkbox')).toBeTruthy();
  });

  test('should keep the row aligned to the top by default', () => {
    const { getByTestId } = render(
      <ListItem
        title="Title"
        leading={<Checkbox checked={false} testID="row-checkbox" />}
      />,
    );

    expect(
      StyleSheet.flatten(getByTestId('list-item-row').props.style).alignItems,
    ).toBe('flex-start');
    expect(
      StyleSheet.flatten(getByTestId('list-item-leading').props.style)
        .alignSelf,
    ).toBe('flex-start');
  });

  test('should center the leading slot when contentAlign is center', () => {
    const { getByTestId } = render(
      <ListItem
        title="Title"
        contentAlign="center"
        leading={<Checkbox checked={false} testID="row-checkbox" />}
      />,
    );

    expect(
      StyleSheet.flatten(getByTestId('list-item-row').props.style).alignItems,
    ).toBe('center');
    expect(
      StyleSheet.flatten(getByTestId('list-item-leading').props.style)
        .alignSelf,
    ).toBe('center');
  });

  test('should let leadingAlign override contentAlign for the leading slot', () => {
    const { getByTestId } = render(
      <ListItem
        title="Title"
        contentAlign="center"
        leadingAlign="flex-start"
        leading={<Checkbox checked={false} testID="row-checkbox" />}
      />,
    );

    expect(
      StyleSheet.flatten(getByTestId('list-item-row').props.style).alignItems,
    ).toBe('center');
    expect(
      StyleSheet.flatten(getByTestId('list-item-leading').props.style)
        .alignSelf,
    ).toBe('flex-start');
  });

  test('should not draw a border for a selected row by default', () => {
    const { getByTestId } = render(<ListItem selected title="Title" />);

    const style = StyleSheet.flatten(getByTestId('list-item').props.style);

    expect(style.backgroundColor).toBe(theme.colors.primaryContrast);
    expect(style.borderWidth).toBeUndefined();
    expect(style.borderColor).toBeUndefined();
    expect(style.borderRadius).toBeUndefined();
  });

  test('should draw the selected outline when bordered is set', () => {
    const { getByTestId } = render(
      <ListItem selected bordered title="Title" />,
    );

    const style = StyleSheet.flatten(getByTestId('list-item').props.style);

    expect(style.backgroundColor).toBe(theme.colors.primaryContrast);
    expect(style.borderWidth).toBe(1);
    expect(style.borderColor).toBe(theme.colors.primaryKey);
    expect(style.borderRadius).toBe(theme.borderRadii.m);
  });

  test('should not draw a border when bordered is set but the row is not selected', () => {
    const { getByTestId } = render(<ListItem bordered title="Title" />);

    const style = StyleSheet.flatten(getByTestId('list-item').props.style);

    expect(style.borderWidth).toBeUndefined();
    expect(style.borderRadius).toBeUndefined();
  });

  test('should preserve legacy bordered styling with a variant', () => {
    const { getByTestId } = render(
      <ListItem selected bordered variant="box" title="Title" />,
    );
    const style = StyleSheet.flatten(getByTestId('list-item').props.style);

    expect(style.borderWidth).toBe(1);
    expect(style.borderColor).toBe(theme.colors.primaryKey);
    expect(style.borderRadius).toBe(theme.borderRadii.l);
  });

  test('should render the badges row under the title', () => {
    const { getByTestId } = render(
      <ListItem
        title="Product Title"
        badges={
          <>
            <Badge text="Buybox: 2" size="small" />
            <Badge text="Waiting" size="small" />
          </>
        }
      />,
    );

    expect(getByTestId('list-item-badges')).toBeTruthy();
    expect(
      StyleSheet.flatten(getByTestId('list-item-badges').props.style)
        .flexDirection,
    ).toBe('row');
  });

  test('should not render a badges row when badges is omitted', () => {
    const { queryByTestId } = render(<ListItem title="Title" />);

    expect(queryByTestId('list-item-badges')).toBeNull();
  });

  test('should render the index badge when index is provided', () => {
    const { getByTestId } = render(<ListItem index={3} title="Title" />);

    expect(getByTestId('list-item-index')).toBeTruthy();
    expect(getByTestId('list-item-index').props.children).toBeTruthy();
  });

  test('should not render the index badge when leading is provided', () => {
    const { queryByTestId } = render(
      <ListItem
        index={3}
        title="Title"
        leading={<Checkbox checked={false} />}
      />,
    );

    expect(queryByTestId('list-item-index')).toBeNull();
  });

  test('should render a divider when divider is set', () => {
    const { getByTestId } = render(<ListItem divider title="Title" />);
    const style = StyleSheet.flatten(
      getByTestId('list-item-divider').props.style,
    );

    expect(style.height).toBe(1);
    expect(style.backgroundColor).toBe(theme.colors.neutralLightest);
  });

  test('should use the Figma divider color for the divider variant', () => {
    const { getByTestId } = render(
      <ListItem variant="divider" title="Title" />,
    );
    const style = StyleSheet.flatten(
      getByTestId('list-item-divider').props.style,
    );

    expect(style.backgroundColor).toBe(theme.colors.borderColor);
  });

  test('should not render a divider by default', () => {
    const { queryByTestId } = render(<ListItem title="Title" />);

    expect(queryByTestId('list-item-divider')).toBeNull();
  });

  test('should apply the border variant independently from selection', () => {
    const { getByTestId } = render(<ListItem variant="border" title="Title" />);
    const style = StyleSheet.flatten(getByTestId('list-item').props.style);

    expect(style.borderWidth).toBe(1);
    expect(style.borderColor).toBe(theme.colors.borderColor);
    expect(style.borderRadius).toBe(theme.borderRadii.l);
  });

  test('should apply the box variant radius without a border', () => {
    const { getByTestId } = render(<ListItem variant="box" title="Title" />);
    const style = StyleSheet.flatten(getByTestId('list-item').props.style);

    expect(style.borderWidth).toBeUndefined();
    expect(style.borderRadius).toBe(theme.borderRadii.l);
  });

  test('should apply pressed background while the body is pressed', () => {
    const { getByTestId } = render(
      <ListItem title="Title" onPress={jest.fn()} />,
    );
    const body = getByTestId('list-item-body-pressable');

    fireEvent(body, 'pressIn');

    expect(
      StyleSheet.flatten(getByTestId('list-item').props.style).backgroundColor,
    ).toBe(theme.colors.neutralLightest);

    fireEvent(body, 'pressOut');

    expect(
      StyleSheet.flatten(getByTestId('list-item').props.style).backgroundColor,
    ).toBe(theme.colors.neutralFull);
  });

  test('should apply custom surface and spacing overrides', () => {
    const { getByTestId } = render(
      <ListItem
        title="Title"
        selected
        selectedBackgroundColor="featuredContrast"
        borderWidth={1}
        borderColor="featuredKey"
        borderRadius="l"
        padding="s"
        gap="2xs"
      />,
    );
    const style = StyleSheet.flatten(getByTestId('list-item').props.style);
    const rowStyle = StyleSheet.flatten(
      getByTestId('list-item-row').props.style,
    );

    expect(style).toEqual(
      expect.objectContaining({
        backgroundColor: theme.colors.featuredContrast,
        borderWidth: 1,
        borderColor: theme.colors.featuredKey,
        borderRadius: theme.borderRadii.l,
        padding: theme.spacing.s,
        gap: theme.spacing['2xs'],
      }),
    );
    expect(rowStyle.gap).toBe(theme.spacing['2xs']);
  });

  test('should apply selected border and radius overrides for featured cards', () => {
    const { getByTestId } = render(
      <ListItem
        selected
        variant="border"
        selectedBackgroundColor="featuredContrast"
        borderColor="featuredKey"
        title="Title"
      />,
    );
    const style = StyleSheet.flatten(getByTestId('list-item').props.style);

    expect(style.backgroundColor).toBe(theme.colors.featuredContrast);
    expect(style.borderWidth).toBe(1);
    expect(style.borderColor).toBe(theme.colors.featuredKey);
    expect(style.borderRadius).toBe(theme.borderRadii.l);
  });

  test('should keep the border visible when not selected for card patterns', () => {
    const { getByTestId } = render(<ListItem variant="border" title="Title" />);
    const style = StyleSheet.flatten(getByTestId('list-item').props.style);

    expect(style.borderWidth).toBe(1);
    expect(style.borderColor).toBe(theme.colors.borderColor);
  });

  test('should center leading radio controls with multi-line content', () => {
    const { getByTestId } = render(
      <ListItem
        contentAlign="center"
        leading={<RadioButton selected={false} onPress={jest.fn()} />}
        title="Title"
      />,
    );

    expect(
      StyleSheet.flatten(getByTestId('list-item-row').props.style).alignItems,
    ).toBe('center');
    expect(
      StyleSheet.flatten(getByTestId('list-item-leading').props.style)
        .alignSelf,
    ).toBe('center');
  });

  test('should render topContent and wrap the badges row', () => {
    const { getByTestId } = render(
      <ListItem
        title="Title"
        topContent={<Badge text="Önerilen" variant="ai" />}
        badges={
          <>
            <Badge text="Buybox: 1" />
            <Badge text="Mikro İhracat" />
          </>
        }
      />,
    );

    expect(getByTestId('list-item-top-content')).toBeTruthy();
    expect(
      StyleSheet.flatten(getByTestId('list-item-badges').props.style).flexWrap,
    ).toBe('wrap');
  });

  test('should render custom trailing without forcing it into the action box', () => {
    const { getByTestId } = render(
      <ListItem title="Title" trailing={<Badge text="Custom" />} />,
    );
    const trailingStyle = StyleSheet.flatten(
      getByTestId('list-item-trailing').props.style,
    );

    expect(trailingStyle.width).toBeUndefined();
    expect(trailingStyle.height).toBeUndefined();
  });

  test('should let accessibility props override generated labels and state', () => {
    const { getByTestId } = render(
      <ListItem
        title="Title"
        accessibilityLabel="Sipariş satırı"
        accessibilityHint="Detayı açar"
        accessibilityState={{ checked: true }}
      />,
    );
    const item = getByTestId('list-item');

    expect(item.props.accessibilityLabel).toBe('Sipariş satırı');
    expect(item.props.accessibilityHint).toBe('Detayı açar');
    expect(item.props.accessibilityState).toEqual({
      selected: false,
      disabled: false,
      checked: true,
    });
  });

  test('should not render image zone when image is not provided', () => {
    const { queryByTestId } = render(<ListItem title="Title" />);

    expect(queryByTestId('list-item-image')).toBeNull();
    expect(queryByTestId('list-item-image-wrap')).toBeNull();
  });

  test('should render image from url string', () => {
    const { getByTestId } = render(
      <ListItem title="Title" image={SAMPLE_IMAGE} />,
    );

    expect(getByTestId('list-item-image')).toBeTruthy();
    expect(getByTestId('list-item-image').props.source).toEqual({
      uri: SAMPLE_IMAGE,
    });
  });

  test('should render imageBadge when provided', () => {
    const { getByTestId } = render(
      <ListItem title="Title" image={SAMPLE_IMAGE} imageBadge={2} />,
    );

    expect(getByTestId('list-item-image-badge')).toBeTruthy();
    expect(getByTestId('list-item-image-badge-text').props.children).toBe('2');
  });

  test('should place the imageBadge at the Figma position for medium images', () => {
    const { getByTestId } = render(
      <ListItem title="Title" image={SAMPLE_IMAGE} imageBadge={2} />,
    );

    expect(
      StyleSheet.flatten(getByTestId('list-item-image-badge').props.style),
    ).toEqual(
      expect.objectContaining({
        left: 31,
        top: -3,
        width: 20,
        height: 20,
      }),
    );
  });

  test('should render small and large image sizes with their Figma badges', () => {
    const { getByTestId, rerender } = render(
      <ListItem
        title="Title"
        image={SAMPLE_IMAGE}
        imageBadge={2}
        imageSize="small"
      />,
    );

    expect(
      StyleSheet.flatten(getByTestId('list-item-image-box').props.style),
    ).toEqual(expect.objectContaining({ width: 32, height: 48 }));
    expect(
      StyleSheet.flatten(getByTestId('list-item-image-badge').props.style),
    ).toEqual(
      expect.objectContaining({
        left: 15,
        top: -3,
        width: 20,
        height: 20,
      }),
    );

    rerender(
      <ListItem
        title="Title"
        image={SAMPLE_IMAGE}
        imageBadge={2}
        imageSize="large"
      />,
    );

    expect(
      StyleSheet.flatten(getByTestId('list-item-image-box').props.style),
    ).toEqual(expect.objectContaining({ width: 80, height: 120 }));
    expect(
      StyleSheet.flatten(getByTestId('list-item-image-badge').props.style),
    ).toEqual(
      expect.objectContaining({
        left: 55,
        top: -5,
        width: 30,
        height: 30,
      }),
    );
  });

  test('should not render imageBadge when omitted', () => {
    const { queryByTestId } = render(
      <ListItem title="Title" image={SAMPLE_IMAGE} />,
    );

    expect(queryByTestId('list-item-image-badge')).toBeNull();
  });

  test('should call onImagePress when image is pressed', () => {
    const onImagePress = jest.fn();
    const { getByTestId } = render(
      <ListItem
        title="Title"
        image={SAMPLE_IMAGE}
        onImagePress={onImagePress}
      />,
    );

    fireEvent.press(getByTestId('list-item-image-pressable'));
    expect(onImagePress).toHaveBeenCalledTimes(1);
  });

  test('should apply selected background color', () => {
    const { getByTestId } = render(<ListItem title="Title" selected />);

    expect(getByTestId('list-item').props.style[0].backgroundColor).toBe(
      theme.colors.primaryContrast,
    );
  });

  test('should call onPress when body is pressed', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <ListItem title="Title" onPress={onPress} />,
    );

    fireEvent.press(getByTestId('list-item-body-pressable'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  test('should render action button and call onActionPress', () => {
    const onActionPress = jest.fn();
    const { getByTestId } = render(
      <ListItem title="Title" showActionButton onActionPress={onActionPress} />,
    );

    expect(getByTestId('list-item-action-icon').props.title).toBe(
      'arrow-right',
    );
    fireEvent.press(getByTestId('list-item-action-pressable'));
    expect(onActionPress).toHaveBeenCalledTimes(1);
  });

  test('should fall back action press to onPress when onActionPress is missing', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <ListItem title="Title" showActionButton onPress={onPress} />,
    );

    fireEvent.press(getByTestId('list-item-action-pressable'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  test('should render custom trailing instead of default action icon', () => {
    const { getByText, queryByTestId } = render(
      <ListItem title="Title" trailing={<Text>Custom</Text>} />,
    );

    expect(getByText('Custom')).toBeTruthy();
    expect(queryByTestId('list-item-action-icon')).toBeNull();
  });

  test('should render footer always', () => {
    const { getByTestId, getByText } = render(
      <ListItem title="Title" footer={<Text>Footer content</Text>} />,
    );

    expect(getByTestId('list-item-footer')).toBeTruthy();
    expect(getByText('Footer content')).toBeTruthy();
  });

  test('should hide collapse content when collapsed by default', () => {
    const { queryByTestId, getByTestId } = render(
      <ListItem
        title="Title"
        collapsible
        collapseContent={<Text>Hidden</Text>}
      />,
    );

    expect(queryByTestId('list-item-collapse-content')).toBeNull();
    expect(getByTestId('list-item-collapse-label').props.children).toBe(
      'Show More',
    );
    expect(getByTestId('list-item-collapse-icon').props.title).toBe(
      'arrow-down',
    );
  });

  test('should show collapse content when defaultExpanded', () => {
    const { getByTestId } = render(
      <ListItem
        title="Title"
        collapsible
        defaultExpanded
        collapseContent={<Text>Visible</Text>}
      />,
    );

    expect(getByTestId('list-item-collapse-content')).toBeTruthy();
    expect(getByTestId('list-item-collapse-label').props.children).toBe(
      'Collapse',
    );
    expect(getByTestId('list-item-collapse-icon').props.title).toBe('arrow-up');
  });

  test('should toggle expand/collapse in uncontrolled mode', () => {
    const onExpandedChange = jest.fn();
    const { getByTestId, queryByTestId } = render(
      <ListItem
        title="Title"
        collapsible
        onExpandedChange={onExpandedChange}
        collapseContent={<Text>Details</Text>}
      />,
    );

    fireEvent.press(getByTestId('list-item-collapse-toggle'));
    expect(onExpandedChange).toHaveBeenCalledWith(true);
    expect(getByTestId('list-item-collapse-content')).toBeTruthy();

    fireEvent.press(getByTestId('list-item-collapse-toggle'));
    expect(onExpandedChange).toHaveBeenCalledWith(false);
    expect(queryByTestId('list-item-collapse-content')).toBeNull();
  });

  test('should respect controlled expanded and still notify onExpandedChange', () => {
    const onExpandedChange = jest.fn();
    const { getByTestId, queryByTestId } = render(
      <ListItem
        title="Title"
        collapsible
        expanded={false}
        onExpandedChange={onExpandedChange}
        collapseContent={<Text>Details</Text>}
      />,
    );

    fireEvent.press(getByTestId('list-item-collapse-toggle'));
    expect(onExpandedChange).toHaveBeenCalledWith(true);
    expect(queryByTestId('list-item-collapse-content')).toBeNull();
  });

  test('should use custom expand and collapse labels', () => {
    const { getByTestId } = render(
      <ListItem
        title="Title"
        collapsible
        expandLabel="Show Less"
        collapseLabel="Show Less"
        defaultExpanded
        collapseContent={<Text>X</Text>}
      />,
    );

    expect(getByTestId('list-item-collapse-label').props.children).toBe(
      'Show Less',
    );
  });

  test('should apply filled collapse button background by default', () => {
    const { getByTestId } = render(
      <ListItem
        title="Title"
        collapsible
        defaultExpanded
        collapseContent={<Text>X</Text>}
      />,
    );

    expect(
      getByTestId('list-item-collapse-button').props.style[0].backgroundColor,
    ).toBe(theme.colors.neutralLightest);
  });

  test('should apply transparent background for ghost collapse button', () => {
    const { getByTestId } = render(
      <ListItem
        title="Title"
        collapsible
        defaultExpanded
        collapseButtonVariant="ghost"
        collapseContent={<Text>X</Text>}
      />,
    );

    expect(
      getByTestId('list-item-collapse-button').props.style[0].backgroundColor,
    ).toBe(theme.colors.transparent);
  });

  test('should hide collapse button when collapsed and visibility is expanded', () => {
    const { queryByTestId, getByTestId, rerender } = render(
      <ListItem
        title="Title"
        collapsible
        expanded={false}
        collapseButtonVisibility="expanded"
        collapseContent={<Text>X</Text>}
      />,
    );

    expect(queryByTestId('list-item-collapse-toggle')).toBeNull();

    rerender(
      <ListItem
        title="Title"
        collapsible
        expanded
        collapseButtonVisibility="expanded"
        collapseContent={<Text>X</Text>}
      />,
    );

    expect(getByTestId('list-item-collapse-toggle')).toBeTruthy();
  });

  test('should not fire presses when disabled', () => {
    const onPress = jest.fn();
    const onImagePress = jest.fn();
    const onActionPress = jest.fn();
    const onExpandedChange = jest.fn();

    const { getByTestId } = render(
      <ListItem
        title="Title"
        disabled
        image={SAMPLE_IMAGE}
        onImagePress={onImagePress}
        onPress={onPress}
        showActionButton
        onActionPress={onActionPress}
        collapsible
        onExpandedChange={onExpandedChange}
        collapseContent={<Text>X</Text>}
      />,
    );

    fireEvent.press(getByTestId('list-item-body-pressable'));
    fireEvent.press(getByTestId('list-item-image-pressable'));
    fireEvent.press(getByTestId('list-item-action-pressable'));
    fireEvent.press(getByTestId('list-item-collapse-toggle'));

    expect(onPress).not.toHaveBeenCalled();
    expect(onImagePress).not.toHaveBeenCalled();
    expect(onActionPress).not.toHaveBeenCalled();
    expect(onExpandedChange).not.toHaveBeenCalled();
  });

  test('should render action pressable when showActionButton without handlers', () => {
    const { getByTestId } = render(<ListItem title="Title" showActionButton />);

    expect(getByTestId('list-item-action-pressable')).toBeTruthy();
    expect(getByTestId('list-item-action-icon').props.title).toBe(
      'arrow-right',
    );
    fireEvent.press(getByTestId('list-item-action-pressable'));
  });

  test('should support custom testID prefix', () => {
    const { getByTestId } = render(
      <ListItem testID="row" title="Title" showActionButton />,
    );

    expect(getByTestId('row')).toBeTruthy();
    expect(getByTestId('row-title')).toBeTruthy();
    expect(getByTestId('row-action-icon')).toBeTruthy();
  });
});
