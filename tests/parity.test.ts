import { describe, expect, it } from 'vitest';
import * as web from '../src/index';
import * as native from '../src/index.native';
import * as core from '../src/core/index';

// The top-level interface is the same on both platforms: the same names, and
// each native export assignable to the web one's type (and the reverse).
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
const sameTypes: Same<typeof web, typeof native> = true;

describe('one interface on web and React Native', () => {
  it('exports the same names from both entries', () => {
    expect(sameTypes).toBe(true);
    expect(Object.keys(native).sort()).toEqual(Object.keys(web).sort());
  });

  it('shares everything but the platform pair', () => {
    for (const name of Object.keys(web) as (keyof typeof web)[]) {
      if (name === 'PrintSlice') continue;
      expect(native[name], name).toBe(web[name]);
    }
    expect(native.PrintSlice).not.toBe(web.PrintSlice);
  });

  it('includes the framework-free core in the root', () => {
    for (const name of Object.keys(core)) expect(web).toHaveProperty(name);
  });
});
