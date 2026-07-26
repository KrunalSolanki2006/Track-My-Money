// Services/pdfUtils/layout.js
// ============================================================
// Layout Constants & Grid System — Exact User Specification
// Margins: 40 | Section Gap: 28 | Card Gap: 18 | Card Padding: 18
// ============================================================

import { PAGE, SPACING } from "./theme.js";

export const PAGE_WIDTH     = PAGE.width;     // 595.28 pts (A4)
export const PAGE_HEIGHT    = PAGE.height;    // 841.89 pts (A4)

export const MARGIN_LEFT    = SPACING.margin; // 40
export const MARGIN_RIGHT   = SPACING.margin; // 40
export const MARGIN_TOP     = SPACING.margin;
export const MARGIN_BOTTOM  = SPACING.margin;

/** Full usable content width */
export const CONTENT_WIDTH  = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT; // 515.28

/** Gaps */
export const GAP_SECTION    = SPACING.sectionGap; // 28
export const GAP_X          = SPACING.cardGap;    // 18
export const CARD_PADDING   = SPACING.cardPadding;// 18

/** Grid Columns */
export const GRID = {
    TWO: {
        width: (CONTENT_WIDTH - GAP_X) / 2,        // ~248.64
    },
    THREE: {
        width: (CONTENT_WIDTH - GAP_X * 2) / 3,    // ~159.76
    },
    FOUR: {
        width: (CONTENT_WIDTH - GAP_X * 3) / 4,    // ~115.32
    },
};

/** Precomputed Card Sizes */
export const KPI_CARD = {
    width:  GRID.FOUR.width,
    height: 92,
};

export const HALF_CARD = {
    width:  GRID.TWO.width,
};

export const FULL_CARD = {
    width:  CONTENT_WIDTH,
};

/** X positions for grid columns */
export const COL_LEFT  = MARGIN_LEFT;
export const COL_RIGHT = MARGIN_LEFT + GRID.TWO.width + GAP_X;

export const KPI_X = [
    MARGIN_LEFT,
    MARGIN_LEFT + (KPI_CARD.width + GAP_X),
    MARGIN_LEFT + (KPI_CARD.width + GAP_X) * 2,
    MARGIN_LEFT + (KPI_CARD.width + GAP_X) * 3,
];

export const COL3_X = [
    MARGIN_LEFT,
    MARGIN_LEFT + GRID.THREE.width + GAP_X,
    MARGIN_LEFT + (GRID.THREE.width + GAP_X) * 2,
];

export function nextY(y, height, gap = GAP_SECTION) {
    return y + height + gap;
}

export function centerInside(containerX, containerWidth, blockWidth) {
    return containerX + (containerWidth - blockWidth) / 2;
}

export default {
    PAGE_WIDTH,
    PAGE_HEIGHT,
    MARGIN_LEFT,
    MARGIN_RIGHT,
    MARGIN_TOP,
    MARGIN_BOTTOM,
    CONTENT_WIDTH,
    GAP_SECTION,
    GAP_X,
    CARD_PADDING,
    GRID,
    KPI_CARD,
    HALF_CARD,
    FULL_CARD,
    COL_LEFT,
    COL_RIGHT,
    KPI_X,
    COL3_X,
    nextY,
    centerInside,
};
