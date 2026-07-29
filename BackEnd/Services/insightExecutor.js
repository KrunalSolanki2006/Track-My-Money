import {
    compareMonths,
    compareTwoMonths,
    getDailyTrend
} from "./insightService.js";

import { resolveDateRange } from "../Utils/dateRangeResolver.js";

// ============================================================
// Helpers
// ============================================================

const fmt     = (n)    => Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 });
const safePct = (p, t) => t > 0 ? ((p / t) * 100).toFixed(1) : null;

// Safe percentage change — never returns Infinity or NaN
const safeChangePct = (oldVal, newVal) => {
    if (oldVal === 0 && newVal === 0) return 0;
    if (oldVal === 0) return null;               // new category
    return ((newVal - oldVal) / oldVal) * 100;
};

// Build previous month range from a dateRange
const getPrevMonthRange = (dateRange) => {
    const start = new Date(dateRange.startDate);
    const prevStart = new Date(start.getFullYear(), start.getMonth() - 1, 1);
    const prevEnd   = new Date(start.getFullYear(), start.getMonth(), 0, 23, 59, 59, 999);
    const prevLabel = prevStart.toLocaleString("en-IN", { month: "long", year: "numeric" });
    return { startDate: prevStart, endDate: prevEnd, label: prevLabel };
};

// ============================================================
// Helper: Build month range from { month, year } object
// ============================================================

const buildMonthRangeFromParts = (monthObj) => {
    const m         = Number(monthObj.month) - 1;
    const y         = Number(monthObj.year) || new Date().getFullYear();
    const startDate = new Date(y, m, 1, 0, 0, 0, 0);
    const endDate   = new Date(y, m + 1, 0, 23, 59, 59, 999);
    const label     = startDate.toLocaleString("en-IN", { month: "long", year: "numeric" });
    return { startDate, endDate, label };
};

// ============================================================
// Build rich comparison message from compareTwoMonths result
// ============================================================

const buildComparisonMessage = (result) => {

    const { period1, period2, difference, percentage, categoryChanges = [] } = result;

    const arrow   = difference >= 0 ? "▲" : "▼";
    const sign    = difference >= 0 ? "+" : "";
    const absDiff = Math.abs(difference);
    const absPct  = Math.abs(percentage || 0).toFixed(1);
    const dir     = difference >= 0 ? "increased" : "decreased";

    // ── Category comparison table ──────────────────────────────
    const sorted = [...categoryChanges].sort((a, b) => Math.max(b.period1, b.period2) - Math.max(a.period1, a.period2));

    const catRows = sorted.map(c => {
        const isNew     = c.period1 === 0 && c.period2 > 0;
        const isRemoved = c.period1 > 0  && c.period2 === 0;
        const pct       = safeChangePct(c.period1, c.period2);

        if (isNew) {
            return `| ${c.category} | — | ₹${fmt(c.period2)} | 🆕 New this month |`;
        }
        if (isRemoved) {
            return `| ${c.category} | ₹${fmt(c.period1)} | — | Removed this month |`;
        }

        const pctStr  = pct !== null ? `${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%` : "";
        const trendIc = c.delta >= 0 ? "▲" : "▼";

        return `| ${c.category} | ₹${fmt(c.period1)} | ₹${fmt(c.period2)} | ${trendIc} ${c.delta >= 0 ? "+" : ""}₹${fmt(Math.abs(c.delta))} (${pctStr}) |`;
    }).join("\n");

    // ── AI Insights ───────────────────────────────────────────
    const existing   = categoryChanges.filter(c => c.period1 > 0 && c.period2 > 0);
    const newCats    = categoryChanges.filter(c => c.period1 === 0 && c.period2 > 0);
    const removedCats = categoryChanges.filter(c => c.period1 > 0 && c.period2 === 0);

    const topGrowing  = [...existing].sort((a, b) => b.delta - a.delta).slice(0, 2);
    const topDeclined = [...existing].sort((a, b) => a.delta - b.delta).slice(0, 2);

    const insights = [];

    if (difference !== 0) {
        insights.push(`Overall spending **${dir}** by ₹${fmt(absDiff)} (${absPct}%) compared to ${period1.label}.`);
    } else {
        insights.push(`Spending remained the same as ${period1.label}.`);
    }

    topGrowing.filter(c => c.delta > 0).forEach(c => {
        const p = safeChangePct(c.period1, c.period2);
        insights.push(`**${c.category}** grew fastest — up ₹${fmt(c.delta)} (${p !== null ? "+" + p.toFixed(1) + "%" : ""}).`);
    });

    topDeclined.filter(c => c.delta < 0).forEach(c => {
        const p = safeChangePct(c.period1, c.period2);
        insights.push(`**${c.category}** decreased by ₹${fmt(Math.abs(c.delta))} (${p !== null ? p.toFixed(1) + "%" : ""}) — great progress!`);
    });

    if (newCats.length > 0) {
        insights.push(`**New categories this month:** ${newCats.map(c => c.category).join(", ")}.`);
    }
    if (removedCats.length > 0) {
        insights.push(`**No spending this month:** ${removedCats.map(c => c.category).join(", ")}.`);
    }

    // ── Recommendations ────────────────────────────────────────
    const recs = [];

    const biggestGrowth = topGrowing[0];
    if (biggestGrowth && biggestGrowth.delta > 0) {
        const p = safeChangePct(biggestGrowth.period1, biggestGrowth.period2);
        recs.push(`**${biggestGrowth.category}** increased by ₹${fmt(biggestGrowth.delta)}${p ? " (" + p.toFixed(1) + "%)" : ""}. Consider setting a specific budget for this category next month.`);
    }

    const biggestSaving = topDeclined[0];
    if (biggestSaving && biggestSaving.delta < 0) {
        recs.push(`The reduction in **${biggestSaving.category}** (₹${fmt(Math.abs(biggestSaving.delta))}) is a positive trend. Maintain this habit.`);
    }

    if (newCats.length > 0) {
        recs.push(`New categories (${newCats.map(c => c.category).join(", ")}) appeared this month. If recurring, include them in next month's budget.`);
    }

    const insightBlock = insights.map(i => `- ${i}`).join("\n");
    const recBlock     = recs.map(r => `- ${r}`).join("\n");

    // ── Final Message ─────────────────────────────────────────
    return (
        `## 📊 Month Comparison: ${period1.label} vs ${period2.label}\n\n` +
        `| | ${period1.label} | ${period2.label} | Change |\n` +
        `|---|---|---|---|\n` +
        `| **Total Spending** | ₹${fmt(period1.total)} | ₹${fmt(period2.total)} | ${arrow} ${sign}₹${fmt(absDiff)} (${sign}${absPct}%) |\n\n` +
        `---\n\n` +
        `## 📋 Category Breakdown\n\n` +
        `| Category | ${period1.label} | ${period2.label} | Change |\n` +
        `|----------|------|------|--------|\n` +
        (catRows || "| — | — | — | No category data |") + "\n\n" +
        `---\n\n` +
        `## 💡 AI Insights\n\n` +
        (insightBlock || "- No significant pattern detected.") + "\n\n" +
        (recBlock ? `## 📌 Recommendations\n\n${recBlock}` : "")
    );
};

// ============================================================
// executeInsightAction
// ============================================================

export const executeInsightAction = async (action, userId) => {

    switch (action.type) {

        // ======================================================
        // COMPARE_MONTHS
        // ======================================================

        case "COMPARE_MONTHS": {

            try {

                // Explicit two-month compare
                if (action.month1 && action.month2) {

                    const range1 = buildMonthRangeFromParts(action.month1);
                    const range2 = buildMonthRangeFromParts(action.month2);
                    const result = await compareTwoMonths(userId, range1, range2);

                    return {
                        success: true,
                        action:  "COMPARE_MONTHS",
                        message: buildComparisonMessage(result),
                        data:    result
                    };
                }

                // Default: current month vs previous month
                const dateRange  = resolveDateRange(action.timePeriod || null);
                const prevRange  = getPrevMonthRange(dateRange);

                // Use compareTwoMonths to get category-level data
                const result = await compareTwoMonths(userId, prevRange, dateRange);

                return {
                    success: true,
                    action:  "COMPARE_MONTHS",
                    message: buildComparisonMessage(result),
                    data:    result
                };

            } catch (error) {
                console.error("COMPARE_MONTHS error:", error);
                return {
                    success: false,
                    action:  "COMPARE_MONTHS",
                    message: "Could not compare months. Please try again."
                };
            }
        }

        // ======================================================
        // DAILY_SPENDING_TREND
        // ======================================================

        case "DAILY_SPENDING_TREND": {

            try {

                const dateRange = resolveDateRange(action.timePeriod || null);
                const trend     = await getDailyTrend(userId, dateRange);

                if (!trend || trend.length === 0) {
                    return {
                        success: true,
                        action:  "DAILY_SPENDING_TREND",
                        message:
                            `## 📊 Daily Spending Trend — ${dateRange.label}\n\n` +
                            `No spending data found for this period.\n\n` +
                            `Start adding expenses and TrackBot will analyze your daily patterns!`,
                        data: []
                    };
                }

                // Core stats
                const amounts = trend.map(t => t.amount);
                const total   = amounts.reduce((s, a) => s + a, 0);
                const avg     = total / amounts.length;
                const max     = Math.max(...amounts);
                const min     = Math.min(...amounts);

                const maxDay  = trend.find(t => t.amount === max);
                const minDay  = trend.find(t => t.amount === min);

                // Days above/below average
                const daysAboveAvg = amounts.filter(a => a > avg).length;
                const daysBelowAvg = amounts.filter(a => a < avg).length;

                // Weekend vs weekday analysis
                const parseDateStr = (d) => {
                    // _id is typically "YYYY-MM-DD" or similar format from MongoDB
                    const dt = new Date(d);
                    return isNaN(dt.getTime()) ? null : dt;
                };

                let weekendTotal = 0, weekendDays = 0;
                let weekdayTotal = 0, weekdayDays = 0;

                trend.forEach(t => {
                    const dt = parseDateStr(t._id);
                    if (!dt) return;
                    const day = dt.getDay(); // 0=Sun, 6=Sat
                    if (day === 0 || day === 6) {
                        weekendTotal += t.amount;
                        weekendDays++;
                    } else {
                        weekdayTotal += t.amount;
                        weekdayDays++;
                    }
                });

                const avgWeekend = weekendDays > 0 ? weekendTotal / weekendDays : 0;
                const avgWeekday = weekdayDays > 0 ? weekdayTotal / weekdayDays : 0;
                const weekendPct = safePct(weekendTotal, total);

                // Trend direction (last 3 vs first 3 days)
                let trendDir = "Steady ➡️";
                if (trend.length >= 6) {
                    const firstAvg = trend.slice(0, 3).reduce((s, t) => s + t.amount, 0) / 3;
                    const lastAvg  = trend.slice(-3).reduce((s, t) => s + t.amount, 0) / 3;
                    trendDir = lastAvg > firstAvg * 1.1 ? "Increasing 📈" :
                               lastAvg < firstAvg * 0.9 ? "Decreasing 📉" : "Steady ➡️";
                }

                // Recent 7 days table
                const recent = trend.slice(-7);
                const dayTable = recent.map(t =>
                    `| ${t._id} | ₹${fmt(t.amount)} | ${t.amount > avg ? "▲ Above avg" : t.amount < avg ? "▼ Below avg" : "— At avg"} |`
                ).join("\n");

                // Insights
                const insights = [
                    `Average daily spending is **₹${fmt(avg)}** across ${trend.length} days.`,
                    `**${daysAboveAvg} days** exceeded your average — peak spending on **${maxDay._id} (₹${fmt(max)})**.`,
                    `**Lowest spending day:** ${minDay._id} (₹${fmt(min)}).`,
                    weekendDays > 0 && weekdayDays > 0
                        ? `Weekend average (₹${fmt(avgWeekend)}/day) vs weekday average (₹${fmt(avgWeekday)}/day).`
                        : null,
                    weekendPct
                        ? `Weekend spending accounts for **${weekendPct}%** of total monthly spending.`
                        : null
                ].filter(Boolean);

                // Recommendation
                let recommendation = "";
                if (trendDir.includes("Increasing")) {
                    recommendation =
                        `Your spending is trending upward. The peak of ₹${fmt(max)} on ${maxDay._id} significantly impacted your total. ` +
                        `Try to cap daily spending at ₹${fmt(avg * 0.9)} to reverse the trend.`;
                } else if (avgWeekend > avgWeekday * 1.3) {
                    recommendation =
                        `Your weekend spending (₹${fmt(avgWeekend)}/day) is significantly higher than weekdays (₹${fmt(avgWeekday)}/day). ` +
                        `Planning weekend activities in advance can help reduce impulse spending.`;
                } else if (daysAboveAvg > trend.length * 0.5) {
                    recommendation =
                        `More than half your days exceeded your daily average. ` +
                        `Aim to keep at least 60% of your days below ₹${fmt(avg)}.`;
                } else {
                    recommendation =
                        `Your spending pattern is fairly consistent. Maintain this discipline and ` +
                        `you'll stay within your monthly budget.`;
                }

                const insightBlock = insights.map(i => `- ${i}`).join("\n");

                const message =
                    `## 📈 Daily Spending Trend — ${dateRange.label}\n\n` +
                    `**Overview**\n` +
                    `- Total spending: ₹${fmt(total)}\n` +
                    `- Active spending days: ${trend.length}\n` +
                    `- Average daily spend: **₹${fmt(avg)}**\n` +
                    `- Highest day: **${maxDay._id}** — ₹${fmt(max)}\n` +
                    `- Lowest day: **${minDay._id}** — ₹${fmt(min)}\n` +
                    `- Overall trend: **${trendDir}**\n\n` +
                    `---\n\n` +
                    `## 📋 Recent 7 Days\n\n` +
                    `| Date | Amount | vs Daily Avg |\n` +
                    `|------|--------|--------------|\n` +
                    dayTable + "\n\n" +
                    `---\n\n` +
                    `## 💡 AI Insights\n\n` +
                    insightBlock + "\n\n" +
                    `## 📌 Recommendation\n\n${recommendation}`;

                return {
                    success: true,
                    action:  "DAILY_SPENDING_TREND",
                    message,
                    data:    trend
                };

            } catch (error) {
                console.error("DAILY_SPENDING_TREND error:", error);
                return {
                    success: false,
                    action:  "DAILY_SPENDING_TREND",
                    message: "Could not fetch daily trend. Please try again."
                };
            }
        }

        default:
            return {
                success: false,
                action:  action.type,
                message: "Unsupported insight action."
            };
    }

};