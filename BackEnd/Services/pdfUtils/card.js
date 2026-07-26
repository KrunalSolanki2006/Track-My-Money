// Services/pdfUtils/card.js
// ============================================================
// Premium Card Drawing Helper — Exact User Specification
// Features: Rounded corners (8px), Subtle border (#E5E7EB),
// Light shadow (#E5E7EB / #D1D5DB), White background (#FFFFFF), 18px padding.
// ============================================================

import { COLORS, CARD, RADIUS } from "./theme.js";

/** Subtle drop shadow helper */
function drawShadowLayer(doc, x, y, width, height, radius) {
    doc
        .save()
        .roundedRect(x + 1, y + 2, width, height, radius)
        .fillColor("#E5E7EB")
        .fillOpacity(0.5)
        .fill()
        .fillOpacity(1)
        .restore();
}

/** Standard white card with subtle border and light shadow */
export function drawCard(doc, x, y, width, height, opts = {}) {
    const {
        background  = COLORS.cardBg, // #FFFFFF
        borderColor = COLORS.border, // #E5E7EB
        borderWidth = CARD.borderWidth, // 0.75
        radius      = CARD.radius, // 8
        shadow      = true,
    } = opts;

    if (shadow) {
        drawShadowLayer(doc, x, y, width, height, radius);
    }

    doc
        .save()
        .roundedRect(x, y, width, height, radius)
        .lineWidth(borderWidth)
        .fillColor(background)
        .strokeColor(borderColor)
        .fillAndStroke()
        .restore();
}

/** KPI card with light blue border accent */
export function drawKPICard(doc, x, y, width, height) {
    drawCard(doc, x, y, width, height, {
        background:  COLORS.white,
        borderColor: COLORS.border,
        shadow:      true,
    });
}

/** Section / stat card with soft background fill */
export function drawSectionCard(doc, x, y, width, height) {
    drawCard(doc, x, y, width, height, {
        background:  COLORS.sectionBg,
        borderColor: COLORS.border,
        shadow:      false,
    });
}

/** Card with colored left accent border (e.g. green for strengths, red for concerns, blue for recommendations) */
export function drawAccentCard(doc, x, y, width, height, accentColor = COLORS.primary) {
    drawCard(doc, x, y, width, height, { shadow: true });

    // Left accent border bar (4px thick, aligned with rounded radius)
    doc
        .save()
        .roundedRect(x, y, 4, height, RADIUS.xs)
        .fillColor(accentColor)
        .fill()
        .restore();
}

export default {
    drawCard,
    drawKPICard,
    drawSectionCard,
    drawAccentCard,
};