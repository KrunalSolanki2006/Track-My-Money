import {
    COLORS,
    FONTS,
    FONT_SIZE
} from "./theme.js";

import {
    drawDivider
} from "./divider.js";

/* ==========================================================
    SECTION TITLE
========================================================== */

export function drawSectionTitle(
    doc,
    title,
    x,
    y,
    width = 500
) {

    doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.sectionTitle)
        .fillColor(COLORS.text)
        .text(
            title,
            x,
            y
        );

    drawDivider(
        doc,
        x,
        y + 24,
        width
    );

}

/* ==========================================================
    PRIMARY SECTION TITLE
========================================================== */

export function drawPrimarySectionTitle(
    doc,
    title,
    x,
    y,
    width = 500
) {

    doc
        .font(FONTS.bold)
        .fontSize(FONT_SIZE.sectionTitle)
        .fillColor(COLORS.primary)
        .text(
            title,
            x,
            y
        );

    drawDivider(
        doc,
        x,
        y + 24,
        width,
        COLORS.primary
    );

}

/* ==========================================================
    SECTION BODY
========================================================== */

export function drawSectionBody(
    doc,
    text,
    x,
    y,
    width = 500
) {

    doc
        .font(FONTS.regular)
        .fontSize(FONT_SIZE.body)
        .fillColor(COLORS.textSecondary)
        .text(
            text,
            x,
            y,
            {
                width,
                align: "justify",
                lineGap: 4
            }
        );

}

/* ==========================================================
    COMPLETE SECTION
========================================================== */

export function drawSection(
    doc,
    title,
    body,
    x,
    y,
    width = 500
) {

    drawSectionTitle(
        doc,
        title,
        x,
        y,
        width
    );

    drawSectionBody(
        doc,
        body,
        x,
        y + 34,
        width
    );

}

/* ==========================================================
    HIGHLIGHT SECTION
========================================================== */

export function drawHighlightSection(
    doc,
    title,
    body,
    x,
    y,
    width = 500
) {

    doc

        .roundedRect(
            x,
            y,
            width,
            95,
            8
        )

        .fill(COLORS.gray100);

    doc

        .font(FONTS.bold)

        .fontSize(15)

        .fillColor(COLORS.primary)

        .text(
            title,
            x + 15,
            y + 12
        );

    drawDivider(
        doc,
        x + 15,
        y + 35,
        width - 30
    );

    doc

        .font(FONTS.regular)

        .fontSize(11)

        .fillColor(COLORS.text)

        .text(
            body,
            x + 15,
            y + 45,
            {
                width: width - 30,
                align: "justify"
            }
        );

}

/* ==========================================================
    TWO COLUMN SECTION
========================================================== */

export function drawTwoColumnSection(
    doc,
    leftTitle,
    leftBody,
    rightTitle,
    rightBody,
    x,
    y,
    width = 500
) {

    const columnWidth =
        (width - 20) / 2;

    drawSectionTitle(
        doc,
        leftTitle,
        x,
        y,
        columnWidth
    );

    drawSectionBody(
        doc,
        leftBody,
        x,
        y + 32,
        columnWidth
    );

    drawSectionTitle(
        doc,
        rightTitle,
        x + columnWidth + 20,
        y,
        columnWidth
    );

    drawSectionBody(
        doc,
        rightBody,
        x + columnWidth + 20,
        y + 32,
        columnWidth
    );

}

/* ==========================================================
    EXPORT
========================================================== */

export default {

    drawSectionTitle,

    drawPrimarySectionTitle,

    drawSectionBody,

    drawSection,

    drawHighlightSection,

    drawTwoColumnSection

};