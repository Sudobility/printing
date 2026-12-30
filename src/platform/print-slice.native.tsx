/**
 * React Native: pages are drawn one by one and handed to the print service
 * (`renderPagesToPng`), so nothing paginates a view tree and there is no
 * break to forbid. The children are passed through unchanged.
 */
import { createElement, Fragment } from 'react';
import type { ReactElement } from 'react';
import type { PrintSliceProps } from './print-slice.types.js';

export function PrintSlice({ children }: PrintSliceProps): ReactElement {
  return createElement(Fragment, null, children);
}
