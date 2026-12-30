/**
 * What `@sudobility/printing` exports on every platform, apart from the
 * platform pair in `./platform`. Both entries (`index.ts` for web,
 * `index.native.ts` for React Native) re-export this file.
 */
export * from './core/index.js';
export * from './react/use-print-options.js';
export * from './react/use-draw-gate.js';
export type { PrintSliceProps } from './platform/print-slice.types.js';
