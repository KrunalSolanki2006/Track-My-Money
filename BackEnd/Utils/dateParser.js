// ============================================================
// dateParser.js
// Converts relative date strings (from LLM) to JS Date objects.
// Extended to handle month names, month+year combos, and
// common natural language expressions.
// ============================================================

// Month name → 0-indexed month number
const MONTH_MAP = {
    january: 0, jan: 0,
    february: 1, feb: 1,
    march: 2, mar: 2,
    april: 3, apr: 3,
    may: 4,
    june: 5, jun: 5,
    july: 6, jul: 6,
    august: 7, aug: 7,
    september: 8, sep: 8, sept: 8,
    october: 9, oct: 9,
    november: 10, nov: 10,
    december: 11, dec: 11,
};

/**
 * Parse a relative or descriptive date string into a JS Date.
 * @param {string|null} dateText
 * @returns {Date}
 */
export const parseRelativeDate = (dateText) => {

    const today = new Date();

    if (!dateText) return today;

    const text = dateText.toLowerCase().trim();

    // -------------------------------------------------------
    // Simple relative
    // -------------------------------------------------------
    if (text === "today") return new Date();

    if (text === "yesterday") {
        const d = new Date();
        d.setDate(d.getDate() - 1);
        return d;
    }

    if (text === "tomorrow") {
        const d = new Date();
        d.setDate(d.getDate() + 1);
        return d;
    }

    // -------------------------------------------------------
    // "N days ago"
    // -------------------------------------------------------
    const daysAgoMatch = text.match(/^(\d+)\s+days?\s+ago$/);
    if (daysAgoMatch) {
        const d = new Date();
        d.setDate(d.getDate() - Number(daysAgoMatch[1]));
        return d;
    }

    // -------------------------------------------------------
    // "N weeks ago"
    // -------------------------------------------------------
    const weeksAgoMatch = text.match(/^(\d+)\s+weeks?\s+ago$/);
    if (weeksAgoMatch) {
        const d = new Date();
        d.setDate(d.getDate() - Number(weeksAgoMatch[1]) * 7);
        return d;
    }

    // -------------------------------------------------------
    // "last week"
    // -------------------------------------------------------
    if (text === "last week") {
        const d = new Date();
        d.setDate(d.getDate() - 7);
        return d;
    }

    // -------------------------------------------------------
    // Month name only: "january", "march"
    // (assumes current year)
    // -------------------------------------------------------
    if (MONTH_MAP[text] !== undefined) {
        const d = new Date(today.getFullYear(), MONTH_MAP[text], 1);
        return d;
    }

    // -------------------------------------------------------
    // "Month YYYY": "january 2024", "march 2025"
    // -------------------------------------------------------
    const monthYearMatch = text.match(/^([a-z]+)\s+(\d{4})$/);
    if (monthYearMatch) {
        const monthName = monthYearMatch[1];
        const year = Number(monthYearMatch[2]);
        if (MONTH_MAP[monthName] !== undefined) {
            return new Date(year, MONTH_MAP[monthName], 1);
        }
    }

    // -------------------------------------------------------
    // ISO date string "YYYY-MM-DD"
    // -------------------------------------------------------
    const isoMatch = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (isoMatch) {
        return new Date(
            Number(isoMatch[1]),
            Number(isoMatch[2]) - 1,
            Number(isoMatch[3])
        );
    }

    // -------------------------------------------------------
    // DD/MM/YYYY or MM/DD/YYYY
    // -------------------------------------------------------
    const slashMatch = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (slashMatch) {
        // Treat as DD/MM/YYYY
        return new Date(
            Number(slashMatch[3]),
            Number(slashMatch[2]) - 1,
            Number(slashMatch[1])
        );
    }

    // -------------------------------------------------------
    // Fallback: return today
    // -------------------------------------------------------
    return new Date();
};