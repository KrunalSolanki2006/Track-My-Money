// Services/pdfUtils/badge.js
// ============================================================
// Reusable pill-shaped badge components.
// Variants: success (green), warning (amber), danger (red),
//           primary (blue), and a smart health score badge.
// All colors sourced from theme.js.
// ============================================================

import { COLORS, FONTS, BADGE } from "./theme.js";

/* ==========================================================
   BASE BADGE
========================================================== */

/**
 * Draw a pill badge with centered text.
 *
 * @param {PDFDocument} doc
 * @param {string}      text
 * @param {number}      x
 * @param {number}      y
 * @param {object}      [options]
 * @param {string}      [options.background]  - Badge fill color
 * @param {string}      [options.textColor]   - Text color (default: white)
 * @param {number}      [options.width=70]    - Badge width
 * @param {number}      [options.height]      - Badge height (default: BADGE.height)
 * @param {number}      [options.radius]      - Corner radius (default: BADGE.radius)
 * @param {number}      [options.fontSize]    - Font size (default: BADGE.fontSize)
 */
export function drawBadge(doc, text, x, y, options = {}) {

    const {
        background = COLORS.primary,
        textColor  = COLORS.badgeText,
        width      = 70,
        height     = BADGE.height,
        radius     = BADGE.radius,
        fontSize   = BADGE.fontSize,
    } = options;

    doc
        .save()
        .roundedRect(x, y, width, height, radius)
        .fillColor(background)
        .fill()
        .restore();

    doc
        .font(FONTS.bold)
        .fontSize(fontSize)
        .fillColor(textColor)
        .text(text, x, y + (height - fontSize) / 2 - 0.5, {
            width,
            align: "center",
        });
}


/* ==========================================================
   SEMANTIC VARIANTS
========================================================== */

/** Blue primary badge */
export function drawPrimaryBadge(doc, text, x, y, width = 70) {
    drawBadge(doc, text, x, y, { background: COLORS.primary, width });
}

/** Green success badge */
export function drawSuccessBadge(doc, text, x, y, width = 70) {
    drawBadge(doc, text, x, y, { background: COLORS.success, width });
}

/** Amber warning badge */
export function drawWarningBadge(doc, text, x, y, width = 70) {
    drawBadge(doc, text, x, y, { background: COLORS.warning, width });
}

/** Red danger badge */
export function drawDangerBadge(doc, text, x, y, width = 70) {
    drawBadge(doc, text, x, y, { background: COLORS.danger, width });
}


/* ==========================================================
   HEALTH SCORE BADGE
   Color adapts automatically based on score value.
========================================================== */

/**
 * Draw a health-score badge that picks its color automatically.
 *  ≥ 80 → success green
 *  ≥ 60 → warning amber
 *  < 60 → danger red
 *
 * @param {PDFDocument} doc
 * @param {number}      score   - 0–100
 * @param {number}      x
 * @param {number}      y
 */
export function drawHealthBadge(doc, score, x, y) {
    let color = COLORS.success;
    if (score < 80) color = COLORS.warning;
    if (score < 60) color = COLORS.danger;

    drawBadge(doc, `${score} / 100`, x, y, {
        background: color,
        width:      80,
    });
}


/* ==========================================================
   PERCENTAGE CHANGE BADGE
   Green for decrease (good), red for increase (bad spending).
========================================================== */

/**
 * Draw a percentage change badge.
 * Decrease → green  (spending went down)
 * Increase → red    (spending went up)
 *
 * @param {PDFDocument} doc
 * @param {number}      pct   - Percentage change (can be negative)
 * @param {number}      x
 * @param {number}      y
 */
export function drawChangeBadge(doc, pct, x, y) {
    const isIncrease = pct >= 0;
    const color  = isIncrease ? COLORS.danger : COLORS.success;
    const arrow  = isIncrease ? "▲" : "▼";
    const label  = `${arrow} ${Math.abs(pct).toFixed(1)}%`;

    drawBadge(doc, label, x, y, { background: color, width: 80 });
}


/* ==========================================================
   DEFAULT EXPORT
========================================================== */

export default {
    drawBadge,
    drawPrimaryBadge,
    drawSuccessBadge,
    drawWarningBadge,
    drawDangerBadge,
    drawHealthBadge,
    drawChangeBadge,
};