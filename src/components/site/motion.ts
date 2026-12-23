/** Shared timing for the curtain that opens and closes every view. */
export const COLUMNS = [0, 1, 2, 3];
export const EASE_OUT = [0.2, 0.7, 0.1, 1] as const;
export const CURTAIN_EASE = [0.7, 0, 0.2, 1] as const;
/** When a view's own content starts to appear, once the curtain is mostly up. */
export const CONTENT_DELAY = 0.7;
