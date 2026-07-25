// Services/pdfSections/page3.js

import drawHeader from "../pdfUtils/header.js";
import drawFooter from "../pdfUtils/footer.js";

import { drawCard } from "../pdfUtils/card.js";

import {
    drawHeading,
    drawBody,
    drawMuted,
    drawKPIValue
} from "../pdfUtils/styles.js";

import {
    MARGIN_LEFT,
    CONTENT_WIDTH,
    PAGE_WIDTH,
    GRID,
    GAP_X
} from "../pdfUtils/layout.js";

import {
    formatDate
} from "../pdfUtils/formatter.js";

import { COLORS } from "../pdfUtils/theme.js";

export default function generatePage3(doc, reportData) {

    drawHeader(doc, {
        title: "Financial Review & Recommendations",
        pageNumber: 3,
        month: reportData.month,
        userName: reportData.userName
    });

    let y = 120;

    /* =====================================================
                OVERALL FINANCIAL REVIEW
    ===================================================== */

    drawHeading(doc, "Overall Financial Review", MARGIN_LEFT, y);

    y += 22;

    const reviewCardHeight = 140;

    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, reviewCardHeight);

    drawBody(
        doc,
        reportData.overallReview ||
            "Your expenses remained under control during this month with balanced spending across essential categories. Continued discipline in the coming month should further strengthen your overall financial position.",
        MARGIN_LEFT + 22,
        y + 22,
        {
            width: CONTENT_WIDTH - 44,
            align: "justify",
            lineGap: 4
        }
    );

    y += reviewCardHeight + 28;

    /* =====================================================
                FINANCIAL ASSESSMENT
    ===================================================== */

    drawHeading(doc, "Financial Assessment", MARGIN_LEFT, y);

    y += 22;

    const assessmentCardHeight = 190;
    const cardWidth = GRID.TWO_COLUMNS.width;
    const rightX = MARGIN_LEFT + cardWidth + GAP_X;

    /* -------------------- Strengths -------------------- */

    drawCard(doc, MARGIN_LEFT, y, cardWidth, assessmentCardHeight);

    drawHeading(doc, "Financial Strengths", MARGIN_LEFT + 20, y + 18);

    let sy = y + 52;

    const strengths = (reportData.strengths || []).slice(0, 5);

    strengths.forEach(item => {

        drawBody(
            doc,
            `•  ${item}`,
            MARGIN_LEFT + 22,
            sy,
            { width: cardWidth - 44 }
        );

        sy += 27;
    });

    /* -------------------- Concerns -------------------- */

    drawCard(doc, rightX, y, cardWidth, assessmentCardHeight);

    drawHeading(doc, "Areas of Concern", rightX + 20, y + 18);

    let cy = y + 52;

    const concerns = (reportData.concerns || []).slice(0, 5);

    concerns.forEach(item => {

        drawBody(
            doc,
            `•  ${item}`,
            rightX + 22,
            cy,
            { width: cardWidth - 44 }
        );

        cy += 27;
    });

    y += assessmentCardHeight + 28;

    /* =====================================================
                PERSONALIZED RECOMMENDATIONS
    ===================================================== */

    drawHeading(doc, "Personalized Recommendations", MARGIN_LEFT, y);

    y += 22;

    const recommendations = (reportData.recommendations || []).slice(0, 5);
    const recommendationsCardHeight = 30 + recommendations.length * 26;

    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, recommendationsCardHeight);

    let ry = y + 22;

    recommendations.forEach(item => {

        drawBody(
            doc,
            `•  ${item}`,
            MARGIN_LEFT + 22,
            ry,
            { width: CONTENT_WIDTH - 44 }
        );

        ry += 26;
    });

    y += recommendationsCardHeight + 28;

    /* =====================================================
                FINANCIAL GOALS
    ===================================================== */

    drawHeading(doc, "Financial Goals For Next Month", MARGIN_LEFT, y);

    y += 22;

    const goals = (reportData.goals || []).slice(0, 4);
    const goalsCardHeight = 30 + goals.length * 26;

    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, goalsCardHeight);

    let gy = y + 22;

    goals.forEach(goal => {

        drawBody(
            doc,
            `☐  ${goal}`,
            MARGIN_LEFT + 22,
            gy,
            { width: CONTENT_WIDTH - 44 }
        );

        gy += 26;
    });

    y += goalsCardHeight + 28;

    /* =====================================================
                FINANCIAL HEALTH SCORE
    ===================================================== */

    const healthCardHeight = 150;

    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, healthCardHeight);

    const score = reportData.healthScore || 0;

    let status = "Excellent";
    let statusColor = COLORS.success;
    let explanation =
        "This score reflects consistently disciplined spending, timely tracking, and a well-balanced budget across categories.";

    if (score < 80) {
        status = "Good";
        statusColor = COLORS.warning;
        explanation =
            "This score reflects generally sound financial habits, with some categories that could benefit from closer attention.";
    }

    if (score < 60) {
        status = "Needs Improvement";
        statusColor = COLORS.danger;
        explanation =
            "This score suggests spending patterns that may need adjustment to build stronger long-term financial stability.";
    }

    drawMuted(
        doc,
        "Financial Health Score",
        MARGIN_LEFT,
        y + 18,
        {
            width: CONTENT_WIDTH,
            align: "center"
        }
    );

    doc
        .font("Helvetica-Bold")
        .fontSize(34)
        .fillColor(statusColor)
        .text(
            `${score} / 100`,
            MARGIN_LEFT,
            y + 38,
            {
                width: CONTENT_WIDTH,
                align: "center"
            }
        );

    doc
        .font("Helvetica-Bold")
        .fontSize(14)
        .fillColor(statusColor)
        .text(
            status,
            MARGIN_LEFT,
            y + 78,
            {
                width: CONTENT_WIDTH,
                align: "center"
            }
        );

    doc.fillColor(COLORS.text || "#111827");

    drawBody(
        doc,
        explanation,
        MARGIN_LEFT + 40,
        y + 102,
        {
            width: CONTENT_WIDTH - 80,
            align: "center"
        }
    );

    y += healthCardHeight + 28;

    /* =====================================================
                CLOSING MESSAGE
    ===================================================== */

    const closingCardHeight = 110;

    drawCard(doc, MARGIN_LEFT, y, CONTENT_WIDTH, closingCardHeight);

    drawHeading(
        doc,
        "Thank You For Using AI Expense Tracker",
        MARGIN_LEFT + 22,
        y + 20
    );

    drawBody(
        doc,
        `Thank you, ${reportData.userName}, for trusting AI Expense Tracker with your monthly financial review. ` +
        "We encourage you to keep tracking your expenses consistently, as regular data helps build a clearer picture of your habits over time. " +
        "As more of your data is collected, future reports will become increasingly personalized and insightful, helping you make smarter financial decisions each month.",
        MARGIN_LEFT + 22,
        y + 48,
        {
            width: CONTENT_WIDTH - 44,
            align: "justify",
            lineGap: 4
        }
    );

    y += closingCardHeight + 25;

    /* =====================================================
                REPORT INFO
    ===================================================== */

    drawMuted(
        doc,
        `Prepared For : ${reportData.userName}`,
        MARGIN_LEFT,
        y
    );

    drawMuted(
        doc,
        `Generated : ${formatDate(reportData.generatedAt)}`,
        PAGE_WIDTH - 180,
        y
    );

    /* =====================================================
                FOOTER
    ===================================================== */

    drawFooter(doc, 3);
}