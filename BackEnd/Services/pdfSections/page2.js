// Services/pdfSections/page2.js

import drawHeader from "../pdfUtils/header.js";
import drawFooter from "../pdfUtils/footer.js";

import { drawCard } from "../pdfUtils/card.js";

import {
    drawHeading,
    drawBody,
    drawSmall,
    drawKPIValue
} from "../pdfUtils/styles.js";

import { drawProgressBar } from "../pdfUtils/progress.js";

import {
    formatCurrency,
    formatDate
} from "../pdfUtils/formatter.js";

import {
    PAGE_WIDTH,
    CONTENT_WIDTH,
    GRID,
    GAP_X,
    MARGIN_LEFT
} from "../pdfUtils/layout.js";

import { COLORS } from "../pdfUtils/theme.js";

export default function generatePage2(doc, reportData) {

    drawHeader(doc, {
        title: "Spending Analytics",
        pageNumber: 2,
        userName: reportData.userName,
        month: reportData.month
    });

    let y = 145;

    /*=====================================================
            CATEGORY ANALYSIS
    =====================================================*/

    drawHeading(doc, "Category Analysis", MARGIN_LEFT, y);

    y += 25;

    const sortedCategories = [...reportData.categoryBreakdown]
        .sort((a, b) => b.amount - a.amount);

    const totalCategories = reportData.categoryBreakdown.length;
    const largestCategory = sortedCategories[0];

    const categoryCardHeight = 320;

    /* -------------------- Left Card -------------------- */

    drawCard(
        doc,
        MARGIN_LEFT,
        y,
        GRID.TWO_COLUMNS.width,
        categoryCardHeight
    );

    drawHeading(
        doc,
        "Category Distribution",
        MARGIN_LEFT + 18,
        y + 18
    );

    if (reportData.categoryChart) {
        doc.image(
            reportData.categoryChart,
            MARGIN_LEFT + (GRID.TWO_COLUMNS.width - 190) / 2,
            y + 45,
            {
                width: 190,
                height: 190
            }
        );
    }

    const statsY = y + 250;
    const statLabelGap = 22;

    drawSmall(
        doc,
        "Total Categories",
        MARGIN_LEFT + 18,
        statsY
    );

    drawKPIValue(
        doc,
        String(totalCategories),
        MARGIN_LEFT + 18,
        statsY + 14
    );

    drawSmall(
        doc,
        "Largest Category",
        MARGIN_LEFT + 18,
        statsY + statLabelGap * 2 + 4
    );

    drawBody(
        doc,
        largestCategory ? largestCategory.category : "-",
        MARGIN_LEFT + 18,
        statsY + statLabelGap * 2 + 18,
        { width: GRID.TWO_COLUMNS.width - 36 }
    );

    drawSmall(
        doc,
        "Largest Category %",
        MARGIN_LEFT + 18,
        statsY + statLabelGap * 4 + 8
    );

    drawKPIValue(
        doc,
        largestCategory ? `${largestCategory.percentage}%` : "-",
        MARGIN_LEFT + 18,
        statsY + statLabelGap * 4 + 22
    );

    /* -------------------- Right Card -------------------- */

    const rightX =
        MARGIN_LEFT +
        GRID.TWO_COLUMNS.width +
        GAP_X;

    drawCard(
        doc,
        rightX,
        y,
        GRID.TWO_COLUMNS.width,
        categoryCardHeight
    );

    drawHeading(
        doc,
        "Top Spending Categories",
        rightX + 18,
        y + 18
    );

    /* Table column layout */

    const tableX = rightX + 18;
    const tableWidth = GRID.TWO_COLUMNS.width - 36;

    const colRank = tableX;
    const colCategory = tableX + 35;
    const colAmount = tableX + tableWidth * 0.55;
    const colPercent = tableX + tableWidth - 45;

    const headerY = y + 55;

    drawSmall(doc, "#", colRank, headerY);
    drawSmall(doc, "Category", colCategory, headerY);
    drawSmall(doc, "Amount", colAmount, headerY);
    drawSmall(doc, "%", colPercent, headerY);

    doc
        .moveTo(tableX, headerY + 16)
        .lineTo(tableX + tableWidth, headerY + 16)
        .strokeColor(COLORS.border)
        .lineWidth(1)
        .stroke();

    let rowY = headerY + 26;
    const rowHeight = 34;

    sortedCategories
        .slice(0, 6)
        .forEach((cat, index) => {

            if (index % 2 === 0) {
                doc
                    .fillColor("#F9FAFB")
                    .rect(
                        tableX - 6,
                        rowY - 8,
                        tableWidth + 12,
                        rowHeight
                    )
                    .fill();
            }

            drawBody(
                doc,
                String(index + 1),
                colRank,
                rowY
            );

            drawBody(
                doc,
                cat.category,
                colCategory,
                rowY,
                { width: colAmount - colCategory - 10 }
            );

            drawBody(
                doc,
                formatCurrency(cat.amount),
                colAmount,
                rowY
            );

            drawBody(
                doc,
                `${cat.percentage}%`,
                colPercent,
                rowY
            );

            rowY += rowHeight;
        });

    y += categoryCardHeight + 30;

    /*=====================================================
            PAYMENT METHOD ANALYSIS
    =====================================================*/

    drawHeading(doc, "Payment Method Analysis", MARGIN_LEFT, y);

    y += 25;

    const paymentRowHeight = 46;
    const paymentCardHeight =
        40 + reportData.paymentMethods.length * paymentRowHeight;

    drawCard(
        doc,
        MARGIN_LEFT,
        y,
        CONTENT_WIDTH,
        paymentCardHeight
    );

    let paymentY = y + 30;

    reportData.paymentMethods.forEach(method => {

        drawBody(
            doc,
            method.name,
            MARGIN_LEFT + 20,
            paymentY
        );

        drawSmall(
            doc,
            `${method.percentage}%`,
            MARGIN_LEFT + CONTENT_WIDTH - 60,
            paymentY
        );

        drawProgressBar(
            doc,
            MARGIN_LEFT + 20,
            paymentY + 18,
            CONTENT_WIDTH - 40,
            8,
            method.percentage,
            {
                trackColor: "#E5E7EB",
                fillColor: COLORS.primary,
                radius: 4
            }
        );

        paymentY += paymentRowHeight;
    });

    y += paymentCardHeight + 30;

    /*=====================================================
            MONTHLY COMPARISON
    =====================================================*/

    drawHeading(doc, "Monthly Comparison", MARGIN_LEFT, y);

    y += 25;

    const comparisonCardHeight = 110;

    drawCard(
        doc,
        MARGIN_LEFT,
        y,
        CONTENT_WIDTH,
        comparisonCardHeight
    );

    const colWidth = CONTENT_WIDTH / 3;

    drawSmall(
        doc,
        "Current Month",
        MARGIN_LEFT + 20,
        y + 20
    );

    drawKPIValue(
        doc,
        formatCurrency(reportData.currentMonthSpending),
        MARGIN_LEFT + 20,
        y + 36
    );

    drawSmall(
        doc,
        "Previous Month",
        MARGIN_LEFT + colWidth + 20,
        y + 20
    );

    drawKPIValue(
        doc,
        formatCurrency(reportData.previousMonthSpending),
        MARGIN_LEFT + colWidth + 20,
        y + 36
    );

    const increased = reportData.percentageChange >= 0;
    const arrow = increased ? "▲" : "▼";
    const changeColor = increased ? COLORS.danger : COLORS.success;

    drawSmall(
        doc,
        "Percentage Change",
        MARGIN_LEFT + colWidth * 2 + 20,
        y + 20
    );

    doc
        .font("Helvetica-Bold")
        .fontSize(18)
        .fillColor(changeColor)
        .text(
            `${arrow} ${Math.abs(reportData.percentageChange).toFixed(2)}%`,
            MARGIN_LEFT + colWidth * 2 + 20,
            y + 36,
            {
                width: colWidth - 40
            }
        );

    doc.fillColor(COLORS.text || "#111827");

    y += comparisonCardHeight + 30;

    /*=====================================================
            AI SPENDING INSIGHTS
    =====================================================*/

    drawHeading(doc, "AI Spending Insights", MARGIN_LEFT, y);

    y += 25;

    const preferredPayment =
        reportData.paymentMethods.length > 0
            ? [...reportData.paymentMethods].sort(
                  (a, b) => b.percentage - a.percentage
              )[0]
            : null;

    const insights = [
        `Highest spending category, ${reportData.highestCategory.category}, contributes ${reportData.highestCategory.amount ? sortedCategories[0]?.percentage : ""}% of total spending.`,
        preferredPayment
            ? `${preferredPayment.name} dominates transaction volume at ${preferredPayment.percentage}% of all payments.`
            : "No dominant payment method identified for this period.",
        `Average daily spending of ${formatCurrency(reportData.averageDaily)} reflects a ${reportData.averageDaily > (reportData.currentMonthSpending / 30) ? "slightly elevated" : "steady"} spending pattern.`,
        reportData.percentageChange >= 0
            ? `Overall spending increased by ${reportData.percentageChange.toFixed(2)}% compared to the previous month.`
            : `Overall spending decreased by ${Math.abs(reportData.percentageChange).toFixed(2)}% compared to the previous month.`,
        `The largest single expense occurred on ${formatDate(reportData.mostExpensiveDay?.date)}, amounting to ${formatCurrency(reportData.mostExpensiveDay?.amount)}.`,
        `Category diversification across ${totalCategories} categories suggests ${totalCategories > 5 ? "a broad and varied" : "a concentrated"} spending profile.`
    ];

    const insightsCardHeight = 40 + insights.length * 24;

    drawCard(
        doc,
        MARGIN_LEFT,
        y,
        CONTENT_WIDTH,
        insightsCardHeight
    );

    let insightY = y + 22;

    insights.forEach(item => {

        drawBody(
            doc,
            `•  ${item}`,
            MARGIN_LEFT + 20,
            insightY,
            {
                width: CONTENT_WIDTH - 40
            }
        );

        insightY += 24;
    });

    /*=====================================================
            FOOTER
    =====================================================*/

    drawFooter(doc, 2);
}