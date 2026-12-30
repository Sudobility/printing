import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PrintSlice } from '../src/platform/print-slice.native';

describe('PrintSlice (React Native)', () => {
  it('passes its children through without a wrapper', () => {
    const { container } = render(
      <PrintSlice>
        <span>hello</span>
      </PrintSlice>
    );
    expect(container.innerHTML).toBe('<span>hello</span>');
  });
});
