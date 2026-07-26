// Services/pdfSections/page1.js
// ============================================================
// PAGE 1 — Executive Overview
// Features: Auto-scaling card values, empty month handling, precise spacing
// ============================================================

import drawHeader from "../pdfUtils/header.js";
import drawFooter from "../pdfUtils/footer.js";
import { drawCard, drawKPICard } from "../pdfUtils/card.js";
import { drawSectionLabel } from "../pdfUtils/section.js";
import { drawVerticalDivider } from "../pdfUtils/divider.js";
import {
    drawHeading,
    drawBody,
    drawLabel,
    drawCaption,
    drawAutoCardValue,
} from "../pdfUtils/styles.js";
import { formatCurrency, formatDate, clampText } from "../pdfUtils/formatter.js";
import {
    MARGIN_LEFT,
    CONTENT_WIDTH,
    GAP_SECTION,
    KPI_CARD,
    KPI_X,
    GRID,
    COL_RIGHT,
} from "../pdfUtils/layout.js";
import { COLORS, FONTS } from "../pdfUtils/theme.js";

function safeAmount(val) {
    return Number(val) || 0;
}

function safeStr(val, fallback = "-") {
    return (val != null && String(val).trim() !== "") ? String(val) : fallback;
}

export default function generatePage1(doc, reportData) {

    // ── 1. Header ───────────────────────────────────────────
    const yStart = drawHeader(doc, {
        reportTitle: "Monthly Financial Report",
        userName:    safeStr(reportData.userName),
        month:       safeStr(reportData.month),
        generatedAt: safeStr(reportData.generatedAt),
        pageNumber:  1,
    });

    let y = yStart; // ~91

    const isNoData = !reportData.totalTransactions || reportData.totalTransactions === 0;

    // ── 2. Executive Summary ────────────────────────────────
    drawSectionLabel(doc, "Executive Summary", MARGIN_LEFT, y);
    y += 24;

    const summaryCardH = 115;
    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, summaryCardH, { shadow: true });

    const summaryText = isNoData
        ? "No expense transactions recorded for this month. Please select a month with activity or log new transactions."
        : safeStr(
            reportData.aiSummary,
            "Your monthly financial summary provides an overview of expenditure patterns, budget discipline, and spending performance. " +
            "Review key metrics below for detailed category breakdowns and personalized optimization insights."
        );

    doc
        .font(FONTS.regular)
        .fontSize(12)
        .fillColor(COLORS.text)
        .text(summaryText, MARGIN_LEFT + 18, y + 16, {
            width:     CONTENT_WIDTH - 36,
            align:     "justify",
            lineGap:   4,
            height:    summaryCardH - 32,
            ellipsis:  true,
        });

    y += summaryCardH + GAP_SECTION; // 115 + 28 = 143

    // ── 3. KPI Section (4 Equal Cards) ──────────────────────
    drawSectionLabel(doc, "Key Performance Indicators", MARGIN_LEFT, y);
    y += 24;

    const healthScore = isNoData ? 100 : safeAmount(reportData.healthScore);
    let healthStatus = "Good Standing";
    let healthColor = COLORS.primary;
    if (healthScore >= 80) { healthStatus = "Excellent Financial Health"; healthColor = COLORS.success; }
    else if (healthScore >= 60) { healthStatus = "Good Standing"; healthColor = COLORS.warning; }
    else { healthStatus = "Needs Attention"; healthColor = COLORS.danger; }

    const kpis = [
        {
            title: "Total Spending",
            value: isNoData ? "₹0.00" : formatCurrency(safeAmount(reportData.totalSpending)),
            desc:  "Monthly Expenses",
            color: COLORS.title,
        },
        {
            title: "Transactions",
            value: String(reportData.totalTransactions ?? 0),
            desc:  "Total Recorded",
            color: COLORS.title,
        },
        {
            title: "Avg / Day",
            value: isNoData ? "₹0.00" : formatCurrency(safeAmount(reportData.averageDaily)),
            desc:  "Daily Average",
            color: COLORS.title,
        },
        {
            title: "Health Score",
            value: `${healthScore} / 100`,
            desc:  healthStatus,
            color: healthColor,
        },
    ];

    const kpiH = 92;
    kpis.forEach((kpi, i) => {
        const x = KPI_X[i];
        const cardW = KPI_CARD.width;
        drawKPICard(doc, x, y, cardW, kpiH);

        // Small Title (10px)
        drawLabel(doc, kpi.title, x + 12, y + 12);

        // Large Value — Auto-scales font size so long values NEVER overflow!
        drawAutoCardValue(doc, kpi.value, x + 12, y + 30, cardW - 24, 20, kpi.color);

        // Small Description sub-text (9px)
        drawCaption(doc, kpi.desc, x + 12, y + 64, {
            width:     cardW - 24,
            lineBreak: false,
            ellipsis:  true,
        });
    });

    y += kpiH + GAP_SECTION;

    // ── 4. Financial Highlights (Two-Column Panel) ─────────
    drawSectionLabel(doc, "Financial Highlights", MARGIN_LEFT, y);
    y += 24;

    const highlightsH = 150;
    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, highlightsH, { shadow: true });

    const halfW    = GRID.TWO.width;
    const leftX    = MARGIN_LEFT + 18;
    const rightX   = COL_RIGHT + 18;
    const colInW   = halfW - 36;
    const rowGap   = 68;
    let hy         = y + 14;

    const sortedCats = [...(reportData.categoryBreakdown || [])]
        .sort((a, b) => safeAmount(b.amount) - safeAmount(a.amount));
    const highestCat = sortedCats[0] || reportData.highestCategory || null;
    const preferred = [...(reportData.paymentMethods || [])]
        .sort((a, b) => safeAmount(b.percentage) - safeAmount(a.percentage))[0] || null;

    // Left Column Item 1: Highest Single Expense
    drawLabel(doc, "Highest Single Expense", leftX, hy);
    drawAutoCardValue(
        doc,
        isNoData ? "₹0.00" : formatCurrency(safeAmount(reportData.highestExpense?.amount)),
        leftX, hy + 14, colInW, 20, COLORS.title
    );
    drawCaption(
        doc,
        isNoData ? "No expenses" : safeStr(reportData.highestExpense?.category, "Uncategorized"),
        leftX, hy + 38, { width: colInW, ellipsis: true }
    );

    // Left Column Item 2: Highest Category
    drawLabel(doc, "Highest Category", leftX, hy + rowGap);
    drawAutoCardValue(
        doc,
        isNoData ? "None" : safeStr(highestCat?.category),
        leftX, hy + rowGap + 14, colInW, 18, COLORS.title
    );
    drawCaption(
        doc,
        (isNoData || !highestCat) ? "No category data" : `${highestCat.percentage?.toFixed(1) ?? "0"}% of total spend`,
        leftX, hy + rowGap + 38, { width: colInW, ellipsis: true }
    );

    // Vertical Divider
    drawVerticalDivider(
        doc,
        MARGIN_LEFT + halfW + GAP_SECTION / 2,
        y + 12,
        highlightsH - 24,
        COLORS.border,
        0.75
    );

    // Right Column Item 1: Most Expensive Day
    drawLabel(doc, "Most Expensive Day", rightX, hy);
    drawAutoCardValue(
        doc,
        (isNoData || !reportData.mostExpensiveDay?.date) ? "None" : formatDate(reportData.mostExpensiveDay?.date),
        rightX, hy + 14, colInW, 18, COLORS.title
    );
    drawCaption(
        doc,
        isNoData ? "No transaction activity" : `${formatCurrency(safeAmount(reportData.mostExpensiveDay?.amount))} spent`,
        rightX, hy + 38, { width: colInW, ellipsis: true }
    );

    // Right Column Item 2: Preferred Payment Method
    drawLabel(doc, "Preferred Payment Method", rightX, hy + rowGap);
    drawAutoCardValue(
        doc,
        (isNoData || !preferred) ? "None" : safeStr(preferred?.name),
        rightX, hy + rowGap + 14, colInW, 18, COLORS.title
    );
    drawCaption(
        doc,
        (isNoData || !preferred) ? "No payment data" : `${preferred.percentage?.toFixed(1)}% of transactions`,
        rightX, hy + rowGap + 38, { width: colInW, ellipsis: true }
    );

    y += highlightsH + GAP_SECTION;

    // ── 5. Overall Financial Review ──────────────────────────
    drawSectionLabel(doc, "Overall Financial Review", MARGIN_LEFT, y);
    y += 24;

    const reviewH = 110;
    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, reviewH, { shadow: true });

    const reviewText = isNoData
        ? "No transaction activity recorded for this month. Once expenses are logged, this section will provide comprehensive spending analysis."
        : safeStr(
            reportData.overallReview,
            "Your financial activity during this period reflects controlled expenditure across core necessities with room for optimization. " +
            "Maintaining regular logging and establishing weekly spending caps will enhance budget predictability for upcoming reporting cycles."
        );

    doc
        .font(FONTS.regular)
        .fontSize(12)
        .fillColor(COLORS.text)
        .text(reviewText, MARGIN_LEFT + 18, y + 16, {
            width:    CONTENT_WIDTH - 36,
            align:    "justify",
            lineGap:  4,
            height:   reviewH - 32,
            ellipsis: true,
        });

    // ── 6. Footer ───────────────────────────────────────────
    drawFooter(doc, 1);
}