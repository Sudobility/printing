/**
 * Web: the browser paginates, and this tells it where a break may not fall.
 */
import { createElement } from 'react';
import type { ReactElement } from 'react';
import type { PrintSliceProps } from './print-slice.types.js';

export function PrintSlice({ children }: PrintSliceProps): ReactElement {
  // Inline, not a class: this is the rule the element exists to carry, and
  // Tailwind-style class interpolation can silently drop it.
  return createElement(
    'div',
    { style: { breakInside: 'avoid', pageBreakInside: 'avoid' } },
    children
  );
}
