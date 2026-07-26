// Services/pdfSections/page3.js
// ============================================================
// PAGE 3 — Review, Recommendations & Hero Health Score
// Features: Dynamic multi-line height bullet calculation,
// checklist style □ for Goals, HERO health score
// ============================================================

import path from "path";
import { fileURLToPath } from "url";
import drawHeader from "../pdfUtils/header.js";
import drawFooter from "../pdfUtils/footer.js";
import { drawCard, drawAccentCard } from "../pdfUtils/card.js";
import { drawSectionLabel } from "../pdfUtils/section.js";
import { drawBulletList, drawGoalList, drawNumberedList } from "../pdfUtils/list.js";
import {
    drawHeading,
    drawCaption,
} from "../pdfUtils/styles.js";
import {
    MARGIN_LEFT,
    CONTENT_WIDTH,
    GAP_SECTION,
    GRID,
    COL_RIGHT,
} from "../pdfUtils/layout.js";
import { COLORS, FONTS } from "../pdfUtils/theme.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);
const LOGO_PATH  = path.resolve(__dirname, "../../Assets/appicon.png");

function safeStr(val, fallback = "-") {
    return (val != null && String(val).trim() !== "") ? String(val) : fallback;
}

function safeArr(val) {
    return Array.isArray(val) ? val : [];
}

export default function generatePage3(doc, reportData) {

    // ── 1. Header ───────────────────────────────────────────
    const yStart = drawHeader(doc, {
        reportTitle: "Review & Recommendations",
        userName:    safeStr(reportData.userName),
        month:       safeStr(reportData.month),
        generatedAt: safeStr(reportData.generatedAt),
        pageNumber:  3,
    });

    let y = yStart; // ~91

    const isNoData = !reportData.totalTransactions || reportData.totalTransactions === 0;

    // ── 2. Strengths & Concerns (Dynamic Height 2-Column) ───
    const halfW = GRID.TWO.width; // ~248.64
    const textW = halfW - 28;

    const strengths = isNoData
        ? ["Account created & ready for logging"]
        : safeArr(reportData.strengths).slice(0, 3);

    const concerns = isNoData
        ? ["No transaction activity recorded yet"]
        : safeArr(reportData.concerns).slice(0, 3);

    // Measure exact heights needed for strengths and concerns text
    doc.font(FONTS.regular).fontSize(10);

    const strHeights = strengths.map(s => doc.heightOfString(s, { width: textW, lineGap: 2 }));
    const conHeights = concerns.map(c => doc.heightOfString(c, { width: textW, lineGap: 2 }));

    const totalStrH = strHeights.reduce((a, b) => a + b, 0) + (strengths.length - 1) * 8;
    const totalConH = conHeights.reduce((a, b) => a + b, 0) + (concerns.length - 1) * 8;

    const assessH = Math.max(125, Math.max(totalStrH, totalConH) + 36);

    // Left Column: Financial Strengths (Green Accent Border #22C55E)
    drawAccentCard(doc, MARGIN_LEFT, y, halfW, assessH, COLORS.success);
    drawHeading(doc, "Financial Strengths", MARGIN_LEFT + 14, y + 10, COLORS.success);

    if (strengths.length > 0) {
        drawBulletList(doc, strengths, MARGIN_LEFT + 14, y + 30, {
            width:       halfW - 28,
            itemGap:     8,
            bulletColor: COLORS.success,
            fontSize:    10,
        });
    } else {
        drawCaption(doc, "No specific strengths logged for this period.", MARGIN_LEFT + 14, y + 30);
    }

    // Right Column: Areas of Concern (Red Accent Border #EF4444)
    const rightX = COL_RIGHT;
    drawAccentCard(doc, rightX, y, halfW, assessH, COLORS.danger);
    drawHeading(doc, "Areas of Concern", rightX + 14, y + 10, COLORS.danger);

    if (concerns.length > 0) {
        drawBulletList(doc, concerns, rightX + 14, y + 30, {
            width:       halfW - 28,
            itemGap:     8,
            bulletColor: COLORS.danger,
            fontSize:    10,
        });
    } else {
        drawCaption(doc, "No areas of concern identified.", rightX + 14, y + 30);
    }

    y += assessH + 18; // ~234

    // ── 3. Personalized Recommendations (Blue Bordered Card) ─
    drawSectionLabel(doc, "Personalized Recommendations", MARGIN_LEFT, y);
    y += 22;

    const recommendations = isNoData
        ? [
            "Start logging daily transactions to build personalized analytics",
            "Set up category budget thresholds for major spending areas",
            "Review monthly reports regularly to improve financial health",
          ]
        : safeArr(reportData.recommendations).slice(0, 4);

    const recW = CONTENT_WIDTH - 32;
    doc.font(FONTS.regular).fontSize(10);
    const recHeights = recommendations.map(r => doc.heightOfString(r, { width: recW, lineGap: 2 }));
    const totalRecH = recHeights.reduce((a, b) => a + b, 0) + (recommendations.length - 1) * 8;
    const recH = Math.max(54, totalRecH + 24);

    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, recH, {
        borderColor: COLORS.primary,
        shadow: true,
    });

    drawNumberedList(doc, recommendations, MARGIN_LEFT + 16, y + 12, {
        width:    CONTENT_WIDTH - 32,
        itemGap:  8,
        fontSize: 10,
    });

    y += recH + 18;

    // ── 4. Goals for Next Month (Checklist Style □) ────────
    drawSectionLabel(doc, "Actionable Goals", MARGIN_LEFT, y);
    y += 22;

    const goals = safeArr(reportData.goals).length > 0
        ? safeArr(reportData.goals).slice(0, 4)
        : [
            "Reduce Food & Dining expense by 10%",
            "Increase monthly savings allocation",
            "Track daily budget consistency",
            "Spend less on discretionary dining out",
          ];

    const goalW = CONTENT_WIDTH - 32;
    doc.font(FONTS.regular).fontSize(10);
    const goalHeights = goals.map(g => doc.heightOfString(g, { width: goalW, lineGap: 2 }));
    const totalGoalH = goalHeights.reduce((a, b) => a + b, 0) + (goals.length - 1) * 8;
    const goalH = Math.max(54, totalGoalH + 24);

    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, goalH, { shadow: true });

    drawGoalList(doc, goals, MARGIN_LEFT + 16, y + 12, {
        width:    CONTENT_WIDTH - 32,
        itemGap:  8,
        fontSize: 10,
    });

    y += goalH + 18;

    // ── 5. HERO Financial Health Score ─────────────────────
    const heroH = 108;
    const score = isNoData ? 100 : Number(reportData.healthScore) || 0;

    let statusText = "Good Standing";
    let statusColor = COLORS.primary;
    let explanation = "Your score reflects sound spending control with room for budget optimization.";

    if (score >= 80) {
        statusText  = "Excellent";
        statusColor = COLORS.success;
        explanation = "Outstanding financial discipline! You are maintaining optimal category control and budget adherence.";
    } else if (score >= 60) {
        statusText  = "Good";
        statusColor = COLORS.warning;
        explanation = "Balanced spending habits. Focus on reducing peak category expenses to achieve an optimal score.";
    } else {
        statusText  = "Needs Improvement";
        statusColor = COLORS.danger;
        explanation = "Spending exceeded target parameters. Implementing recommended budget caps will restore optimal health.";
    }

    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, heroH, { shadow: true });

    // Section Label (Centered)
    doc
        .font(FONTS.bold)
        .fontSize(11)
        .fillColor(COLORS.textSecondary)
        .text("FINANCIAL HEALTH SCORE", MARGIN_LEFT, y + 10, {
            width: CONTENT_WIDTH,
            align: "center",
        });

    // Score (Hero 36px Bold)
    doc
        .font(FONTS.bold)
        .fontSize(36)
        .fillColor(statusColor)
        .text(`${score} / 100`, MARGIN_LEFT, y + 26, {
            width: CONTENT_WIDTH,
            align: "center",
            lineBreak: false,
        });

    // Status Badge (Centered)
    const badgeW = 120;
    const badgeX = MARGIN_LEFT + (CONTENT_WIDTH - badgeW) / 2;
    const badgeY = y + 66;

    doc
        .save()
        .roundedRect(badgeX, badgeY, badgeW, 18, 9)
        .fillColor(statusColor)
        .fill()
        .restore();

    doc
        .font(FONTS.bold)
        .fontSize(9)
        .fillColor(COLORS.white)
        .text(statusText, badgeX, badgeY + 4, {
            width: badgeW,
            align: "center",
        });

    // Short Explanation underneath
    doc
        .font(FONTS.regular)
        .fontSize(9)
        .fillColor(COLORS.textSecondary)
        .text(explanation, MARGIN_LEFT + 20, y + 90, {
            width:     CONTENT_WIDTH - 40,
            align:     "center",
            lineBreak: false,
            ellipsis:  true,
        });

    y += heroH + 14;

    // ── 6. Thank You Section (Centered, Logo, Professional Message) ──
    const thankY = y + 2;
    const thankLogoSize = 24;

    try {
        doc.image(LOGO_PATH, MARGIN_LEFT + (CONTENT_WIDTH - thankLogoSize) / 2, thankY, {
            fit: [thankLogoSize, thankLogoSize],
            align: "center",
        });
    } catch (_) {}

    doc
        .font(FONTS.bold)
        .fontSize(12)
        .fillColor(COLORS.title)
        .text(`Thank You, ${safeStr(reportData.userName, "User")}!`, MARGIN_LEFT, thankY + 28, {
            width: CONTENT_WIDTH,
            align: "center",
        });

    doc
        .font(FONTS.regular)
        .fontSize(9.5)
        .fillColor(COLORS.textSecondary)
        .text(
            "Thank you for choosing AI Expense Tracker. Regular tracking empowers smarter financial decisions. " +
            "Log your transactions consistently to continue optimizing your monthly budget performance.",
            MARGIN_LEFT + 30, thankY + 44,
            {
                width:     CONTENT_WIDTH - 60,
                align:     "center",
                lineGap:   2,
                lineBreak: false,
            }
        );

    // ── 7. Footer ───────────────────────────────────────────
    drawFooter(doc, 3);
}