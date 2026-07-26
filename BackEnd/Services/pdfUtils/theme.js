// Services/pdfUtils/theme.js
// ============================================================
// PDF Design Tokens — Professional Fintech Palette
// AI Expense Tracker Brand: Soft Light Warm Tint (#6B4F4F / #836565)
// Headings & Body: Professional Dark Slate (#0F172A / #1E293B)
// Secondary: #64748B  |  Muted: #94A3B8
// ============================================================

export const COLORS = {
    // ── AI Expense Tracker Brand Accent (Soft Light Warm Tint) ──
    primary:        "#6B4F4F",   // Soft Light Warm Tint for AI Expense Tracker brand text
    primaryDark:    "#4A3535",   // Darker Warm Tint
    primaryLight:   "#F5EDED",   // Soft Warm Background Tint
    primaryBorder:  "#D4C3C3",   // Subtle Warm Border

    // ── Preserved Dedicated Controls ───────────────────────────
    tableHeader:    "#2563EB",   // Primary Blue Header Fill (#2563EB)
    tableHeaderText:"#FFFFFF",   // White Text on Blue Header
    progressFill:   "#2563EB",   // Primary Blue Progress Bar Fill (#2563EB)
    progressTrack:  "#E2E8F0",   // Track Gray

    // ── Status Colors ───────────────────────────────────────
    success:        "#16A34A",   // Green (Savings / Strengths)
    successLight:   "#DCFCE7",   // Light Green Tint
    warning:        "#D97706",   // Amber (Caution)
    warningLight:   "#FEF3C7",   // Light Amber Tint
    danger:         "#DC2626",   // Red (Concerns / Increase)
    dangerLight:    "#FEE2E2",   // Light Red Tint

    // ── Professional Typography Hierarchy ───────────────────
    title:          "#0F172A",   // Deep Slate Black for Section Headings
    text:           "#1E293B",   // Slate Dark for Crisp Body Text
    textSecondary:  "#64748B",   // Slate Gray for Labels & Subtext
    muted:          "#94A3B8",   // Light Gray for Captions & Footer
    white:          "#FFFFFF",   // Pure White

    // ── Surfaces & Borders ──────────────────────────────────
    pageBg:         "#F8FAFC",   // Clean Off-White Page Canvas
    sectionBg:      "#F8FAFC",   // Section Container Background
    cardBg:         "#FFFFFF",   // White Card Surface
    border:         "#E2E8F0",   // Subtle Border Color
    borderLight:    "#F1F5F9",   // Divider Line Color
    tableStripe:    "#F8FAFC",   // Table Alternating Row Stripe
    tableRowBorder: "#E2E8F0",   // Table Row Separator

    // ── Category Doughnut Chart Colors ───────────────────────
    catBlue:        "#2563EB",
    catFood:        "#F97316",
    catTeal:        "#14B8A6",
    catPurple:      "#8B5CF6",
    catPink:        "#EC4899",
    catRed:         "#EF4444",
    catCyan:        "#06B6D4",
    catIndigo:      "#6366F1",
    catGreen:       "#16A34A",
};

export const FONTS = {
    regular:    "Helvetica",
    bold:       "Helvetica-Bold",
    italic:     "Helvetica-Oblique",
    boldItalic: "Helvetica-BoldOblique",
};

export const RADIUS = {
    xs:  3,
    sm:  6,
    md:  8,
    lg:  12,
    xl:  16,
};

export const TABLE = {
    headerHeight: 28,
    rowHeight:    34,
    padding:       8,
};

export const FONT_SIZE = {
    reportTitle:    30,
    pageTitle:      20,
    sectionTitle:   18,
    cardTitle:      11,
    cardValue:      22,
    tableHeader:    11,
    body:           12,
    label:          10,
    caption:         9,
    footer:          8,
    hugeScore:      40,
};

export const PAGE = {
    width:        595.28,
    height:       841.89,
    marginX:       40,
    marginTop:     40,
    marginBottom:  40,
};

export const SPACING = {
    margin:       40,
    sectionGap:   28,
    cardGap:      18,
    cardPadding:  18,
    paragraphGap: 10,
    rowHeight:    34,
};

export const CARD = {
    radius:       8,
    borderWidth:  0.75,
    padding:      18,
};

export default {
    COLORS,
    FONTS,
    FONT_SIZE,
    PAGE,
    SPACING,
    CARD,
    RADIUS,
    TABLE,
};