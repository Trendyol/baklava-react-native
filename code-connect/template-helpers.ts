import type {
  InstanceHandle,
  LayerHandle,
  SelectorOptions,
  SlotResult,
} from 'figma';

/**
 * Reads the text content of a layer inside a Code Connect template.
 *
 * The Figma template API returns `ErrorHandle` instead of throwing when a layer
 * cannot be resolved, so every lookup is narrowed here and degrades to an empty
 * string instead of breaking the whole snippet.
 */
export const findText = (
  node: LayerHandle | InstanceHandle | null | undefined,
  layerName: string,
  opts?: SelectorOptions,
): string => {
  if (node?.type !== 'INSTANCE') {
    return '';
  }

  const text = node.findText(layerName, opts);

  return text.type === 'TEXT' ? text.textContent : '';
};

/**
 * Reads an enum/boolean component property inside a Code Connect template,
 * falling back to `undefined` when the layer cannot be resolved.
 */
export const getEnum = <O extends Record<string, unknown>>(
  node: LayerHandle | InstanceHandle | null | undefined,
  propName: string,
  options: O,
): O[keyof O] | undefined =>
  node?.type === 'INSTANCE' ? node.getEnum(propName, options) : undefined;

/**
 * Returns whether a Code Connect slot contains renderable content.
 *
 * Figma returns an `ERROR` section for missing or unavailable slot content and
 * a bare `SLOT` section for an empty placeholder. Neither should leak into the
 * generated snippet (for example as `{/* ... cannot be rendered *\/}`).
 */
export const hasSlotContent = (
  slot: SlotResult | undefined,
): slot is SlotResult =>
  slot != null &&
  slot.some(section => section.type !== 'ERROR' && section.type !== 'SLOT');
