// Services/pdfUtils/styles.js

import {
    COLORS,
    FONTS,
    FONT_SIZE
} from "./theme.js";

/* ==========================================================
   BASIC HELPERS
========================================================== */

export function setFont(
    doc,
    font = FONTS.regular,
    size = FONT_SIZE.body
) {
    return doc
        .font(font)
        .fontSize(size);
}

export function setColor(
    doc,
    color = COLORS.text
) {
    return doc.fillColor(color);
}

/* ==========================================================
   REPORT TITLES
========================================================== */

export function drawReportTitle(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.reportTitle)
        .fillColor(COLORS.title)
        .text(text, x, y, options);
}

export function drawPageTitle(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.pageTitle)
        .fillColor(COLORS.title)
        .text(text, x, y, options);
}

export function drawSectionTitle(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.sectionTitle)
        .fillColor(COLORS.title)
        .text(text, x, y, options);
}

/* ==========================================================
   NORMAL TEXT
========================================================== */

export function drawHeading(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.heading)
        .fillColor(COLORS.text)
        .text(text, x, y, options);
}

export function drawBody(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.regular)
        .fontSize(FONT_SIZE.body)
        .fillColor(COLORS.text)
        .text(text, x, y, options);
}

/* ==========================================================
   MUTED TEXT
========================================================== */

export function drawMuted(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.regular)
        .fontSize(FONT_SIZE.small)
        .fillColor(COLORS.muted)
        .text(text, x, y, options);
}

/* ==========================================================
   KPI / CARD VALUES
========================================================== */

export function drawCardValue(
    doc,
    value,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.kpiValue)
        .fillColor(COLORS.title)
        .text(value, x, y, options);
}

export function drawSmall(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.regular)
        .fontSize(FONT_SIZE.small)
        .fillColor(COLORS.textSecondary)
        .text(text, x, y, options);
}

export function drawCaption(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.italic)
        .fontSize(FONT_SIZE.caption)
        .fillColor(COLORS.muted)
        .text(text, x, y, options);
}

/* ==========================================================
   KPI VALUES
========================================================== */

export function drawKPIValue(
    doc,
    value,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.kpiValue)
        .fillColor(COLORS.primary)
        .text(value, x, y, options);
}

export function drawHugeValue(
    doc,
    value,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.hugeValue)
        .fillColor(COLORS.primary)
        .text(value, x, y, options);
}

/* ==========================================================
   LABELS
========================================================== */

export function drawLabel(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.regular)
        .fontSize(FONT_SIZE.small)
        .fillColor(COLORS.textSecondary)
        .text(text, x, y, options);
}

export function drawCenter(
    doc,
    text,
    y,
    options = {}
) {
    return doc
        .font(FONTS.regular)
        .fontSize(FONT_SIZE.body)
        .fillColor(COLORS.text)
        .text(text, 0, y, {
            align: "center",
            ...options
        });
}

/* ==========================================================
   COLORED TEXT
========================================================== */

export function drawPrimary(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.body)
        .fillColor(COLORS.primary)
        .text(text, x, y, options);
}

export function drawSuccess(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.body)
        .fillColor(COLORS.success)
        .text(text, x, y, options);
}

export function drawWarning(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.body)
        .fillColor(COLORS.warning)
        .text(text, x, y, options);
}

export function drawDanger(
    doc,
    text,
    x,
    y,
    options = {}
) {
    return doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.body)
        .fillColor(COLORS.danger)
        .text(text, x, y, options);
}

export default {

    // Helpers
    setFont,
    setColor,

    // Titles
    drawReportTitle,
    drawPageTitle,
    drawSectionTitle,

    // Text
    drawHeading,
    drawBody,
    drawMuted,
    drawSmall,
    drawCaption,

    // Labels
    drawLabel,

    // KPI
    drawCardValue,
    drawKPIValue,
    drawHugeValue,

    // Colored text
    drawPrimary,
    drawSuccess,
    drawWarning,
    drawDanger,

    // Alignment
    drawCenter

};