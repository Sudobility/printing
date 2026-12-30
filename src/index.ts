/**
 * `@sudobility/printing`, web entry. React Native resolves `index.native.ts`
 * (the `react-native` export condition); both export the same names, checked
 * in `tests/parity.test.ts`.
 */
export * from './shared.js';
export { PrintSlice } from './platform/print-slice.js';
