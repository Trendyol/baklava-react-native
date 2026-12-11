import type { ReactNode } from 'react';
import type { AccessibilityProps } from 'react-native';
import type { BoxProps } from '../Box/Box';

export type ListItemCollapseButtonVariant = 'filled' | 'ghost';

export type ListItemCollapseButtonVisibility = 'always' | 'expanded';

export type ListItemVariant = 'default' | 'divider' | 'box' | 'border';

export type ListItemType = 'product' | 'basic';

export type ListItemMessageType = 'info' | 'success' | 'warning' | 'danger';

export type ListItemImageSize = 'small' | 'medium' | 'large';

export type ListItemProps = {
  /** Leading slot (Checkbox, Radio, index, etc.) */
  leading?: ReactNode;
  /** Free content area (under title / main body) */
  children?: ReactNode;
  /** Trailing slot; overrides `showActionButton` when provided */
  trailing?: ReactNode;
  /**
   * Optional full-width slot above the main row (Figma `Show Top Content`).
   * Pass badges or any other React node; rendered with an 8 px gap.
   */
  topContent?: ReactNode;
  /** Always-visible footer free content */
  footer?: ReactNode;
  /** Content shown only when collapse is expanded */
  collapseContent?: ReactNode;

  /** Remote image URL from list data — not a component slot */
  image?: string;
  /** Optional count badge overlay on the image (Figma Count) */
  imageBadge?: number | string;
  /**
   * Image dimensions from Figma `List_Item/Image`.
   *
   * - `small`: 32×48, 20 px count badge
   * - `medium`: 48×72, 20 px count badge (default)
   * - `large`: 80×120, 30 px count badge
   */
  imageSize?: ListItemImageSize;
  /** Image press (e.g. open preview); Modal is consumer-owned */
  onImagePress?: () => void;

  /**
   * Surface layout from Figma `List_Item` → `Type`.
   *
   * - `product`: image + content + trailing (vertical sections: top content,
   *   badges, content, footer)
   * - `basic`: heading / description columns with an optional opposite column
   *   (Figma `Oppsite Content`)
   *
   * @default 'product'
   */
  type?: ListItemType;
  /**
   * Opposite column content for `type="basic"` (Figma `Right Colums`).
   * Rendered at the end of the row, right aligned.
   */
  oppositeContent?: ReactNode;
  /**
   * Full-width inline message (Figma `_List_Item/Message_`).
   * Rendered above the row with the type-specific background and icon.
   */
  message?: string;
  /** Visual style of the inline message. @default 'info' */
  messageType?: ListItemMessageType;
  /** Hide the leading icon of the inline message. @default false */
  hideMessageIcon?: boolean;

  /**
   * Surface variant from Figma `List_Item` / `Basic_List_Item`.
   *
   * - `default`: plain row
   * - `divider`: 1 px bottom divider
   * - `box`: 8 px corner radius
   * - `border`: 1 px border with 8 px corner radius
   */
  variant?: ListItemVariant;
  /** Selected row background highlight */
  selected?: boolean;
  /**
   * Adds the selected row outline from the Figma `List Item` examples:
   * `primaryContrast` background with a 1 px `primaryKey` border and a 6 px
   * (theme `m`) corner radius. Only applies when `selected` is true.
   *
   * Off by default so existing usages keep the plain highlighted row.
   */
  bordered?: boolean;
  /**
   * Draws a 1 px divider between rows (Figma examples use `neutralLightest`).
   * Off by default.
   */
  divider?: boolean;
  /** Body / content press */
  onPress?: () => void;
  disabled?: boolean;
  testID?: string;

  /* Row surface overrides. These cover the border/fill/spacing overrides that
   * generated Code Connect snippets do not carry. */
  /** Row fill while not selected. Defaults to `neutralFull`. */
  backgroundColor?: BoxProps['backgroundColor'];
  /** Row fill while selected. Defaults to `primaryContrast`. */
  selectedBackgroundColor?: BoxProps['backgroundColor'];
  /** Row fill while pressed. Defaults to `neutralLightest`. */
  pressedBackgroundColor?: BoxProps['backgroundColor'];
  /** Row inner padding. Defaults to `m` (16 px). */
  padding?: BoxProps['padding'];
  /** Gap between vertical sections and horizontal zones. Defaults to `m`. */
  gap?: BoxProps['gap'];
  /** Border width. Applied independently from `selected`. */
  borderWidth?: BoxProps['borderWidth'];
  /** Border color. Applied independently from `selected`. */
  borderColor?: BoxProps['borderColor'];
  /** Corner radius. */
  borderRadius?: BoxProps['borderRadius'];
  /**
   * Divider color. Defaults to `borderColor` for `variant="divider"` and
   * `neutralLightest` for the legacy `divider` boolean.
   */
  dividerColor?: BoxProps['backgroundColor'];
  /** Accessibility label for the row. Defaults to `testID`. */
  accessibilityLabel?: AccessibilityProps['accessibilityLabel'];
  /** Accessibility hint for the row. */
  accessibilityHint?: AccessibilityProps['accessibilityHint'];
  /** Merged over the built-in `{ selected, disabled }` state. */
  accessibilityState?: AccessibilityProps['accessibilityState'];

  collapsible?: boolean;
  defaultExpanded?: boolean;
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Label when collapsed — default: "Show More" */
  expandLabel?: string;
  /** Label when expanded — default: "Collapse" */
  collapseLabel?: string;
  /**
   * Collapse toggle style.
   * - `filled`: light gray background (Figma expanded / default)
   * - `ghost`: no background (e.g. "6 Varyantı Göster")
   */
  collapseButtonVariant?: ListItemCollapseButtonVariant;
  /**
   * When to show the collapse toggle.
   * - `always`: collapsed + expanded (default)
   * - `expanded`: only when open (e.g. variant rows with trailing chevron)
   */
  collapseButtonVisibility?: ListItemCollapseButtonVisibility;

  /** Optional title rendered above children */
  title?: string;
  /**
   * Optional badge row shown under the title (Figma `Badges` layer).
   * Pass `Badge` nodes; the row is left-aligned with an 8 px gap.
   */
  badges?: ReactNode;
  /**
   * Optional leading index badge (Figma `Product_Sorted`, e.g. `1.`).
   * Rendered instead of `Checkbox` when no `leading` is provided.
   */
  index?: number | string;
  /**
   * Vertical alignment of the row content.
   *
   * - `flex-start`: leading slot sticks to the top (default, backwards compatible).
   * - `center`: leading slot is centered vertically — used when the leading is a
   *   Checkbox / RadioButton and the content can grow to several lines
   *   (Figma `List Item` root uses `alignItems: center`).
   *
   * @default 'flex-start'
   */
  contentAlign?: 'flex-start' | 'center';
  /**
   * Vertical alignment of the leading slot itself.
   * Defaults to `contentAlign` so a checkbox / radio follows the row alignment.
   */
  leadingAlign?: 'flex-start' | 'center';
  /** Renders default trailing chevron; always tappable (detail navigation) */
  showActionButton?: boolean;
  /** Trailing / action button press (detail). Falls back to `onPress` if omitted */
  onActionPress?: () => void;
};
