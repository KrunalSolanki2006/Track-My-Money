// Services/pdfUtils/progress.js
// ============================================================
// Premium Progress Bar Component — Exact User Specification
// Thin rounded progress bar, blue fill (#2563EB), gray background (#E5E7EB),
// percentage aligned right.
// ============================================================

import { COLORS, FONTS } from "./theme.js";

/** Horizontal Progress Bar */
export function drawProgressBar(doc, x, y, width, percentage, opts = {}) {
    const {
        trackColor = COLORS.progressTrack, // #E5E7EB
        fillColor  = COLORS.progressFill,  // #2563EB
        height     = 8,
        radius     = 4,
    } = opts;

    const pct         = Math.max(0, Math.min(100, Number(percentage) || 0));
    const filledWidth = Math.max(0, (width * pct) / 100);

    // Track
    doc
        .save()
        .roundedRect(x, y, width, height, radius)
        .fillColor(trackColor)
        .fill()
        .restore();

    // Filled portion
    if (filledWidth > 1) {
        doc
            .save()
            .roundedRect(x, y, filledWidth, height, radius)
            .fillColor(fillColor)
            .fill()
            .restore();
    }
}

/** Labeled Progress Bar Row (Payment Method) */
export function drawLabeledProgressBar(doc, label, percentage, x, y, barWidth, fillColor = COLORS.primary) {
    const pct = Math.max(0, Math.min(100, Number(percentage) || 0));

    // Label — Left (10px)
    doc
        .font(FONTS.regular)
        .fontSize(10)
        .fillColor(COLORS.title)
        .text(label, x, y, { lineBreak: false });

    // Percentage — Right (10px Bold)
    doc
        .font(FONTS.bold)
        .fontSize(10)
        .fillColor(COLORS.primary)
        .text(`${pct.toFixed(1)}%`, x, y, {
            width:     barWidth,
            align:     "right",
            lineBreak: false,
        });

    // Thin rounded bar below
    const barY = y + 16;
    drawProgressBar(doc, x, barY, barWidth, pct, {
        fillColor,
        trackColor: COLORS.progressTrack,
        height:     8,
        radius:     4,
    });

    return 16 + 8 + 8; // Row height consumed
}

export default {
    drawProgressBar,
    drawLabeledProgressBar,
};