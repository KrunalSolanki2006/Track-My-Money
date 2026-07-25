// Services/pdfUtils/divider.js

import { COLORS } from "./theme.js";

export function drawDivider(
    doc,
    x,
    y,
    width,
    color = COLORS.border
) {

    doc
        .moveTo(x, y)
        .lineTo(x + width, y)
        .strokeColor(color)
        .lineWidth(1)
        .stroke();

}

export function drawVerticalDivider(
    doc,
    x,
    y,
    height,
    color = COLORS.border
) {

    doc
        .moveTo(x, y)
        .lineTo(x, y + height)
        .strokeColor(color)
        .lineWidth(1)
        .stroke();

}

export default {
    drawDivider,
    drawVerticalDivider
};