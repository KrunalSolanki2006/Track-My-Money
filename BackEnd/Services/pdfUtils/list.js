// Services/pdfUtils/list.js
// ============================================================
// Premium List Drawing Helpers — Exact Height Calculation
// Dynamically calculates text height with doc.heightOfString()
// to prevent multi-line bullet text collisions!
// ============================================================

import { COLORS, FONTS } from "./theme.js";

/** Bulleted List with Dynamic Multi-Line Height Calculation */
export function drawBulletList(doc, items = [], x, y, options = {}) {
    const {
        width        = 440,
        itemGap      = 8,
        bulletColor  = COLORS.primary,
        textColor    = COLORS.text,
        fontSize     = 10,
    } = options;

    let currentY = y;
    const textWidth = width - 16;

    items.forEach(item => {
        const itemText = String(item);

        doc.font(FONTS.regular).fontSize(fontSize);
        const itemHeight = doc.heightOfString(itemText, {
            width: textWidth,
            lineGap: 2,
        });

        // Draw bullet circle vertically aligned with first line of text
        doc
            .save()
            .circle(x + 4, currentY + fontSize / 2 + 1, 2)
            .fillColor(bulletColor)
            .fill()
            .restore();

        // Draw item text
        doc
            .fillColor(textColor)
            .text(itemText, x + 14, currentY, {
                width:   textWidth,
                lineGap: 2,
            });

        currentY += itemHeight + itemGap;
    });

    return currentY;
}

/** Checklist Style for Goals (□ Goal Text) with Dynamic Height */
export function drawGoalList(doc, items = [], x, y, options = {}) {
    const {
        width    = 440,
        itemGap  = 8,
        fontSize = 10,
    } = options;

    let currentY = y;
    const textWidth = width - 18;

    items.forEach(item => {
        const itemText = String(item);

        doc.font(FONTS.regular).fontSize(fontSize);
        const itemHeight = doc.heightOfString(itemText, {
            width: textWidth,
            lineGap: 2,
        });

        // Draw checkbox square (□)
        doc
            .save()
            .rect(x + 1, currentY + 2, 9, 9)
            .lineWidth(1)
            .strokeColor(COLORS.primary)
            .stroke()
            .restore();

        // Draw item text
        doc
            .fillColor(COLORS.text)
            .text(itemText, x + 18, currentY, {
                width:   textWidth,
                lineGap: 2,
            });

        currentY += itemHeight + itemGap;
    });

    return currentY;
}

/** Numbered List for Recommendations with Dynamic Height */
export function drawNumberedList(doc, items = [], x, y, options = {}) {
    const {
        width    = 440,
        itemGap  = 8,
        fontSize = 10,
    } = options;

    let currentY = y;
    const textWidth = width - 20;

    items.forEach((item, index) => {
        const itemText = String(item);

        doc.font(FONTS.regular).fontSize(fontSize);
        const itemHeight = doc.heightOfString(itemText, {
            width: textWidth,
            lineGap: 2,
        });

        // Number prefix (1., 2., etc.)
        doc
            .font(FONTS.bold)
            .fontSize(fontSize)
            .fillColor(COLORS.primary)
            .text(`${index + 1}.`, x, currentY);

        // Item text
        doc
            .font(FONTS.regular)
            .fontSize(fontSize)
            .fillColor(COLORS.text)
            .text(itemText, x + 20, currentY, {
                width:   textWidth,
                lineGap: 2,
            });

        currentY += itemHeight + itemGap;
    });

    return currentY;
}

export default {
    drawBulletList,
    drawGoalList,
    drawNumberedList,
};