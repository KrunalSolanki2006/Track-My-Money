// ============================================================
// dateRangeResolver.js
// Converts timePeriod object → { startDate, endDate }
//
// timePeriod shapes:
//   { type: "current_month" }
//   { type: "last_month" }
//   { type: "specific_month", month: 1-12, year: YYYY }
//   { type: "current_year" }
//   { type: "specific_year", year: YYYY }
// ============================================================

/**
 * Resolve a timePeriod object into concrete Date boundaries.
 * @param {Object|null} timePeriod
 * @returns {{ startDate: Date, endDate: Date, label: string }}
 */
export const resolveDateRange = (timePeriod) => {

    const now = new Date();

    // -------------------------------------------------------
    // Fallback: current month
    // -------------------------------------------------------
    if (!timePeriod || timePeriod.type === "current_month") {
        return buildMonthRange(now.getFullYear(), now.getMonth());
    }

    // -------------------------------------------------------
    // Last month
    // -------------------------------------------------------
    if (timePeriod.type === "last_month") {
        const d = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        return buildMonthRange(d.getFullYear(), d.getMonth());
    }

    // -------------------------------------------------------
    // Specific month: { month: 1-12, year: YYYY }
    // -------------------------------------------------------
    if (timePeriod.type === "specific_month") {
        const m = Number(timePeriod.month) - 1; // 0-indexed
        const y = Number(timePeriod.year) || now.getFullYear();
        return buildMonthRange(y, m);
    }

    // -------------------------------------------------------
    // Current year
    // -------------------------------------------------------
    if (timePeriod.type === "current_year") {
        return buildYearRange(now.getFullYear());
    }

    // -------------------------------------------------------
    // Specific year: { year: YYYY }
    // -------------------------------------------------------
    if (timePeriod.type === "specific_year") {
        return buildYearRange(Number(timePeriod.year));
    }

    // -------------------------------------------------------
    // Default fallback
    // -------------------------------------------------------
    return buildMonthRange(now.getFullYear(), now.getMonth());
};


// ============================================================
// Build month range  (0-indexed month)
// ============================================================

const buildMonthRange = (year, month) => {

    const startDate = new Date(year, month, 1, 0, 0, 0, 0);

    const endDate = new Date(year, month + 1, 0, 23, 59, 59, 999);

    const label = startDate.toLocaleString("en-IN", {
        month: "long",
        year: "numeric",
    });

    return { startDate, endDate, label };
};


// ============================================================
// Build year range
// ============================================================

const buildYearRange = (year) => {

    const startDate = new Date(year, 0, 1, 0, 0, 0, 0);

    const endDate = new Date(year, 11, 31, 23, 59, 59, 999);

    const label = String(year);

    return { startDate, endDate, label };
};


// ============================================================
// Utility: get previous month range from a dateRange
// Used by compareMonths to compare specified month vs its prev
// ============================================================

export const getPreviousMonthRange = (dateRange) => {

    const start = new Date(dateRange.startDate);

    const prevMonth = new Date(start.getFullYear(), start.getMonth() - 1, 1);

    return buildMonthRange(prevMonth.getFullYear(), prevMonth.getMonth());
};
