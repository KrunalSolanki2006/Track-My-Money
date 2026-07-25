import { COLORS, FONTS } from "./theme.js";

/* ==========================================================
    Basic Progress Bar
========================================================== */

export function drawProgressBar(
    doc,
    x,
    y,
    width,
    percentage,
    color = COLORS.primary
) {

    const height = 10;

    const value = Math.max(
        0,
        Math.min(100, percentage)
    );

    // Background

    doc
        .save()
        .roundedRect(
            x,
            y,
            width,
            height,
            5
        )
        .fill(COLORS.gray200);

    // Filled

    doc
        .roundedRect(
            x,
            y,
            (width * value) / 100,
            height,
            5
        )
        .fill(color);

    doc.restore();

}

/* ==========================================================
    Progress With Label
========================================================== */

export function drawLabeledProgressBar(
    doc,
    label,
    percentage,
    x,
    y,
    width = 180,
    color = COLORS.primary
) {

    doc
        .font(FONTS.regular)
        .fontSize(10)
        .fillColor(COLORS.text)
        .text(
            label,
            x,
            y
        );

    doc
        .font(FONTS.bold)
        .fontSize(10)
        .fillColor(COLORS.text)
        .text(
            `${percentage.toFixed(1)}%`,
            x + width + 15,
            y
        );

    drawProgressBar(
        doc,
        x,
        y + 16,
        width,
        percentage,
        color
    );

}

/* ==========================================================
    Health Score Bar
========================================================== */

export function drawHealthProgress(
    doc,
    score,
    x,
    y,
    width = 180
) {

    let color = COLORS.success;

    if (score < 80)
        color = COLORS.warning;

    if (score < 60)
        color = COLORS.danger;

    drawLabeledProgressBar(
        doc,
        "Health Score",
        score,
        x,
        y,
        width,
        color
    );

}

/* ==========================================================
    Comparison Bar
========================================================== */

export function drawComparisonBar(
    doc,
    label1,
    value1,
    label2,
    value2,
    x,
    y,
    width = 180
) {

    const max = Math.max(value1, value2, 1);

    const first = (value1 / max) * 100;
    const second = (value2 / max) * 100;

    doc
        .font(FONTS.bold)
        .fontSize(11)
        .fillColor(COLORS.text)
        .text(label1, x, y);

    drawProgressBar(
        doc,
        x,
        y + 15,
        width,
        first,
        COLORS.primary
    );

    doc
        .font(FONTS.regular)
        .fontSize(10)
        .fillColor(COLORS.textSecondary)
        .text(
            `₹${value1.toLocaleString("en-IN")}`,
            x + width + 15,
            y + 10
        );

    y += 40;

    doc
        .font(FONTS.bold)
        .fontSize(11)
        .fillColor(COLORS.text)
        .text(label2, x, y);

    drawProgressBar(
        doc,
        x,
        y + 15,
        width,
        second,
        COLORS.secondary
    );

    doc
        .font(FONTS.regular)
        .fontSize(10)
        .fillColor(COLORS.textSecondary)
        .text(
            `₹${value2.toLocaleString("en-IN")}`,
            x + width + 15,
            y + 10
        );

}

/* ==========================================================
    Export
========================================================== */

export default {

    drawProgressBar,

    drawLabeledProgressBar,

    drawHealthProgress,

    drawComparisonBar

};