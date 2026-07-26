// Services/pdfSections/page2.js
// ============================================================
// PAGE 2 — Analytics & Breakdown
// Category Breakdown: Wider Table Card (275px) to show FULL category names!
// ============================================================

import drawHeader from "../pdfUtils/header.js";
import drawFooter from "../pdfUtils/footer.js";
import { drawCard, drawSectionCard } from "../pdfUtils/card.js";
import { drawSectionLabel } from "../pdfUtils/section.js";
import { drawProgressBar } from "../pdfUtils/progress.js";
import { drawTable } from "../pdfUtils/table.js";
import {
    drawHeading,
    drawLabel,
    drawAutoCardValue,
} from "../pdfUtils/styles.js";
import {
    formatCurrency,
    formatDate,
    formatPercentage,
    clampText,
} from "../pdfUtils/formatter.js";
import {
    MARGIN_LEFT,
    CONTENT_WIDTH,
} from "../pdfUtils/layout.js";
import { COLORS, FONTS } from "../pdfUtils/theme.js";

function safeAmount(val) {
    return Number(val) || 0;
}

function safeStr(val, fallback = "-") {
    return (val != null && String(val).trim() !== "") ? String(val) : fallback;
}

export default function generatePage2(doc, reportData) {

    // ── 1. Header ───────────────────────────────────────────
    const yStart = drawHeader(doc, {
        reportTitle: "Spending Analytics",
        userName:    safeStr(reportData.userName),
        month:       safeStr(reportData.month),
        generatedAt: safeStr(reportData.generatedAt),
        pageNumber:  2,
    });

    let y = yStart; // ~91

    const isNoData = !reportData.categoryBreakdown || reportData.categoryBreakdown.length === 0;

    // ── 2. Category Analysis ────────────────────────────────
    drawSectionLabel(doc, "Category Breakdown", MARGIN_LEFT, y);
    y += 24;

    const catCardH  = 245;

    // Expanded layout: Left Chart Card (225px) | Right Table Card (276px)
    const leftCardW  = 225;
    const gapW       = 14;
    const rightCardW = CONTENT_WIDTH - leftCardW - gapW; // 515.28 - 225 - 14 = 276.28px!

    // ── Left Card: Doughnut Chart with Legend ─────────────
    drawCard(doc, MARGIN_LEFT, y, leftCardW, catCardH, { shadow: true });
    drawHeading(doc, "Category Distribution", MARGIN_LEFT + 14, y + 14);

    if (!isNoData && reportData.categoryChart) {
        const imgW = 205;
        const imgH = 185;
        const imgX = MARGIN_LEFT + (leftCardW - imgW) / 2;
        const imgY = y + 36;

        doc.image(reportData.categoryChart, imgX, imgY, {
            fit: [imgW, imgH],
            align: "center",
            valign: "center",
        });
    } else {
        doc
            .font(FONTS.regular)
            .fontSize(10)
            .fillColor(COLORS.textSecondary)
            .text("No category data available for this month.", MARGIN_LEFT + 14, y + 100, {
                width: leftCardW - 28,
                align: "center",
            });
    }

    // ── Right Card: Top Spending Categories Table (Wider 276px Card!) ─
    const rightX     = MARGIN_LEFT + leftCardW + gapW;
    drawCard(doc, rightX, y, rightCardW, catCardH, { shadow: true });
    drawHeading(doc, "Top Spending Categories", rightX + 14, y + 14);

    const tableX     = rightX + 10;
    const tableWidth = rightCardW - 20; // 256.28px wide table!

    // Re-allocated column widths:
    // Category gets 126px (shows FULL category names!), Amount gets 88px, % gets 42px!
    const colWidths  = [126, 88, 42];

    const sortedCats = [...(reportData.categoryBreakdown || [])]
        .sort((a, b) => safeAmount(b.amount) - safeAmount(a.amount));
    const topCats = sortedCats.slice(0, 6);

    const tableRows = isNoData
        ? [["No Data", "Rs. 0.00", "0%"]]
        : topCats.map(cat => [
            safeStr(cat.category), // FULL category name without truncation!
            formatCurrency(safeAmount(cat.amount)),
            formatPercentage(safeAmount(cat.percentage)),
          ]);

    drawTable(
        doc,
        ["Category", "Amount", "%"],
        tableRows,
        colWidths,
        tableX,
        y + 34,
        ["left", "right", "right"]
    );

    y += catCardH + 22; // ~362

    // ── 3. Payment Methods (Horizontal Progress Bars) ──────
    drawSectionLabel(doc, "Payment Method Distribution", MARGIN_LEFT, y);
    y += 24;

    const methods      = reportData.paymentMethods || [];
    const rowH         = 26;
    const paymentCardH = Math.max(50, 12 + (methods.length || 1) * rowH + 6);

    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, paymentCardH, { shadow: true });

    const barWidth = CONTENT_WIDTH - 76;
    const labelX   = MARGIN_LEFT + 16;
    const pctX     = MARGIN_LEFT + CONTENT_WIDTH - 54;
    let   barY     = y + 12;

    if (methods.length > 0) {
        methods.forEach(method => {
            const pct = safeAmount(method.percentage);

            doc
                .font(FONTS.regular)
                .fontSize(10)
                .fillColor(COLORS.title)
                .text(safeStr(method.name), labelX, barY, { lineBreak: false });

            doc
                .font(FONTS.bold)
                .fontSize(10)
                .fillColor(COLORS.primary)
                .text(`${pct.toFixed(1)}%`, pctX, barY, { width: 40, align: "right", lineBreak: false });

            drawProgressBar(doc, labelX, barY + 14, barWidth, pct, {
                fillColor:  COLORS.primary,
                trackColor: COLORS.progressTrack,
                height:     6,
                radius:     3,
            });

            barY += rowH;
        });
    } else {
        doc
            .font(FONTS.regular)
            .fontSize(10)
            .fillColor(COLORS.textSecondary)
            .text("No payment method data available for this month.", labelX, y + 16);
    }

    y += paymentCardH + 22; // ~460

    // ── 4. Monthly Comparison (3 Stat Cards, NO CHART) ─────
    drawSectionLabel(doc, "Monthly Comparison", MARGIN_LEFT, y);
    y += 24;

    const compCardH   = 90;
    const colW        = (CONTENT_WIDTH - 36) / 3;
    const pctChange   = safeAmount(reportData.percentageChange);
    const isIncreased = pctChange >= 0;
    const changeColor = isIncreased ? COLORS.danger : COLORS.success;
    const arrow       = isIncreased ? "+" : "";

    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, compCardH, { shadow: true });

    // Stat 1: Current Month
    const c1X = MARGIN_LEFT + 12;
    drawSectionCard(doc, c1X, y + 10, colW, 44);
    drawLabel(doc, "Current Month", c1X + 10, y + 15);
    drawAutoCardValue(doc, formatCurrency(safeAmount(reportData.currentMonthSpending)), c1X + 10, y + 28, colW - 20, 16, COLORS.title);

    // Stat 2: Previous Month
    const c2X = c1X + colW + 10;
    drawSectionCard(doc, c2X, y + 10, colW, 44);
    drawLabel(doc, "Previous Month", c2X + 10, y + 15);
    drawAutoCardValue(doc, formatCurrency(safeAmount(reportData.previousMonthSpending)), c2X + 10, y + 28, colW - 20, 16, COLORS.title);

    // Stat 3: Difference (%)
    const c3X = c2X + colW + 10;
    drawSectionCard(doc, c3X, y + 10, colW, 44);
    drawLabel(doc, "Difference", c3X + 10, y + 15);
    drawAutoCardValue(doc, `${arrow}${pctChange.toFixed(1)}%`, c3X + 10, y + 28, colW - 20, 16, changeColor);

    // AI Interpretation Sentence below cards
    const interpText = isNoData
        ? "No expense transactions recorded for this month."
        : isIncreased
            ? "Your expenses increased compared to the previous month. Review top spending categories for savings opportunities."
            : "Your expenses decreased successfully compared to the previous month. Excellent budget management!";

    doc
        .font(FONTS.regular)
        .fontSize(9.5)
        .fillColor(COLORS.textSecondary)
        .text(interpText, MARGIN_LEFT + 12, y + 62, {
            width:     CONTENT_WIDTH - 24,
            align:     "center",
            lineBreak: false,
        });

    y += compCardH + 22; // ~596

    // ── 5. AI Spending Insights (Dynamic Height Calculation) ─
    drawSectionLabel(doc, "AI Spending Insights", MARGIN_LEFT, y);
    y += 24;

    const preferredMethod = [...(reportData.paymentMethods || [])]
        .sort((a, b) => safeAmount(b.percentage) - safeAmount(a.percentage))[0] || null;

    const insightLines = isNoData
        ? ["No transaction activity available to generate spending insights for this month."]
        : [
            `${safeStr(sortedCats[0]?.category, "Primary category")} is your top expense category at ${formatCurrency(safeAmount(sortedCats[0]?.amount))}, representing ${sortedCats[0]?.percentage?.toFixed(1) ?? "0"}% of total spend.`,
            preferredMethod
                ? `${safeStr(preferredMethod.name)} is your primary payment channel, accounting for ${preferredMethod.percentage?.toFixed(1)}% of transactions.`
                : "Payment distribution remains balanced across recorded channels.",
            `Average daily expenditure of ${formatCurrency(safeAmount(reportData.averageDaily))} indicates a ${safeAmount(reportData.averageDaily) > 1000 ? "moderate" : "disciplined"} daily pattern.`,
            `Overall monthly spend ${isIncreased ? "rose by" : "fell by"} ${Math.abs(pctChange).toFixed(1)}% compared to last month.`,
          ].slice(0, 4);

    // Measure exact height needed for insights using doc.heightOfString()
    const textW = CONTENT_WIDTH - 44;
    doc.font(FONTS.regular).fontSize(10);

    const lineHeights = insightLines.map(line => doc.heightOfString(line, { width: textW, lineGap: 2 }));
    const totalTextH  = lineHeights.reduce((a, b) => a + b, 0) + (insightLines.length - 1) * 6;
    const insightsH   = totalTextH + 20;

    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, insightsH, {
        background: COLORS.sectionBg,
        borderColor: COLORS.border,
        shadow: true,
    });

    let iy = y + 10;
    insightLines.forEach((line, idx) => {
        doc
            .save()
            .circle(MARGIN_LEFT + 18, iy + 5, 2.5)
            .fillColor(COLORS.primary)
            .fill()
            .restore();

        doc
            .font(FONTS.regular)
            .fontSize(10)
            .fillColor(COLORS.text)
            .text(line, MARGIN_LEFT + 28, iy, {
                width:   textW,
                lineGap: 2,
            });

        iy += lineHeights[idx] + 6;
    });

    // ── 6. Footer (Guaranteed No Overlap) ───────────────────
    drawFooter(doc, 2);
}