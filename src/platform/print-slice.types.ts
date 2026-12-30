/**
 * A block that never breaks across a printed page: the rule a system (music)
 * or a sheet (screenplay) carries. One interface, two implementations:
 * `print-slice.tsx` (web) and `print-slice.native.tsx` (React Native).
 */
import type { ReactNode } from 'react';

export interface PrintSliceProps {
  children: ReactNode;
}
