// Services/pdfUtils/formatter.js

/**
 * ₹12,540.50
 */
export function formatCurrency(amount = 0) {

    return `₹${Number(amount).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;

}

/**
 * 78%
 */
export function formatPercentage(value = 0) {

    return `${Number(value).toFixed(1)}%`;

}

/**
 * 25 Jul 2026
 */
export function formatDate(date) {

    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {

        day: "2-digit",
        month: "short",
        year: "numeric",

    });

}

/**
 * July 2026
 */
export function formatMonth(date) {

    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {

        month: "long",
        year: "numeric",

    });

}

/**
 * 1,254
 */
export function formatNumber(value = 0) {

    return Number(value).toLocaleString("en-IN");

}

/**
 * 4.8
 */
export function formatRating(value = 0) {

    return Number(value).toFixed(1);

}

/**
 * ₹120
 */
export function shortCurrency(amount = 0) {

    return `₹${Math.round(amount).toLocaleString("en-IN")}`;

}

export default {

    formatCurrency,
    formatPercentage,
    formatDate,
    formatMonth,
    formatNumber,
    formatRating,
    shortCurrency,

};