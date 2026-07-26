// Services/pdfUtils/styles.js
// ============================================================
// Typography Helpers — Exact User Specifications
// Report Title: 30 | Section Title: 18 | Card Title: 11 | Card Value: 22
// Table Header: 11 | Body: 12 | Label: 10 | Caption: 9 | Footer: 8
// Auto-shrinking card value helper to prevent overflow.
// ============================================================

import { COLORS, FONTS, FONT_SIZE } from "./theme.js";

export function setFont(doc, font = FONTS.regular, size = FONT_SIZE.body) {
    return doc.font(font).fontSize(size);
}

export function setColor(doc, color = COLORS.text) {
    return doc.fillColor(color);
}

/** Report Title (30px Bold) */
export function drawReportTitle(doc, text, x, y, options = {}) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.reportTitle) // 30
        .fillColor(COLORS.title)
        .text(text, x, y, options);
}

/** Section Title (18px Bold) */
export function drawSectionTitle(doc, text, x, y, options = {}) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.sectionTitle) // 18
        .fillColor(COLORS.title)
        .text(text, x, y, options);
}

/** Primary Blue Section Title (18px Bold) */
export function drawSectionTitleBlue(doc, text, x, y, options = {}) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.sectionTitle) // 18
        .fillColor(COLORS.primary)
        .text(text, x, y, options);
}

/** Card Title / Heading (11px Bold) */
export function drawCardHeading(doc, text, x, y, color = COLORS.title, options = {}) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.cardTitle) // 11
        .fillColor(color)
        .text(text, x, y, options);
}

export const drawHeading = drawCardHeading;

/** Body Text (12px Regular) */
export function drawBody(doc, text, x, y, options = {}) {
    return doc
        .font(FONTS.regular)
        .fontSize(FONT_SIZE.body) // 12
        .fillColor(COLORS.text)
        .text(text, x, y, { lineGap: 3, ...options });
}

/** Label (10px Regular) */
export function drawLabel(doc, text, x, y, options = {}) {
    return doc
        .font(FONTS.regular)
        .fontSize(FONT_SIZE.label) // 10
        .fillColor(COLORS.textSecondary)
        .text(text, x, y, options);
}

/** Micro Label (10px Bold Secondary) */
export function drawMicroLabel(doc, text, x, y, options = {}) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.label) // 10
        .fillColor(COLORS.textSecondary)
        .text(text, x, y, options);
}

/** Caption / Sub-description (9px Regular) */
export function drawCaption(doc, text, x, y, options = {}) {
    return doc
        .font(FONTS.regular)
        .fontSize(FONT_SIZE.caption) // 9
        .fillColor(COLORS.textSecondary)
        .text(text, x, y, options);
}

/** Muted Text (9px Regular) */
export function drawMuted(doc, text, x, y, options = {}) {
    return doc
        .font(FONTS.regular)
        .fontSize(FONT_SIZE.caption) // 9
        .fillColor(COLORS.muted)
        .text(text, x, y, options);
}

/** Card / KPI Value (22px Bold) — Currency/Metrics */
export function drawCardValue(doc, text, x, y, options = {}) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.cardValue) // 22
        .fillColor(COLORS.title)
        .text(text, x, y, { lineBreak: false, ...options });
}

/** Blue KPI Value (22px Bold) */
export function drawKPIValue(doc, text, x, y, options = {}) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.cardValue) // 22
        .fillColor(COLORS.primary)
        .text(text, x, y, { lineBreak: false, ...options });
}

/** Auto-scaling Card Value — shrinks font dynamically to fit box width */
export function drawAutoCardValue(doc, text, x, y, maxWidth, maxFontSize = 22, color = COLORS.title, options = {}) {
    let size = maxFontSize;
    doc.font(FONTS.bold).fontSize(size);
    while (size > 10 && doc.widthOfString(String(text)) > maxWidth) {
        size -= 1;
        doc.fontSize(size);
    }
    return doc
        .fillColor(color)
        .text(String(text), x, y + (maxFontSize - size) / 2, {
            width:     maxWidth,
            lineBreak: false,
            ellipsis:  true,
            ...options,
        });
}

/** Hero Health Score Value (40px Bold) */
export function drawHugeValue(doc, text, x, y, color = COLORS.primary, options = {}) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.hugeScore) // 40
        .fillColor(color)
        .text(text, x, y, { lineBreak: false, ...options });
}

export default {
    setFont,
    setColor,
    drawReportTitle,
    drawSectionTitle,
    drawSectionTitleBlue,
    drawCardHeading,
    drawHeading,
    drawBody,
    drawLabel,
    drawMicroLabel,
    drawCaption,
    drawMuted,
    drawCardValue,
    drawKPIValue,
    drawAutoCardValue,
    drawHugeValue,
};