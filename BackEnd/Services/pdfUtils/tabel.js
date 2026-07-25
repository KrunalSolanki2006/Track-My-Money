// Services/pdfUtils/table.js

import {
    COLORS,
    FONTS
} from "./theme.js";

import {
    formatCurrency,
    formatPercentage
} from "./formatter.js";

/* ==========================================================
    TABLE HEADER
========================================================== */

export function drawTableHeader(
    doc,
    columns,
    x,
    y,
    widths,
    height = 28
) {

    doc
        .save()
        .roundedRect(
            x,
            y,
            widths.reduce((a, b) => a + b, 0),
            height,
            6
        )
        .fill(COLORS.primary);

    let currentX = x;

    columns.forEach((column, index) => {

        doc
            .font(FONTS.bold)
            .fontSize(10)
            .fillColor(COLORS.white)
            .text(
                column,
                currentX + 8,
                y + 8,
                {
                    width: widths[index] - 16,
                    align: "left"
                }
            );

        currentX += widths[index];

    });

    doc.restore();

}

/* ==========================================================
    TABLE ROW
========================================================== */

export function drawTableRow(
    doc,
    values,
    x,
    y,
    widths,
    options = {}
) {

    const {

        height = 28,

        background = COLORS.white,

        border = COLORS.border

    } = options;

    const totalWidth =
        widths.reduce((a, b) => a + b, 0);

    doc
        .save()
        .roundedRect(
            x,
            y,
            totalWidth,
            height,
            4
        )
        .fillAndStroke(
            background,
            border
        );

    let currentX = x;

    values.forEach((value, index) => {

        doc
            .font(FONTS.regular)
            .fontSize(10)
            .fillColor(COLORS.text)
            .text(
                String(value),
                currentX + 8,
                y + 8,
                {
                    width: widths[index] - 16,
                    align:
                        index === 0
                            ? "left"
                            : "right"
                }
            );

        currentX += widths[index];

    });

    doc.restore();

}

/* ==========================================================
    GENERIC TABLE
========================================================== */

export function drawTable(
    doc,
    headers,
    rows,
    x,
    y,
    widths
) {

    drawTableHeader(
        doc,
        headers,
        x,
        y,
        widths
    );

    let currentY = y + 34;

    rows.forEach((row, index) => {

        drawTableRow(
            doc,
            row,
            x,
            currentY,
            widths,
            {
                background:
                    index % 2 === 0
                        ? COLORS.white
                        : COLORS.gray100
            }
        );

        currentY += 32;

    });

}

/* ==========================================================
    CATEGORY TABLE
========================================================== */

export function drawCategoryTable(
    doc,
    categories,
    x,
    y
) {

    const headers = [
        "Category",
        "Amount",
        "%"
    ];

    const widths = [
        170,
        110,
        70
    ];

    const rows = categories.map(item => [

        item.category,

        formatCurrency(item.amount),

        formatPercentage(item.percentage)

    ]);

    drawTable(
        doc,
        headers,
        rows,
        x,
        y,
        widths
    );

}

/* ==========================================================
    SIMPLE KEY VALUE TABLE
========================================================== */

export function drawKeyValueTable(
    doc,
    data,
    x,
    y,
    width = 320
) {

    let currentY = y;

    data.forEach(item => {

        doc
            .font(FONTS.bold)
            .fontSize(10)
            .fillColor(COLORS.text)
            .text(
                item.label,
                x,
                currentY,
                {
                    width: width * 0.55
                }
            );

        doc
            .font(FONTS.regular)
            .fontSize(10)
            .fillColor(COLORS.textSecondary)
            .text(
                item.value,
                x,
                currentY,
                {
                    width,
                    align: "right"
                }
            );

        currentY += 24;

        doc
            .moveTo(x, currentY - 6)
            .lineTo(x + width, currentY - 6)
            .strokeColor(COLORS.border)
            .lineWidth(0.5)
            .stroke();

    });

}

/* ==========================================================
    EXPORT
========================================================== */

export default {

    drawTable,

    drawTableHeader,

    drawTableRow,

    drawCategoryTable,

    drawKeyValueTable

};