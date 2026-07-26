// Services/pdfUtils/section.js
// ============================================================
// Section Heading Component — Professional Fintech Styling
// Section Title: Deep Slate Black (#0F172A)
// Accent Underline Stub: Soft Light Warm Tint (#6B4F4F)
// ============================================================

import { COLORS, FONTS, FONT_SIZE } from "./theme.js";
import { drawAccentLine } from "./divider.js";

/**
 * Draw a section label with a short Soft Light Warm Tint accent underline.
 */
export function drawSectionLabel(doc, title, x, y, options = {}) {
    doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.sectionTitle) // 18pt
        .fillColor(COLORS.title)          // Deep Slate Black #0F172A
        .text(title, x, y, options);

    // Short Soft Light Warm Tint accent underline stub under section title
    drawAccentLine(doc, x, y + FONT_SIZE.sectionTitle + 5, 40, COLORS.primary); // #6B4F4F

    return FONT_SIZE.sectionTitle + 10;
}

export function drawSectionLabelUnderlined(doc, title, x, y, width, options = {}) {
    doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.sectionTitle)
        .fillColor(COLORS.title)
        .text(title, x, y, options);

    doc
        .save()
        .moveTo(x, y + FONT_SIZE.sectionTitle + 5)
        .lineTo(x + width, y + FONT_SIZE.sectionTitle + 5)
        .strokeColor(COLORS.border)
        .lineWidth(0.75)
        .stroke()
        .restore();
}

export function drawCardHeading(doc, title, x, y, color = COLORS.title, options = {}) {
    doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.cardTitle) // 11pt
        .fillColor(color)
        .text(title, x, y, options);
}

export function drawPrimarySectionLabel(doc, title, x, y, options = {}) {
    doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.sectionTitle)
        .fillColor(COLORS.primary)
        .text(title, x, y, options);
}

export default {
    drawSectionLabel,
    drawSectionLabelUnderlined,
    drawCardHeading,
    drawPrimarySectionLabel,
};