// Services/pdfSections/page1.js

import drawHeader from "../pdfUtils/header.js";
import drawFooter from "../pdfUtils/footer.js";

import { drawCard } from "../pdfUtils/card.js";

import {
    drawPageTitle,
    drawHeading,
    drawBody,
    drawMuted,
    drawCardValue
} from "../pdfUtils/styles.js";

import {
    formatCurrency,
    formatDate
} from "../pdfUtils/formatter.js";

import {
    PAGE_WIDTH,
    CONTENT_WIDTH,
    MARGIN_LEFT,
    GRID,
    GAP_X
} from "../pdfUtils/layout.js";

import { COLORS } from "../pdfUtils/theme.js";

export default function generatePage1(doc, reportData) {

    drawHeader(doc, {
        pageNumber: 1,
        title: "Monthly Financial Report",
        userName: reportData.userName,
        month: reportData.month
    });

    let y = 110;

    /* =====================================================
            REPORT INFORMATION
    ===================================================== */

    drawMuted(
        doc,
        `Prepared For : ${reportData.userName}`,
        MARGIN_LEFT,
        y
    );

    drawMuted(
        doc,
        `Generated On : ${formatDate(reportData.generatedAt)}`,
        MARGIN_LEFT,
        y + 18
    );

    y += 50;

    /* =====================================================
            EXECUTIVE SUMMARY
    ===================================================== */

    const summaryCardHeight = 175;

    drawCard(
        doc,
        MARGIN_LEFT,
        y,
        CONTENT_WIDTH,
        summaryCardHeight
    );

    drawHeading(
        doc,
        "Executive Summary",
        MARGIN_LEFT + 24,
        y + 20
    );

    drawBody(
        doc,
        reportData.aiSummary ||
        "No AI summary available for this reporting period.",
        MARGIN_LEFT + 24,
        y + 52,
        {
            width: CONTENT_WIDTH - 48,
            align: "justify",
            lineGap: 4
        }
    );

    y += summaryCardHeight + 25;

    /* =====================================================
            KPI CARDS
    ===================================================== */

    const cardWidth = GRID.FOUR_COLUMNS.width;
    const cardHeight = 95;

    const healthScore = reportData.healthScore;

    let healthColor = COLORS.danger;
    if (healthScore >= 90) {
        healthColor = COLORS.success;
    } else if (healthScore >= 70) {
        healthColor = COLORS.warning;
    }

    const cards = [
        {
            title: "Total Spending",
            value: formatCurrency(reportData.totalSpending),
            color: null
        },
        {
            title: "Transactions",
            value: reportData.totalTransactions,
            color: null
        },
        {
            title: "Average / Day",
            value: formatCurrency(reportData.averageDaily),
            color: null
        },
        {
            title: "Health Score",
            value: `${healthScore}/100`,
            color: healthColor
        }
    ];

    cards.forEach((card, index) => {

        const x = MARGIN_LEFT + index * (cardWidth + GAP_X);

        drawCard(
            doc,
            x,
            y,
            cardWidth,
            cardHeight
        );

        drawMuted(
            doc,
            card.title,
            x + 18,
            y + 20
        );

        if (card.color) {
            doc.save();
            doc.fillColor(card.color);
        }

        drawCardValue(
            doc,
            String(card.value),
            x + 18,
            y + 46
        );

        if (card.color) {
            doc.restore();
        }

    });

    y += cardHeight + 30;

    /* =====================================================
            FINANCIAL HIGHLIGHTS
    ===================================================== */

    const highlightsCardHeight = 190;

    drawCard(
        doc,
        MARGIN_LEFT,
        y,
        CONTENT_WIDTH,
        highlightsCardHeight
    );

    drawHeading(
        doc,
        "Financial Highlights",
        MARGIN_LEFT + 24,
        y + 20
    );

    const leftX = MARGIN_LEFT + 24;
    const rightX = PAGE_WIDTH / 2 + 14;
    const colWidth = (CONTENT_WIDTH / 2) - 48;

    const startY = y + 58;
    const rowGap = 62;

    // --------------------------------------------------
    // Left Column
    // --------------------------------------------------

    drawMuted(
        doc,
        "Highest Expense",
        leftX,
        startY
    );

    drawCardValue(
        doc,
        `${formatCurrency(reportData.highestExpense.amount)}`,
        leftX,
        startY + 18
    );

    drawMuted(
        doc,
        reportData.highestExpense.category,
        leftX,
        startY + 44,
        { width: colWidth }
    );

    drawMuted(
        doc,
        "Highest Category",
        leftX,
        startY + rowGap
    );

    drawCardValue(
        doc,
        formatCurrency(reportData.highestCategory.amount),
        leftX,
        startY + rowGap + 18
    );

    drawMuted(
        doc,
        reportData.highestCategory.category,
        leftX,
        startY + rowGap + 44,
        { width: colWidth }
    );

    // --------------------------------------------------
    // Right Column
    // --------------------------------------------------

    drawMuted(
        doc,
        "Most Expensive Day",
        rightX,
        startY
    );

    drawCardValue(
        doc,
        formatCurrency(reportData.mostExpensiveDay.amount),
        rightX,
        startY + 18
    );

    drawMuted(
        doc,
        formatDate(reportData.mostExpensiveDay.date),
        rightX,
        startY + 44,
        { width: colWidth }
    );

    drawMuted(
        doc,
        "Preferred Payment",
        rightX,
        startY + rowGap
    );

    const preferredPayment =
        reportData.paymentMethods.length > 0
            ? reportData.paymentMethods.sort(
                  (a, b) => b.percentage - a.percentage
              )[0]
            : null;

    drawCardValue(
        doc,
        preferredPayment ? preferredPayment.name : "-",
        rightX,
        startY + rowGap + 18
    );

    drawMuted(
        doc,
        preferredPayment ? `${preferredPayment.percentage}% of transactions` : "",
        rightX,
        startY + rowGap + 44,
        { width: colWidth }
    );

    /* --------------------------------------------------
            Divider
    -------------------------------------------------- */

    doc
        .moveTo(PAGE_WIDTH / 2, y + 45)
        .lineTo(PAGE_WIDTH / 2, y + highlightsCardHeight - 20)
        .strokeColor(COLORS.border)
        .lineWidth(1)
        .stroke();

    y += highlightsCardHeight + 25;

    /* =====================================================
            OVERALL FINANCIAL REVIEW
    ===================================================== */

    const reviewCardHeight = 130;

    drawCard(
        doc,
        MARGIN_LEFT,
        y,
        CONTENT_WIDTH,
        reviewCardHeight
    );

    drawHeading(
        doc,
        "Overall Financial Review",
        MARGIN_LEFT + 24,
        y + 20
    );

    drawBody(
        doc,
        reportData.overallReview ||
        "No AI review available for this reporting period.",
        MARGIN_LEFT + 24,
        y + 50,
        {
            width: CONTENT_WIDTH - 48,
            align: "justify",
            lineGap: 4
        }
    );

    y += reviewCardHeight + 30;

    /* =====================================================
            REPORT GENERATED INFO
    ===================================================== */

    drawMuted(
        doc,
        `Report generated on ${formatDate(reportData.generatedAt)}`,
        MARGIN_LEFT,
        y
    );

    drawMuted(
        doc,
        "This report was automatically generated using AI-powered financial analytics.",
        MARGIN_LEFT,
        y + 16,
        {
            width: CONTENT_WIDTH
        }
    );

    /* =====================================================
            FOOTER
    ===================================================== */

    drawFooter(doc, 1);

}