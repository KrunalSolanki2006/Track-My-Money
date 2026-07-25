// Services/pdfUtils/layout.js

import { PAGE, SPACING } from "./theme.js";

/* ==========================================================
   PAGE
========================================================== */

export const PAGE_WIDTH = PAGE.width;
export const PAGE_HEIGHT = PAGE.height;

export const MARGIN_LEFT = PAGE.marginX;
export const MARGIN_RIGHT = PAGE.marginX;
export const MARGIN_TOP = PAGE.marginTop;
export const MARGIN_BOTTOM = PAGE.marginBottom;

export const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;

export const CONTENT_HEIGHT = PAGE_HEIGHT - MARGIN_TOP - MARGIN_BOTTOM;

/* ==========================================================
   GAPS
========================================================== */

export const GAP_X = 16;
export const GAP_Y = 16;

export const SECTION_GAP = 24;

/* ==========================================================
   GRID SYSTEM
========================================================== */
export const GRID = {
  TWO_COLUMNS: {
    width: (CONTENT_WIDTH - GAP_X) / 2,
  },

  THREE_COLUMNS: {
    width: (CONTENT_WIDTH - GAP_X * 2) / 3,
  },

  FOUR_COLUMNS: {
    width: (CONTENT_WIDTH - GAP_X * 3) / 4,
  },
};
/* ==========================================================
   KPI CARDS
========================================================== */

export const KPI_CARD = {
  width: GRID.FOUR_COLUMNS.width,

  height: 82,
};

/* ==========================================================
   NORMAL CARDS
========================================================== */

export const SMALL_CARD = {
  width: GRID.TWO_COLUMNS.width,

  height: 120,
};

export const MEDIUM_CARD = {
  width: GRID.TWO_COLUMNS.width,

  height: 180,
};

export const LARGE_CARD = {
  width: CONTENT_WIDTH,

  height: 220,
};

/* ==========================================================
   TABLES
========================================================== */

export const TABLE = {
  width: CONTENT_WIDTH,

  rowHeight: 28,

  headerHeight: 30,
};

/* ==========================================================
   CHARTS
========================================================== */

export const PIE_CHART = {
  width: GRID.TWO_COLUMNS.width,

  height: 220,
};

export const BAR_CHART = {
  width: CONTENT_WIDTH,

  height: 220,
};

/* ==========================================================
   FIXED PAGE POSITIONS
========================================================== */

export const POSITION = {
  HEADER_Y: 40,

  SUMMARY_Y: 140,

  KPI_Y: 360,

  HIGHLIGHT_Y: 470,

  CONTENT_Y: 120,

  FOOTER_Y: PAGE_HEIGHT - 35,
};

/* ==========================================================
   COLUMN POSITIONS
========================================================== */

export const X = {
  LEFT: MARGIN_LEFT,

  RIGHT: MARGIN_LEFT + GRID.TWO_COLUMNS.width + GAP_X,
};

/* ==========================================================
   KPI X POSITIONS
========================================================== */

export const KPI_X = [
  MARGIN_LEFT,

  MARGIN_LEFT + KPI_CARD.width + GAP_X,

  MARGIN_LEFT + (KPI_CARD.width + GAP_X) * 2,

  MARGIN_LEFT + (KPI_CARD.width + GAP_X) * 3,
];

/* ==========================================================
   HELPERS
========================================================== */

export function nextRow(y, height) {
  return y + height + GAP_Y;
}

export function nextColumn(x, width) {
  return x + width + GAP_X;
}

export function centerX(width) {
  return (PAGE_WIDTH - width) / 2;
}

export function centerY(height) {
  return (PAGE_HEIGHT - height) / 2;
}

/* ==========================================================
   EXPORT
========================================================== */

export default {
  PAGE_WIDTH,
  PAGE_HEIGHT,

  CONTENT_WIDTH,
  CONTENT_HEIGHT,

  MARGIN_LEFT,
  MARGIN_RIGHT,
  MARGIN_TOP,
  MARGIN_BOTTOM,

  GAP_X,
  GAP_Y,
  SECTION_GAP,

  GRID,

  KPI_CARD,

  SMALL_CARD,
  MEDIUM_CARD,
  LARGE_CARD,

  TABLE,

  PIE_CHART,
  BAR_CHART,

  POSITION,

  X,

  KPI_X,

  nextRow,
  nextColumn,
  centerX,
  centerY,
};
