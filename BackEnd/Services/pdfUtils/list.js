import {
    COLORS,
    FONTS
} from "./theme.js";

/* ==========================================================
    BULLET LIST
========================================================== */

export function drawBulletList(
    doc,
    items = [],
    x,
    y,
    options = {}
) {

    const {
        width = 450,
        lineGap = 22,
        bulletColor = COLORS.primary,
        textColor = COLORS.text,
        bulletRadius = 2.5
    } = options;

    let currentY = y;

    items.forEach(item => {

        // Bullet
        doc
            .save()
            .circle(
                x + 4,
                currentY + 7,
                bulletRadius
            )
            .fill(bulletColor)
            .restore();

        // Text
        doc
            .font(FONTS.regular)
            .fontSize(11)
            .fillColor(textColor)
            .text(
                item,
                x + 15,
                currentY,
                {
                    width,
                    lineGap: 2
                }
            );

        currentY += lineGap;

    });

    return currentY;

}

/* ==========================================================
    NUMBER LIST
========================================================== */

export function drawNumberList(
    doc,
    items = [],
    x,
    y,
    options = {}
) {

    const {
        width = 450,
        lineGap = 22,
        textColor = COLORS.text
    } = options;

    let currentY = y;

    items.forEach((item, index) => {

        doc
            .font(FONTS.bold)
            .fontSize(11)
            .fillColor(COLORS.primary)
            .text(
                `${index + 1}.`,
                x,
                currentY
            );

        doc
            .font(FONTS.regular)
            .fontSize(11)
            .fillColor(textColor)
            .text(
                item,
                x + 18,
                currentY,
                {
                    width
                }
            );

        currentY += lineGap;

    });

    return currentY;

}

/* ==========================================================
    CHECK LIST
========================================================== */

export function drawCheckList(
    doc,
    items = [],
    x,
    y,
    options = {}
) {

    const {
        width = 450,
        lineGap = 22
    } = options;

    let currentY = y;

    items.forEach(item => {

        doc
            .font(FONTS.bold)
            .fontSize(12)
            .fillColor(COLORS.success)
            .text(
                "✓",
                x,
                currentY
            );

        doc
            .font(FONTS.regular)
            .fontSize(11)
            .fillColor(COLORS.text)
            .text(
                item,
                x + 18,
                currentY,
                {
                    width
                }
            );

        currentY += lineGap;

    });

    return currentY;

}

/* ==========================================================
    WARNING LIST
========================================================== */

export function drawWarningList(
    doc,
    items = [],
    x,
    y,
    options = {}
) {

    const {
        width = 450,
        lineGap = 22
    } = options;

    let currentY = y;

    items.forEach(item => {

        doc
            .font(FONTS.bold)
            .fontSize(12)
            .fillColor(COLORS.warning)
            .text(
                "!",
                x,
                currentY
            );

        doc
            .font(FONTS.regular)
            .fontSize(11)
            .fillColor(COLORS.text)
            .text(
                item,
                x + 18,
                currentY,
                {
                    width
                }
            );

        currentY += lineGap;

    });

    return currentY;

}

/* ==========================================================
    HIGHLIGHT LIST
========================================================== */

export function drawHighlightList(
    doc,
    items = [],
    x,
    y,
    options = {}
) {

    const {
        width = 450,
        lineGap = 24
    } = options;

    let currentY = y;

    items.forEach(item => {

        doc
            .roundedRect(
                x,
                currentY,
                6,
                18,
                3
            )
            .fill(COLORS.primary);

        doc
            .font(FONTS.regular)
            .fontSize(11)
            .fillColor(COLORS.text)
            .text(
                item,
                x + 14,
                currentY + 2,
                {
                    width
                }
            );

        currentY += lineGap;

    });

    return currentY;

}

/* ==========================================================
    EXPORT
========================================================== */

export default {

    drawBulletList,

    drawNumberList,

    drawCheckList,

    drawWarningList,

    drawHighlightList

};