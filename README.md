# @sudobility/printing

Printing for `@sudobility` apps on web and React Native, from one package.
It replaces `@sudobility/printing_core` (the paper model), the earlier
web-only `@sudobility/printing` and `@sudobility/printing_rn`.

```ts
import {
  PrintSlice,
  pageCss,
  useDrawGate,
  usePrintOptions,
  renderPagesToPng,
} from '@sudobility/printing';
```

## Entries

| Import | Holds | Needs |
| --- | --- | --- |
| `@sudobility/printing` | Everything below in `/core`, plus `usePrintOptions`, `useDrawGate` and `PrintSlice`. The same names on web and React Native. | React |
| `@sudobility/printing/core` | Paper sizes and orientations, page geometry (`pageGeometry`, `pageCss`, `usablePageHeight`), the print-options model, the `PrintablePage` types and `renderPagesToPng`. | nothing: no React, DOM or React Native |
| `@sudobility/printing/web` | `printDetached`: mounts pages under `<body>`, hides the app, calls `window.print()`. | a browser |

The root resolves per platform through `package.json` `exports`: Metro takes
`dist/index.native.js` (the `react-native` condition), everything else takes
`dist/index.js`. Both export the same names with the same types;
`tests/parity.test.ts` fails if they drift.

## One interface, two implementations

`PrintSlice` is the one piece that differs by platform. Its props are in
`src/platform/print-slice.types.ts`:

- **Web** (`print-slice.tsx`): a block the browser will not break across
  pages.
- **React Native** (`print-slice.native.tsx`): passes its children through.
  Native printing draws each page itself (`renderPagesToPng`) and hands the
  pages to the print service, so no view tree is paginated.

Only `PrintSlice` is exported; the two files are internal.

## How each platform prints

- **Web:** the browser paginates and rasterizes. Emit `pageCss(geometry)`,
  wrap each unit in `PrintSlice`, hold the Print button with `useDrawGate`
  until every page has drawn, and print with `printDetached` (from `/web`).
- **React Native:** `renderPagesToPng` draws each page onto an offscreen Skia
  surface and returns one PNG per page, releasing each surface before the
  next. Skia and the per-page draw are passed in, so this package imports
  neither. The app hands the pages to its native print module.

## Install

```sh
bun add @sudobility/printing
```

React is an optional peer: a library that only needs the paper model imports
`@sudobility/printing/core` and does not install React.

## Development

- `bun run verify`: typecheck (source and tests), lint, tests, build.
- `bun run test:unit`: Vitest under jsdom.
