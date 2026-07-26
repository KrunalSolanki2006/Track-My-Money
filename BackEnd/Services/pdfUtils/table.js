// Services/pdfUtils/table.js
// ============================================================
// Premium Table Component — Full Category Name Rendering
// Features: Rounded blue header (#2563EB), 34px row height,
// compact padding (4px) to display FULL category names!
// ============================================================

import { COLORS, FONTS, TABLE, CARD } from "./theme.js";

const CELL_PAD = 4;

/** Header Row */
export function drawTableHeader(doc, columns, widths, x, y, height = TABLE.headerHeight, aligns = []) {
    const totalWidth = widths.reduce((a, b) => a + b, 0);

    // Blue rounded header background
    doc
        .save()
        .roundedRect(x, y, totalWidth, height, CARD.radius)
        .fillColor(COLORS.tableHeader) // #2563EB
        .fill()
        .restore();

    // Flat bottom corners for seamless transition to data rows
    doc
        .save()
        .rect(x, y + height / 2, totalWidth, height / 2)
        .fillColor(COLORS.tableHeader)
        .fill()
        .restore();

    let cx = x;
    columns.forEach((col, i) => {
        const align = aligns[i] || (i === 0 ? "left" : "right");
        doc
            .font(FONTS.bold)
            .fontSize(10.5)
            .fillColor(COLORS.tableHeaderText) // #FFFFFF
            .text(String(col), cx + CELL_PAD, y + (height - 10.5) / 2, {
                width:     widths[i] - CELL_PAD * 2,
                align,
                lineBreak: false,
            });
        cx += widths[i];
    });
}

/** Data Row (34px height) — Full Category Name & Single Line Amounts */
export function drawTableRow(doc, values, widths, x, y, index = 0, height = 34, aligns = []) {
    const totalWidth = widths.reduce((a, b) => a + b, 0);
    const rowBg      = index % 2 === 0 ? COLORS.cardBg : COLORS.tableStripe;

    // Row background
    doc
        .save()
        .rect(x, y, totalWidth, height)
        .fillColor(rowBg)
        .fill()
        .restore();

    // Thin row border
    doc
        .save()
        .moveTo(x, y + height)
        .lineTo(x + totalWidth, y + height)
        .strokeColor(COLORS.tableRowBorder)
        .lineWidth(0.5)
        .stroke()
        .restore();

    let cx = x;
    values.forEach((val, i) => {
        const align = aligns[i] || (i === 0 ? "left" : "right");
        const fontSize = i === 1 ? 9.5 : (i === 0 ? 9.5 : 10);

        doc
            .font(i === 1 ? FONTS.bold : FONTS.regular)
            .fontSize(fontSize)
            .fillColor(COLORS.text)
            .text(String(val ?? "—"), cx + CELL_PAD, y + (height - fontSize) / 2, {
                width:     widths[i] - CELL_PAD * 2,
                align,
                lineBreak: false,
                ellipsis:  i === 0 ? false : true, // FULL CATEGORY NAME ALLOWED!
            });
        cx += widths[i];
    });
}

/** Complete Table */
export function drawTable(doc, headers, rows, widths, x, y, aligns = []) {
    const totalWidth = widths.reduce((a, b) => a + b, 0);
    const headerHeight = 28;
    const rowHeight = 32;

    drawTableHeader(doc, headers, widths, x, y, headerHeight, aligns);

    let currentY = y + headerHeight;

    rows.forEach((row, i) => {
        drawTableRow(doc, row, widths, x, currentY, i, rowHeight, aligns);
        currentY += rowHeight;
    });

    // Outer table border
    doc
        .save()
        .roundedRect(x, y, totalWidth, currentY - y, CARD.radius)
        .lineWidth(0.75)
        .strokeColor(COLORS.border)
        .stroke()
        .restore();

    return currentY - y;
}

export default {
    drawTableHeader,
    drawTableRow,
    drawTable,
};
