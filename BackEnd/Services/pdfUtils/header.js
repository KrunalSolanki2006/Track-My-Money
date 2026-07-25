import {
    COLORS,
    FONTS,
    FONT_SIZE
} from "./theme.js";

import {
    PAGE_WIDTH,
    CONTENT_WIDTH,
    MARGIN_LEFT,
    POSITION
} from "./layout.js";

export default function drawHeader(doc, options = {}) {

    const {
        title = "Monthly Financial Report",
        appName = "AI Expense Tracker",
        userName = "User",
        month = "",
        generatedAt = "",
        pageNumber = 1
    } = options;

    const y = POSITION.HEADER_Y;

    /*--------------------------------------------------
        App Name
    --------------------------------------------------*/

    doc
        .font(FONTS.bold)
        .fontSize(16)
        .fillColor(COLORS.primary)
        .text(
            appName,
            MARGIN_LEFT,
            y
        );

    /*--------------------------------------------------
        Page Number
    --------------------------------------------------*/

    doc
        .font(FONTS.bold)
        .fontSize(11)
        .fillColor(COLORS.textSecondary)
        .text(
            `Page ${pageNumber}`,
            0,
            y,
            {
                width: PAGE_WIDTH - MARGIN_LEFT,
                align: "right"
            }
        );

    /*--------------------------------------------------
        Report Title
    --------------------------------------------------*/

    doc
        .font(FONTS.bold)
        .fontSize(22)
        .fillColor(COLORS.text)
        .text(
            title,
            MARGIN_LEFT,
            y + 34
        );

    /*--------------------------------------------------
        Divider
    --------------------------------------------------*/

    doc
        .moveTo(
            MARGIN_LEFT,
            y + 70
        )
        .lineTo(
            MARGIN_LEFT + CONTENT_WIDTH,
            y + 70
        )
        .lineWidth(1)
        .strokeColor(COLORS.border)
        .stroke();

    /*--------------------------------------------------
        Prepared For
    --------------------------------------------------*/

    doc
        .font(FONTS.bold)
        .fontSize(11)
        .fillColor(COLORS.text)
        .text(
            "Prepared For:",
            MARGIN_LEFT,
            y + 86
        );

    doc
        .font(FONTS.regular)
        .text(
            userName,
            MARGIN_LEFT + 90,
            y + 86
        );

    /*--------------------------------------------------
        Generated Date
    --------------------------------------------------*/

    doc
        .font(FONTS.bold)
        .text(
            "Generated:",
            MARGIN_LEFT,
            y + 105
        );

    doc
        .font(FONTS.regular)
        .text(
            generatedAt,
            MARGIN_LEFT + 90,
            y + 105
        );

    /*--------------------------------------------------
        Month
    --------------------------------------------------*/

    doc
        .font(FONTS.bold)
        .fontSize(12)
        .fillColor(COLORS.primary)
        .text(
            month,
            0,
            y + 95,
            {
                width: PAGE_WIDTH - MARGIN_LEFT,
                align: "right"
            }
        );

    /*--------------------------------------------------
        Bottom Divider
    --------------------------------------------------*/

    doc
        .moveTo(
            MARGIN_LEFT,
            y + 132
        )
        .lineTo(
            MARGIN_LEFT + CONTENT_WIDTH,
            y + 132
        )
        .strokeColor(COLORS.border)
        .lineWidth(1)
        .stroke();

}