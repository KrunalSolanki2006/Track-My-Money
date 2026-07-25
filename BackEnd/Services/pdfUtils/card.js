// Services/pdfUtils/card.js

import { COLORS, RADIUS } from "./theme.js";

/* ==========================================================
   Base Card
========================================================== */

export function drawCard(
    doc,
    x,
    y,
    width,
    height,
    options = {}
) {

    const {
        background = COLORS.white,
        borderColor = COLORS.border,
        borderWidth = 1,
        radius = RADIUS.medium
    } = options;

    doc
        .save()

        .lineWidth(borderWidth)

        .fillColor(background)

        .strokeColor(borderColor)

        .roundedRect(
            x,
            y,
            width,
            height,
            radius
        )

        .fillAndStroke()

        .restore();

}

/* ==========================================================
   Modern Shadow Card
========================================================== */

export function drawShadowCard(
    doc,
    x,
    y,
    width,
    height,
    options = {}
) {

    const {
        background = COLORS.white,
        radius = RADIUS.medium
    } = options;

    // Soft Shadow

    doc

        .save()

        .fillColor("#E5E7EB")

        .roundedRect(
            x + 2,
            y + 3,
            width,
            height,
            radius
        )

        .fill()

        .restore();

    // Main Card

    doc

        .save()

        .fillColor(background)

        .strokeColor(COLORS.border)

        .lineWidth(0.8)

        .roundedRect(
            x,
            y,
            width,
            height,
            radius
        )

        .fillAndStroke()

        .restore();

}

/* ==========================================================
   KPI Card
========================================================== */

export function drawKPICard(
    doc,
    x,
    y,
    width,
    height
) {

    drawShadowCard(
        doc,
        x,
        y,
        width,
        height
    );

}

/* ==========================================================
   Section Card
========================================================== */

export function drawSectionCard(
    doc,
    x,
    y,
    width,
    height
) {

    drawShadowCard(
        doc,
        x,
        y,
        width,
        height
    );

}

/* ==========================================================
   Highlight Card
========================================================== */

export function drawHighlightCard(
    doc,
    x,
    y,
    width,
    height,
    color = COLORS.lightBlue
) {

    drawCard(
        doc,
        x,
        y,
        width,
        height,
        {
            background: color,
            borderColor: COLORS.primary,
            borderWidth: 1
        }
    );

}

/* ==========================================================
   Success Card
========================================================== */

export function drawSuccessCard(
    doc,
    x,
    y,
    width,
    height
) {

    drawCard(
        doc,
        x,
        y,
        width,
        height,
        {
            background: COLORS.lightGreen,
            borderColor: COLORS.success
        }
    );

}

/* ==========================================================
   Warning Card
========================================================== */

export function drawWarningCard(
    doc,
    x,
    y,
    width,
    height
) {

    drawCard(
        doc,
        x,
        y,
        width,
        height,
        {
            background: COLORS.lightYellow,
            borderColor: COLORS.warning
        }
    );

}

/* ==========================================================
   Danger Card
========================================================== */

export function drawDangerCard(
    doc,
    x,
    y,
    width,
    height
) {

    drawCard(
        doc,
        x,
        y,
        width,
        height,
        {
            background: COLORS.lightRed,
            borderColor: COLORS.danger
        }
    );

}

/* ==========================================================
   Export
========================================================== */

export default {

    drawCard,

    drawShadowCard,

    drawKPICard,

    drawSectionCard,

    drawHighlightCard,

    drawSuccessCard,

    drawWarningCard,

    drawDangerCard

};