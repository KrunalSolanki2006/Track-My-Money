// Services/pdfUtils/header.js
// ============================================================
// Page Header Component — Exact User Specification
// App Name "AI Expense Tracker": Soft Light Warm Tint (#6B4F4F)
// Titles & Details: Professional Dark Slate (#0F172A / #64748B)
// ============================================================

import path from "path";
import { fileURLToPath } from "url";
import { COLORS, FONTS } from "./theme.js";
import { PAGE_WIDTH, MARGIN_LEFT, CONTENT_WIDTH } from "./layout.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);
const LOGO_PATH  = path.resolve(__dirname, "../../Assets/appicon.png");

export default function drawHeader(doc, opts = {}) {
    const {
        reportTitle = "Monthly Financial Report",
        userName    = "",
        month       = "",
        generatedAt = "",
        pageNumber  = 1,
    } = opts;

    const startY = 25;
    const logoSize = 34;
    const rightX = PAGE_WIDTH - MARGIN_LEFT;

    // ── 1. Logo (Left) ─────────────────────────────────────
    try {
        doc.image(LOGO_PATH, MARGIN_LEFT, startY, {
            fit: [logoSize, logoSize],
            align: "center",
            valign: "center",
        });
    } catch (_) {
        doc
            .save()
            .circle(MARGIN_LEFT + logoSize / 2, startY + logoSize / 2, logoSize / 2)
            .fillColor(COLORS.primary)
            .fill()
            .restore();
    }

    // ── 2. App Name & Title (Left, beside logo) ────────────
    const textStartX = MARGIN_LEFT + logoSize + 12;

    // App Name in Soft Light Warm Tint (#6B4F4F)
    doc
        .font(FONTS.bold)
        .fontSize(14)
        .fillColor(COLORS.primary) // Soft Light Warm Tint #6B4F4F
        .text("AI Expense Tracker", textStartX, startY);

    // Report Title in Deep Slate Black (#0F172A)
    doc
        .font(FONTS.bold)
        .fontSize(12)
        .fillColor(COLORS.title) // #0F172A
        .text(reportTitle, textStartX, startY + 18);

    // Prepared for in Slate Gray (#64748B)
    doc
        .font(FONTS.regular)
        .fontSize(9)
        .fillColor(COLORS.textSecondary) // #64748B
        .text(`Prepared for: ${userName || "User"}`, textStartX, startY + 33);

    // ── 3. Meta Details (Right) ────────────────────────────
    if (month) {
        doc
            .font(FONTS.bold)
            .fontSize(10)
            .fillColor(COLORS.title)
            .text(month, 0, startY + 2, {
                width: rightX,
                align: "right",
            });
    }

    if (generatedAt) {
        doc
            .font(FONTS.regular)
            .fontSize(9)
            .fillColor(COLORS.textSecondary)
            .text(`Generated: ${generatedAt}`, 0, startY + 16, {
                width: rightX,
                align: "right",
            });
    }

    // Page Number in Slate Gray (#64748B)
    doc
        .font(FONTS.bold)
        .fontSize(9)
        .fillColor(COLORS.textSecondary) // #64748B
        .text(`Page ${pageNumber} of 3`, 0, startY + 30, {
            width: rightX,
            align: "right",
        });

    // ── 4. Thin Divider Below Header ───────────────────────
    const dividerY = startY + 48;
    doc
        .save()
        .moveTo(MARGIN_LEFT, dividerY)
        .lineTo(MARGIN_LEFT + CONTENT_WIDTH, dividerY)
        .strokeColor(COLORS.border) // #E2E8F0
        .lineWidth(0.75)
        .stroke()
        .restore();

    return dividerY + 18; // Returns Y start position for page body (~91)
}