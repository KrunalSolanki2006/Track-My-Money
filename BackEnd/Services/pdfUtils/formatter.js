// Services/pdfUtils/formatter.js
// ============================================================
// Pure formatting utility functions — no PDFKit dependencies.
// Currency symbol uses "Rs. " to render crisp, clean text in
// standard Helvetica without PDFKit glyph corruption (e.g. ¹).
// ============================================================

/**
 * Format a number as Rupee currency string.
 * Example: 12540.5 → "Rs. 12,540.50"
 */
export function formatCurrency(amount = 0) {
    const num = Number(amount) || 0;
    return `Rs. ${num.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

/**
 * Format a number as a percentage string with 1 decimal.
 * Example: 34.567 → "34.6%"
 */
export function formatPercentage(value = 0) {
    return `${Number(value).toFixed(1)}%`;
}

/**
 * Format a date value to readable "DD Mon YYYY".
 * Example: "2026-07-25" → "25 Jul 2026"
 */
export function formatDate(date) {
    if (!date) return "-";
    try {
        const d = new Date(date);
        if (isNaN(d.getTime())) return "-";
        return d.toLocaleDateString("en-IN", {
            day:   "2-digit",
            month: "short",
            year:  "numeric",
        });
    } catch {
        return "-";
    }
}

/**
 * Format a date as "Month YYYY".
 * Example: new Date() → "July 2026"
 */
export function formatMonth(date) {
    if (!date) return "-";
    try {
        const d = new Date(date);
        if (isNaN(d.getTime())) return "-";
        return d.toLocaleDateString("en-IN", {
            month: "long",
            year:  "numeric",
        });
    } catch {
        return "-";
    }
}

/**
 * Format a number with Indian locale separators.
 * Example: 125400 → "1,25,400"
 */
export function formatNumber(value = 0) {
    return Number(value).toLocaleString("en-IN");
}

/**
 * Format a decimal to specified decimal places.
 */
export function formatDecimal(value = 0, decimals = 1) {
    return Number(value).toFixed(decimals);
}

/**
 * Compact Rupee currency format without decimal points.
 * Example: 12540.5 → "Rs. 12,541"
 */
export function shortCurrency(amount = 0) {
    return `Rs. ${Math.round(Number(amount) || 0).toLocaleString("en-IN")}`;
}

/**
 * Clamp text to a maximum character length.
 */
export function clampText(text = "", maxLen = 20) {
    const str = String(text);
    if (str.length <= maxLen) return str;
    return str.slice(0, maxLen - 1) + "…";
}

/**
 * Format percentage change with arrow indicator.
 * Example: 12.5 → "+12.5%"
 */
export function formatChange(percentage = 0) {
    const num = Number(percentage) || 0;
    const sign = num >= 0 ? "+" : "";
    return `${sign}${num.toFixed(1)}%`;
}

/* ==========================================================
   DEFAULT EXPORT
========================================================== */

export default {
    formatCurrency,
    formatPercentage,
    formatDate,
    formatMonth,
    formatNumber,
    formatDecimal,
    shortCurrency,
    clampText,
    formatChange,
};