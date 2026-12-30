/**
 * The pages React Native hands to an OS print service: one PNG (raster) or
 * SVG (vector, on Windows) per page. Plain data, so it lives in the
 * framework-free core.
 */

/** A rasterized page (iOS / macOS / Android). */
export interface PrintablePageRaster {
  base64: string;
  width: number;
  height: number;
}

/** A vector page (the Windows WebView2 PDF bridge). */
export interface PrintablePageVector {
  svg: string;
  width: number;
  height: number;
}

/** One page handed to the platform print service. */
export type PrintablePage = PrintablePageRaster | PrintablePageVector;

/** True when a page carries raster (PNG) data rather than vector (SVG). */
export function isRasterPage(page: PrintablePage): page is PrintablePageRaster {
  return 'base64' in page;
}
