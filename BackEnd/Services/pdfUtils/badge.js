import { COLORS, FONTS } from "./theme.js";

/* ==========================================================
    Generic Badge
========================================================== */

export function drawBadge(
    doc,
    text,
    x,
    y,
    options = {}
) {

    const {
        background = COLORS.primary,
        color = COLORS.white,
        width = 70,
        height = 24,
        radius = 12
    } = options;

    doc
        .save()
        .roundedRect(
            x,
            y,
            width,
            height,
            radius
        )
        .fill(background);

    doc
        .font(FONTS.bold)
        .fontSize(10)
        .fillColor(color)
        .text(
            text,
            x,
            y + 7,
            {
                width,
                align: "center"
            }
        );

    doc.restore();

}

/* ==========================================================
    Primary Badge
========================================================== */

export function drawPrimaryBadge(
    doc,
    text,
    x,
    y
) {

    drawBadge(doc, text, x, y, {
        background: COLORS.primary
    });

}

/* ==========================================================
    Success Badge
========================================================== */

export function drawSuccessBadge(
    doc,
    text,
    x,
    y
) {

    drawBadge(doc, text, x, y, {
        background: COLORS.success
    });

}

/* ==========================================================
    Warning Badge
========================================================== */

export function drawWarningBadge(
    doc,
    text,
    x,
    y
) {

    drawBadge(doc, text, x, y, {
        background: COLORS.warning
    });

}

/* ==========================================================
    Danger Badge
========================================================== */

export function drawDangerBadge(
    doc,
    text,
    x,
    y
) {

    drawBadge(doc, text, x, y, {
        background: COLORS.danger
    });

}

/* ==========================================================
    Health Score Badge
========================================================== */

export function drawHealthBadge(
    doc,
    score,
    x,
    y
) {

    let color = COLORS.success;

    if (score < 80)
        color = COLORS.warning;

    if (score < 60)
        color = COLORS.danger;

    drawBadge(
        doc,
        `${score}/100`,
        x,
        y,
        {
            width: 82,
            background: color
        }
    );

}

/* ==========================================================
    Percentage Badge
========================================================== */

export function drawPercentageBadge(
    doc,
    value,
    x,
    y
) {

    const positive = value >= 0;

    drawBadge(
        doc,
        `${positive ? "+" : ""}${value.toFixed(1)}%`,
        x,
        y,
        {
            width: 82,
            background: positive
                ? COLORS.success
                : COLORS.danger
        }
    );

}

/* ==========================================================
    Export
========================================================== */

export default {

    drawBadge,

    drawPrimaryBadge,

    drawSuccessBadge,

    drawWarningBadge,

    drawDangerBadge,

    drawHealthBadge,

    drawPercentageBadge

};