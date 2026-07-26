// Services/pdfUtils/divider.js
// ============================================================
// Clean divider line helpers — horizontal, vertical, accent.
// ============================================================

import { COLORS } from "./theme.js";

/**
 * Horizontal divider line.
 *
 * @param {PDFDocument} doc
 * @param {number}  x
 * @param {number}  y
 * @param {number}  width
 * @param {string}  [color]      - Default: COLORS.border
 * @param {number}  [thickness]  - Default: 0.5
 */
export function drawDivider(doc, x, y, width, color = COLORS.border, thickness = 0.5) {
    doc
        .save()
        .moveTo(x, y)
        .lineTo(x + width, y)
        .strokeColor(color)
        .lineWidth(thickness)
        .stroke()
        .restore();
}

/**
 * Vertical divider line.
 *
 * @param {PDFDocument} doc
 * @param {number}  x
 * @param {number}  y
 * @param {number}  height
 * @param {string}  [color]
 * @param {number}  [thickness]
 */
export function drawVerticalDivider(doc, x, y, height, color = COLORS.border, thickness = 0.5) {
    doc
        .save()
        .moveTo(x, y)
        .lineTo(x, y + height)
        .strokeColor(color)
        .lineWidth(thickness)
        .stroke()
        .restore();
}

/**
 * Thick blue accent line — used as header rule under section titles.
 *
 * @param {PDFDocument} doc
 * @param {number}  x
 * @param {number}  y
 * @param {number}  width       - Default: 36 (short accent, not full-width)
 * @param {string}  [color]
 */
export function drawAccentLine(doc, x, y, width = 36, color = COLORS.primary) {
    doc
        .save()
        .moveTo(x, y)
        .lineTo(x + width, y)
        .strokeColor(color)
        .lineWidth(3)
        .lineCap("round")
        .stroke()
        .restore();
}

/* ==========================================================
   DEFAULT EXPORT
========================================================== */

export default {
    drawDivider,
    drawVerticalDivider,
    drawAccentLine,
};