import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Box from '../Box/Box';
import Text from '../Text/Text';
import Image from '../Image/Image';
import Icon from '../Icon/Icon';
import type { TextVariants } from '../Text/Text';
import type { IconNameType } from '../Icon/types';
import type { BoxProps } from '../Box/Box';
import {
  ListItemImageSize,
  ListItemMessageType,
  ListItemProps,
  ListItemVariant,
} from './types';

const IMAGE_SIZES: Record<
  ListItemImageSize,
  {
    width: number;
    height: number;
    badgeSize: number;
    badgeLeft: number;
    badgeTop: number;
  }
> = {
  small: {
    width: 32,
    height: 48,
    badgeSize: 20,
    badgeLeft: 15,
    badgeTop: -3,
  },
  medium: {
    width: 48,
    height: 72,
    badgeSize: 20,
    badgeLeft: 31,
    badgeTop: -3,
  },
  large: {
    width: 80,
    height: 120,
    badgeSize: 30,
    badgeLeft: 55,
    badgeTop: -5,
  },
};

const IMAGE_RADIUS = 4;

const DEFAULT_EXPAND_LABEL = 'Show More';
const DEFAULT_COLLAPSE_LABEL = 'Collapse';

const MESSAGE_STYLES: Record<
  ListItemMessageType,
  {
    backgroundColor: BoxProps['backgroundColor'];
    color: BoxProps['backgroundColor'];
    icon: IconNameType;
  }
> = {
  info: {
    backgroundColor: 'infoContrast',
    color: 'infoKey',
    icon: 'info',
  },
  success: {
    backgroundColor: 'successContrast',
    color: 'successKey',
    icon: 'check-fill',
  },
  warning: {
    backgroundColor: 'warningContrast',
    color: 'warningKey',
    icon: 'warning',
  },
  danger: {
    backgroundColor: 'dangerContrast',
    color: 'dangerKey',
    icon: 'alert',
  },
};

const ListItem = ({
  leading,
  children,
  trailing,
  topContent,
  footer,
  collapseContent,
  image,
  imageBadge,
  imageSize = 'medium',
  onImagePress,
  variant = 'default',
  selected = false,
  type = 'product',
  oppositeContent,
  message,
  messageType = 'info',
  hideMessageIcon = false,
  bordered = false,
  divider = false,
  onPress,
  disabled = false,
  testID = 'list-item',
  backgroundColor = 'neutralFull',
  selectedBackgroundColor = 'primaryContrast',
  pressedBackgroundColor = 'neutralLightest',
  padding = 'm',
  gap = 'm',
  borderWidth,
  borderColor,
  borderRadius,
  dividerColor,
  accessibilityLabel,
  accessibilityHint,
  accessibilityState,
  collapsible = false,
  defaultExpanded = false,
  expanded: controlledExpanded,
  onExpandedChange,
  expandLabel = DEFAULT_EXPAND_LABEL,
  collapseLabel = DEFAULT_COLLAPSE_LABEL,
  collapseButtonVariant = 'filled',
  collapseButtonVisibility = 'always',
  contentAlign = 'flex-start',
  leadingAlign = contentAlign,
  title,
  badges,
  index,
  showActionButton = false,
  onActionPress,
}: ListItemProps) => {
  const [internalExpanded, setInternalExpanded] =
    React.useState(defaultExpanded);
  const [isPressed, setIsPressed] = React.useState(false);

  const isControlled = controlledExpanded !== undefined;
  const isExpanded = isControlled ? controlledExpanded : internalExpanded;

  React.useEffect(() => {
    if (isControlled) {
      setInternalExpanded(controlledExpanded);
    }
  }, [controlledExpanded, isControlled]);

  const handleExpandedChange = React.useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setInternalExpanded(next);
      }
      onExpandedChange?.(next);
    },
    [isControlled, onExpandedChange],
  );

  const handleCollapseToggle = React.useCallback(() => {
    if (disabled) {
      return;
    }
    handleExpandedChange(!isExpanded);
  }, [disabled, handleExpandedChange, isExpanded]);

  const handleBodyPress = React.useCallback(() => {
    if (disabled || !onPress) {
      return;
    }
    onPress();
  }, [disabled, onPress]);

  const handleActionPress = React.useCallback(() => {
    if (disabled) {
      return;
    }
    if (onActionPress) {
      onActionPress();
      return;
    }
    onPress?.();
  }, [disabled, onActionPress, onPress]);

  const handleImagePress = React.useCallback(() => {
    if (disabled || !onImagePress) {
      return;
    }
    onImagePress();
  }, [disabled, onImagePress]);

  const handlePressIn = React.useCallback(() => {
    if (!disabled) {
      setIsPressed(true);
    }
  }, [disabled]);

  const handlePressOut = React.useCallback(() => {
    setIsPressed(false);
  }, []);

  const trailingNode = React.useMemo(() => {
    if (trailing != null) {
      return trailing;
    }
    if (!showActionButton) {
      return null;
    }
    return (
      <Icon
        name="arrow-right"
        size="s"
        color="neutralDark"
        testID={`${testID}-action-icon`}
      />
    );
  }, [trailing, showActionButton, testID]);

  const showTrailing = trailing != null || showActionButton;
  const isDefaultAction = trailing == null && showActionButton;
  const hasBodyPress = Boolean(onPress);
  /** Default chevron is always an action target; custom trailing only if handlers exist */
  const hasActionPress =
    showActionButton || (trailing != null && Boolean(onActionPress || onPress));
  const hasImagePress = Boolean(image) && Boolean(onImagePress);

  const showCollapseButton =
    collapsible && (collapseButtonVisibility === 'always' || isExpanded);

  const badgeRow =
    badges != null ? (
      <Box
        flexDirection="row"
        flexWrap="wrap"
        alignItems="center"
        gap="2xs"
        testID={`${testID}-badges`}
        accessibilityLabel={`${testID}-badges`}>
        {badges}
      </Box>
    ) : null;

  const indexNode =
    leading == null && index != null ? (
      <Box
        backgroundColor="neutralLightest"
        borderRadius="xs"
        paddingHorizontal="3xs"
        paddingVertical="4xs"
        justifyContent="center"
        alignItems="center"
        alignSelf={leadingAlign}
        testID={`${testID}-index`}
        accessibilityLabel={`${testID}-index`}>
        <Text variant="caption" color="neutralDarker">
          {typeof index === 'number' ? `${index}.` : index}
        </Text>
      </Box>
    ) : null;

  const imageConfig = IMAGE_SIZES[imageSize];
  const imageBadgeVariant: TextVariants =
    imageSize === 'large' ? 'subtitle3Medium' : 'caption';

  const imageNode = image ? (
    <Box
      testID={`${testID}-image-wrap`}
      style={[
        styles.imageWrap,
        { width: imageConfig.width, height: imageConfig.height },
      ]}>
      <Image
        source={{ uri: image }}
        width={imageConfig.width}
        height={imageConfig.height}
        borderRadius={IMAGE_RADIUS}
        testID={`${testID}-image`}
        accessibilityLabel={`${testID}-image`}
      />
      {imageBadge != null && imageBadge !== '' ? (
        <Box
          testID={`${testID}-image-badge`}
          backgroundColor="infoKey"
          alignItems="center"
          justifyContent="center"
          style={[
            styles.imageBadge,
            {
              top: imageConfig.badgeTop,
              left: imageConfig.badgeLeft,
              width: imageConfig.badgeSize,
              height: imageConfig.badgeSize,
              borderRadius: imageConfig.badgeSize / 2,
              minWidth: imageConfig.badgeSize,
            },
          ]}>
          <Text
            variant={imageBadgeVariant}
            color="neutralFull"
            testID={`${testID}-image-badge-text`}>
            {String(imageBadge)}
          </Text>
        </Box>
      ) : null}
    </Box>
  ) : null;

  const contentColumn = (
    <Box
      flex={1}
      shrink
      gap="2xs"
      testID={`${testID}-content`}
      accessibilityLabel={`${testID}-content`}>
      {title ? (
        <Text
          variant="subtitle3Medium"
          color="neutralDarker"
          testID={`${testID}-title`}>
          {title}
        </Text>
      ) : null}
      {badgeRow}
      {children}
    </Box>
  );

  const oppositeColumn =
    oppositeContent != null ? (
      <Box
        gap="2xs"
        alignItems="flex-end"
        testID={`${testID}-opposite`}
        accessibilityLabel={`${testID}-opposite`}>
        {oppositeContent}
      </Box>
    ) : null;

  const messageNode =
    message != null && message !== '' ? (
      <Box
        flexDirection="row"
        alignItems="center"
        gap="2xs"
        backgroundColor={MESSAGE_STYLES[messageType].backgroundColor}
        borderRadius="xs"
        paddingHorizontal="m"
        paddingVertical="3xs"
        testID={`${testID}-message`}
        accessibilityLabel={`${testID}-message`}>
        {hideMessageIcon ? null : (
          <Icon
            name={MESSAGE_STYLES[messageType].icon}
            size="s"
            color={MESSAGE_STYLES[messageType].color}
            testID={`${testID}-message-icon`}
          />
        )}
        <Text
          variant="body3"
          color="neutralDarker"
          testID={`${testID}-message-text`}>
          {message}
        </Text>
      </Box>
    ) : null;

  const showDivider = divider || (variant as ListItemVariant) === 'divider';
  const isBorderVariant = variant === 'border';
  const isLegacyBordered = bordered && selected;

  const hasBorder = isBorderVariant || isLegacyBordered || borderColor != null;
  const resolvedBorderWidth = borderWidth ?? (hasBorder ? 1 : undefined);
  const resolvedBorderColor =
    borderColor ??
    (isBorderVariant || borderWidth != null
      ? 'borderColor'
      : isLegacyBordered
      ? 'primaryKey'
      : undefined);
  const resolvedBorderRadius =
    borderRadius ??
    (variant === 'box' || isBorderVariant
      ? 'l'
      : isLegacyBordered
      ? 'm'
      : undefined);
  const resolvedBackground = isPressed
    ? pressedBackgroundColor
    : selected
    ? selectedBackgroundColor
    : backgroundColor;

  const trailingContent = isDefaultAction ? (
    <Box
      width={32}
      height={32}
      alignItems="center"
      justifyContent="center"
      borderRadius="m">
      {trailingNode}
    </Box>
  ) : (
    trailingNode
  );

  return (
    <Box
      testID={testID}
      accessibilityLabel={accessibilityLabel ?? testID}
      accessibilityHint={accessibilityHint}
      backgroundColor={resolvedBackground}
      borderWidth={resolvedBorderWidth}
      borderColor={resolvedBorderColor}
      borderRadius={resolvedBorderRadius}
      opacity={disabled ? 0.5 : 1}
      padding={padding}
      gap={gap}
      accessibilityState={{ selected, disabled, ...accessibilityState }}>
      {messageNode}

      {topContent != null ? (
        <Box
          flexDirection="row"
          flexWrap="wrap"
          alignItems="center"
          gap="2xs"
          testID={`${testID}-top-content`}>
          {topContent}
        </Box>
      ) : null}

      <Box
        flexDirection="row"
        alignItems={type === 'basic' ? 'center' : contentAlign}
        gap={gap}
        testID={`${testID}-row`}>
        {leading != null ? (
          <Box
            testID={`${testID}-leading`}
            accessibilityLabel={`${testID}-leading`}
            alignSelf={leadingAlign}>
            {leading}
          </Box>
        ) : null}

        {indexNode}

        {imageNode ? (
          hasImagePress ? (
            <Pressable
              onPress={handleImagePress}
              disabled={disabled}
              testID={`${testID}-image-pressable`}
              accessibilityRole="imagebutton"
              accessibilityLabel={`${testID}-image-pressable`}>
              {imageNode}
            </Pressable>
          ) : (
            imageNode
          )
        ) : null}

        {hasBodyPress ? (
          <Pressable
            onPress={handleBodyPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            disabled={disabled}
            style={styles.flex}
            testID={`${testID}-body-pressable`}
            accessibilityRole="button"
            accessibilityLabel={`${testID}-body-pressable`}>
            {contentColumn}
          </Pressable>
        ) : (
          contentColumn
        )}

        {oppositeColumn}

        {showTrailing ? (
          hasActionPress ? (
            <Pressable
              onPress={handleActionPress}
              disabled={disabled}
              hitSlop={8}
              testID={`${testID}-action-pressable`}
              accessibilityRole="button"
              accessibilityLabel={`${testID}-action-pressable`}>
              {trailingContent}
            </Pressable>
          ) : (
            <Box testID={`${testID}-trailing`}>{trailingContent}</Box>
          )
        ) : null}
      </Box>

      {footer ? (
        <Box
          testID={`${testID}-footer`}
          accessibilityLabel={`${testID}-footer`}>
          {footer}
        </Box>
      ) : null}

      {collapsible && isExpanded && collapseContent ? (
        <Box
          testID={`${testID}-collapse-content`}
          accessibilityLabel={`${testID}-collapse-content`}>
          {collapseContent}
        </Box>
      ) : null}

      {showCollapseButton ? (
        <Pressable
          onPress={handleCollapseToggle}
          disabled={disabled}
          testID={`${testID}-collapse-toggle`}
          accessibilityRole="button"
          accessibilityState={{ expanded: isExpanded }}
          accessibilityLabel={`${testID}-collapse-toggle`}>
          <Box
            backgroundColor={
              collapseButtonVariant === 'filled'
                ? 'neutralLightest'
                : 'transparent'
            }
            borderRadius="xs"
            height={32}
            flexDirection="row"
            alignItems="center"
            justifyContent="center"
            gap="2xs"
            paddingHorizontal="m"
            testID={`${testID}-collapse-button`}>
            <Text
              variant="subtitle3Medium"
              color="primaryKey"
              testID={`${testID}-collapse-label`}>
              {isExpanded ? collapseLabel : expandLabel}
            </Text>
            <Icon
              name={isExpanded ? 'arrow-up' : 'arrow-down'}
              size="s"
              color="primaryKey"
              testID={`${testID}-collapse-icon`}
            />
          </Box>
        </Pressable>
      ) : null}

      {showDivider ? (
        <Box
          accessible={false}
          position="absolute"
          bottom={0}
          left={0}
          right={0}
          height={1}
          backgroundColor={
            dividerColor ??
            (variant === 'divider' ? 'borderColor' : 'neutralLightest')
          }
          testID={`${testID}-divider`}
        />
      ) : null}
    </Box>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    minWidth: 0,
  },
  imageWrap: {
    position: 'relative',
  },
  imageBadge: {
    position: 'absolute',
  },
});

export type { ListItemProps };
export default ListItem;
