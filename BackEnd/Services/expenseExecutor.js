import mongoose from "mongoose";
import Expense from "../Models/expense.js";
import { createExpense } from "./expenseService.js";
import { parseRelativeDate } from "../Utils/dateParser.js";
import { resolveDateRange } from "../Utils/dateRangeResolver.js";

// ============================================================
// Helpers
// ============================================================

const fmt     = (n)    => Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 });
const safePct = (p, t) => t > 0 ? ((p / t) * 100).toFixed(1) : "0.0";

const safeChangePct = (oldVal, newVal) => {
    if (oldVal === 0 && newVal === 0) return 0;
    if (oldVal === 0) return null;           // new category — avoid Infinity
    return ((newVal - oldVal) / oldVal) * 100;
};

const fmtDate = (d, opts = { day: "numeric", month: "short" }) =>
    new Date(d).toLocaleDateString("en-IN", opts);

// ============================================================
// executeExpenseAction
// ============================================================

export const executeExpenseAction = async (action, userId) => {

    const uid = new mongoose.Types.ObjectId(userId);

    switch (action.type) {

        // ==================================================
        // ADD_EXPENSE
        // ==================================================

        case "ADD_EXPENSE": {

            try {

                const savedExpenses = [];

                for (const expense of action.expenses) {
                    const saved = await createExpense({
                        amount:        expense.amount,
                        category:      expense.category,
                        subCategory:   expense.description,
                        paymentMethod: expense.paymentMethod || "Cash",
                        date:          parseRelativeDate(expense.date || "today"),
                        userId,
                    });
                    savedExpenses.push(saved);
                }

                let message;

                if (savedExpenses.length === 1) {
                    const e       = savedExpenses[0];
                    const dateStr = fmtDate(e.date, { weekday: "long", day: "numeric", month: "long" });

                    message =
                        `## ✅ Expense Added Successfully\n\n` +
                        `| | |\n` +
                        `|---|---|\n` +
                        `| **Category** | ${e.category} |\n` +
                        `| **Description** | ${e.subCategory || "—"} |\n` +
                        `| **Amount** | ₹${fmt(e.amount)} |\n` +
                        `| **Payment** | ${e.paymentMethod} |\n` +
                        `| **Date** | ${dateStr} |\n\n` +
                        `💡 Say _"Show today's expenses"_ to see all expenses logged today.`;

                } else {
                    const total = savedExpenses.reduce((s, e) => s + e.amount, 0);

                    const rows = savedExpenses.map(e =>
                        `| ${e.subCategory || e.category} | ${e.category} | ₹${fmt(e.amount)} | ${e.paymentMethod} |`
                    ).join("\n");

                    message =
                        `## ✅ ${savedExpenses.length} Expenses Added\n\n` +
                        `| Description | Category | Amount | Payment |\n` +
                        `|-------------|----------|--------|---------|\n` +
                        rows + "\n\n" +
                        `**Total Added: ₹${fmt(total)}** across ${savedExpenses.length} transactions.\n\n` +
                        `💡 Say _"Show today's expenses"_ to see all expenses logged today.`;
                }

                return {
                    success:  true,
                    action:   "ADD_EXPENSE",
                    message,
                    total:    savedExpenses.length,
                    expenses: savedExpenses,
                };

            } catch (error) {
                console.error("ADD_EXPENSE error:", error);
                return {
                    success: false,
                    action:  "ADD_EXPENSE",
                    message: "Could not save the expense. Please try again."
                };
            }
        }

        // ==================================================
        // SEARCH_EXPENSE
        // ==================================================

        case "SEARCH_EXPENSE": {

            try {

                const filters = action.filters || {};
                const query   = { userId: uid };

                if (filters.category) {
                    query.category = { $regex: new RegExp(filters.category, "i") };
                }
                if (filters.keyword) {
                    query.subCategory = { $regex: new RegExp(filters.keyword, "i") };
                }
                if (filters.minAmount != null || filters.maxAmount != null) {
                    query.amount = {};
                    if (filters.minAmount != null) query.amount.$gte = Number(filters.minAmount);
                    if (filters.maxAmount != null) query.amount.$lte = Number(filters.maxAmount);
                }
                if (filters.startDate || filters.endDate) {
                    query.date = {};
                    if (filters.startDate) query.date.$gte = parseRelativeDate(filters.startDate);
                    if (filters.endDate)   query.date.$lte = parseRelativeDate(filters.endDate);
                }

                const expenses = await Expense.find(query).sort({ date: -1 }).limit(50);
                const hint     = filters.keyword || filters.category || "your search";

                if (expenses.length === 0) {
                    return {
                        success:  true,
                        action:   "SEARCH_EXPENSE",
                        message:
                            `## 🔍 No Results Found\n\n` +
                            `No expenses matched **"${hint}"**.\n\n` +
                            `**Try:**\n` +
                            `- A different keyword or category\n` +
                            `- Checking the date range\n` +
                            `- Say _"Show all expenses this month"_ for a full view`,
                        expenses: []
                    };
                }

                const total   = expenses.reduce((s, e) => s + e.amount, 0);
                const average = total / expenses.length;

                // Highest and most recent
                const highest = [...expenses].sort((a, b) => b.amount - a.amount)[0];
                const latest  = expenses[0]; // already sorted by date desc

                // Category distribution
                const catMap = {};
                expenses.forEach(e => {
                    catMap[e.category] = (catMap[e.category] || 0) + 1;
                });
                const catSummary = Object.entries(catMap)
                    .sort(([, a], [, b]) => b - a)
                    .map(([cat, count]) => `${cat} (${count})`)
                    .join(", ");

                const topCategory = Object.entries(catMap).sort(([, a], [, b]) => b - a)[0];

                // Table — up to 8 rows
                const rows = expenses.slice(0, 8).map(e =>
                    `| ${e.subCategory || "—"} | ${e.category} | ₹${fmt(e.amount)} | ${fmtDate(e.date)} |`
                ).join("\n");

                const moreNote = expenses.length > 8
                    ? `\n_...and ${expenses.length - 8} more transactions_\n`
                    : "";

                // Dominant category insight
                const domPct = topCategory ? safePct(catMap[topCategory[0]], expenses.length) : null;

                const message =
                    `## 🔍 Search Results for "${hint}"\n\n` +
                    `Found **${expenses.length} expenses** totalling **₹${fmt(total)}**.\n\n` +
                    `---\n\n` +
                    `| Description | Category | Amount | Date |\n` +
                    `|-------------|----------|--------|------|\n` +
                    rows + "\n" +
                    moreNote + "\n" +
                    `---\n\n` +
                    `## 📊 Analysis\n\n` +
                    `- **Total:** ₹${fmt(total)} across ${expenses.length} transactions\n` +
                    `- **Average per transaction:** ₹${fmt(average)}\n` +
                    `- **Highest:** ${highest.subCategory || highest.category} — ₹${fmt(highest.amount)}\n` +
                    `- **Most recent:** ${latest.subCategory || latest.category} — ₹${fmt(latest.amount)} (${fmtDate(latest.date)})\n` +
                    `- **Categories:** ${catSummary}\n\n` +
                    (topCategory && domPct
                        ? `💡 **Insight:** ${domPct}% of matching expenses belong to **${topCategory[0]}**.\n`
                        : "");

                return {
                    success:  true,
                    action:   "SEARCH_EXPENSE",
                    message,
                    total,
                    count:    expenses.length,
                    expenses
                };

            } catch (error) {
                console.error("SEARCH_EXPENSE error:", error);
                return {
                    success: false,
                    action:  "SEARCH_EXPENSE",
                    message: "Could not search expenses. Please try again."
                };
            }
        }

        // ==================================================
        // TODAY_EXPENSES
        // ==================================================

        case "TODAY_EXPENSES": {

            try {

                const todayStart = new Date();
                todayStart.setHours(0, 0, 0, 0);

                const todayEnd = new Date();
                todayEnd.setHours(23, 59, 59, 999);

                const expenses = await Expense.find({
                    userId: uid,
                    date:   { $gte: todayStart, $lte: todayEnd }
                }).sort({ date: -1 });

                const dateLabel = new Date().toLocaleDateString("en-IN", {
                    weekday: "long", day: "numeric", month: "long", year: "numeric"
                });

                if (expenses.length === 0) {
                    return {
                        success:  true,
                        action:   "TODAY_EXPENSES",
                        message:
                            `## ☀️ Today's Expenses — ${dateLabel}\n\n` +
                            `No expenses recorded today — great start! 🎉\n\n` +
                            `If you've spent anything, say something like:\n` +
                            `_"Add ₹150 food expense for lunch"_`,
                        total:    0,
                        count:    0,
                        expenses: []
                    };
                }

                const total = expenses.reduce((s, e) => s + e.amount, 0);

                // Category breakdown for today
                const catMap = {};
                expenses.forEach(e => {
                    catMap[e.category] = (catMap[e.category] || 0) + e.amount;
                });
                const sortedCats = Object.entries(catMap).sort(([, a], [, b]) => b - a);

                // Expense table
                const rows = expenses.map(e =>
                    `| ${e.subCategory || "—"} | ${e.category} | ₹${fmt(e.amount)} | ${e.paymentMethod} |`
                ).join("\n");

                // Category breakdown block
                const catRows = sortedCats.map(([cat, amt]) =>
                    `| ${cat} | ₹${fmt(amt)} | ${safePct(amt, total)}% |`
                ).join("\n");

                // Monthly average for context (current month so far)
                const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
                const monthAggr  = await Expense.aggregate([
                    { $match: { userId: uid, date: { $gte: monthStart, $lte: todayEnd } } },
                    { $group: { _id: { $dayOfMonth: "$date" }, dayTotal: { $sum: "$amount" } } }
                ]);

                let compLine = "";
                if (monthAggr.length > 1) {
                    const monthTotal  = monthAggr.reduce((s, d) => s + d.dayTotal, 0);
                    const monthAvgDay = monthTotal / monthAggr.length;
                    const diff        = total - monthAvgDay;
                    const sign        = diff >= 0 ? "+" : "";
                    const dir         = diff >= 0 ? "more than" : "less than";
                    compLine = `You spent **${sign}₹${fmt(Math.abs(diff))} ${dir}** your monthly daily average (₹${fmt(monthAvgDay)}).`;
                }

                // Highest today
                const highestToday = [...expenses].sort((a, b) => b.amount - a.amount)[0];

                const message =
                    `## ☀️ Today's Expenses — ${dateLabel}\n\n` +
                    `| Description | Category | Amount | Payment |\n` +
                    `|-------------|----------|--------|---------|\n` +
                    rows + "\n\n" +
                    `**Total: ₹${fmt(total)}** across ${expenses.length} transaction${expenses.length > 1 ? "s" : ""}\n\n` +
                    `---\n\n` +
                    `## 📊 Category Breakdown\n\n` +
                    `| Category | Amount | % of Today |\n` +
                    `|----------|--------|------------|\n` +
                    catRows + "\n\n" +
                    `---\n\n` +
                    `## 💡 Insights\n\n` +
                    `- Largest expense today: **${highestToday.subCategory || highestToday.category}** — ₹${fmt(highestToday.amount)}\n` +
                    (compLine ? `- ${compLine}\n` : "") +
                    (sortedCats[0] ? `- **${sortedCats[0][0]}** is today's dominant spending category.\n` : "");

                return {
                    success:  true,
                    action:   "TODAY_EXPENSES",
                    message,
                    total,
                    count:    expenses.length,
                    expenses
                };

            } catch (error) {
                console.error("TODAY_EXPENSES error:", error);
                return {
                    success: false,
                    action:  "TODAY_EXPENSES",
                    message: "Could not fetch today's expenses. Please try again."
                };
            }
        }

        // ==================================================
        // WEEKLY_EXPENSES
        // ==================================================

        case "WEEKLY_EXPENSES": {

            try {

                const today     = new Date();
                const dayOfWeek = today.getDay();
                const diffToMon = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

                const weekStart = new Date(today);
                weekStart.setDate(today.getDate() + diffToMon);
                weekStart.setHours(0, 0, 0, 0);

                const weekEnd = new Date(today);
                weekEnd.setHours(23, 59, 59, 999);

                const expenses = await Expense.find({
                    userId: uid,
                    date:   { $gte: weekStart, $lte: weekEnd }
                }).sort({ date: 1 });

                const weekLabel = `${fmtDate(weekStart)} – ${fmtDate(weekEnd)}`;

                if (expenses.length === 0) {
                    return {
                        success:      true,
                        action:       "WEEKLY_EXPENSES",
                        message:
                            `## 📅 This Week's Spending — ${weekLabel}\n\n` +
                            `No expenses recorded this week yet.\n\n` +
                            `Start logging your expenses and TrackBot will track your weekly patterns!`,
                        total:        0,
                        count:        0,
                        dailyTotals:  {},
                        expenses:     []
                    };
                }

                const total = expenses.reduce((s, e) => s + e.amount, 0);

                // Daily totals map
                const dailyMap = {};
                expenses.forEach(e => {
                    const key = fmtDate(e.date, { weekday: "long", day: "numeric", month: "short" });
                    dailyMap[key] = (dailyMap[key] || 0) + e.amount;
                });

                const dailyEntries = Object.entries(dailyMap);
                const dailyAmounts = dailyEntries.map(([, v]) => v);
                const avg          = total / dailyEntries.length;

                const highestDay   = dailyEntries.reduce((m, e) => e[1] > m[1] ? e : m);
                const lowestDay    = dailyEntries.reduce((m, e) => e[1] < m[1] ? e : m);

                // Weekend vs weekday
                let weekendTotal = 0, weekendDays = 0;
                let weekdayTotal = 0, weekdayDays = 0;

                expenses.forEach(e => {
                    const d = new Date(e.date).getDay();
                    if (d === 0 || d === 6) { weekendTotal += e.amount; weekendDays++; }
                    else                     { weekdayTotal += e.amount; weekdayDays++; }
                });

                const weekendPct = safePct(weekendTotal, total);

                // Daily table
                const dayRows = dailyEntries.map(([day, amt]) => {
                    const bar = amt >= avg ? "▲" : "▼";
                    return `| ${day} | ₹${fmt(amt)} | ${bar} ${amt >= avg ? "Above" : "Below"} avg |`;
                }).join("\n");

                // Category breakdown
                const catMap = {};
                expenses.forEach(e => { catMap[e.category] = (catMap[e.category] || 0) + e.amount; });
                const topCats = Object.entries(catMap)
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 4)
                    .map(([cat, amt]) => `- **${cat}:** ₹${fmt(amt)} (${safePct(amt, total)}%)`)
                    .join("\n");

                // Recommendation
                let recommendation = "";
                if (weekendTotal > weekdayTotal * 0.5 && weekendDays > 0) {
                    const avgWeekend = weekendTotal / (weekendDays || 1);
                    const avgWeekday = weekdayTotal / (weekdayDays || 1);
                    recommendation = `Weekend spending (₹${fmt(weekendTotal)}, ${weekendPct}% of week) averages ₹${fmt(avgWeekend)}/day vs ₹${fmt(avgWeekday)}/day on weekdays. Plan weekend activities in advance to reduce impulse spending.`;
                } else {
                    recommendation = `Your highest spending day was ${highestDay[0]} (₹${fmt(highestDay[1])}). If this is a recurring pattern, consider pre-planning expenses for that day.`;
                }

                const message =
                    `## 📅 This Week's Spending — ${weekLabel}\n\n` +
                    `**Total: ₹${fmt(total)}** | ${expenses.length} transactions | Daily average: ₹${fmt(avg)}\n\n` +
                    `---\n\n` +
                    `## 📋 Daily Breakdown\n\n` +
                    `| Day | Amount | vs Average |\n` +
                    `|-----|--------|------------|\n` +
                    dayRows + "\n\n" +
                    `---\n\n` +
                    `## 📊 Analysis\n\n` +
                    `- **Highest day:** ${highestDay[0]} — ₹${fmt(highestDay[1])}\n` +
                    `- **Lowest day:** ${lowestDay[0]} — ₹${fmt(lowestDay[1])}\n` +
                    `- **Daily average:** ₹${fmt(avg)}\n` +
                    (weekendDays > 0 ? `- **Weekend spending:** ₹${fmt(weekendTotal)} (${weekendPct}% of total)\n` : "") +
                    `\n## 🏷️ Category Breakdown\n\n` +
                    topCats + "\n\n" +
                    `---\n\n` +
                    `## 📌 Recommendation\n\n${recommendation}`;

                return {
                    success:     true,
                    action:      "WEEKLY_EXPENSES",
                    message,
                    total,
                    count:       expenses.length,
                    dailyTotals: dailyMap,
                    highestDay:  { day: highestDay[0], amount: highestDay[1] },
                    expenses
                };

            } catch (error) {
                console.error("WEEKLY_EXPENSES error:", error);
                return {
                    success: false,
                    action:  "WEEKLY_EXPENSES",
                    message: "Could not fetch weekly expenses. Please try again."
                };
            }
        }

        // ==================================================
        // MONTHLY_EXPENSES
        // ==================================================

        case "MONTHLY_EXPENSES": {

            try {

                const dateRange = resolveDateRange(action.timePeriod || null);
                const start     = new Date(dateRange.startDate);
                const end       = new Date(dateRange.endDate);

                // Current period expenses
                const expenses = await Expense.find({
                    userId: uid,
                    date:   { $gte: start, $lte: end }
                }).sort({ date: -1 });

                if (expenses.length === 0) {
                    return {
                        success:  true,
                        action:   "MONTHLY_EXPENSES",
                        message:
                            `## 📅 ${dateRange.label} — No Expenses Found\n\n` +
                            `No expenses were recorded for this period.\n\n` +
                            `Start by saying: _"Add ₹500 food expense for lunch"_`,
                        total:    0,
                        count:    0,
                        expenses: []
                    };
                }

                const total     = expenses.reduce((s, e) => s + e.amount, 0);
                const daysInRange = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
                const avgDaily  = total / daysInRange;

                // Highest single expense
                const highest   = [...expenses].sort((a, b) => b.amount - a.amount)[0];

                // Current period category map
                const catMap = {};
                expenses.forEach(e => { catMap[e.category] = (catMap[e.category] || 0) + e.amount; });

                // Previous month for comparison
                const prevStart = new Date(start.getFullYear(), start.getMonth() - 1, 1);
                const prevEnd   = new Date(start.getFullYear(), start.getMonth(), 0, 23, 59, 59, 999);
                const prevLabel = prevStart.toLocaleString("en-IN", { month: "long", year: "numeric" });

                const prevExpenses = await Expense.find({
                    userId: uid,
                    date:   { $gte: prevStart, $lte: prevEnd }
                });

                const prevTotal  = prevExpenses.reduce((s, e) => s + e.amount, 0);
                const prevCatMap = {};
                prevExpenses.forEach(e => { prevCatMap[e.category] = (prevCatMap[e.category] || 0) + e.amount; });

                // All categories across both months
                const allCats = new Set([...Object.keys(catMap), ...Object.keys(prevCatMap)]);

                // Build comparison table rows
                const catComparison = [];
                for (const cat of allCats) {
                    const curr = catMap[cat]    || 0;
                    const prev = prevCatMap[cat] || 0;
                    catComparison.push({ category: cat, current: curr, previous: prev, delta: curr - prev });
                }
                catComparison.sort((a, b) => b.current - a.current);

                const catRows = catComparison.map(c => {
                    const pct       = safePct(c.current, total);
                    const isNew     = c.previous === 0 && c.current > 0;
                    const isRemoved = c.current  === 0 && c.previous > 0;

                    let changeCell;
                    if (isNew)     changeCell = "🆕 New";
                    else if (isRemoved) changeCell = "Removed";
                    else {
                        const chPct = safeChangePct(c.previous, c.current);
                        const sign  = c.delta >= 0 ? "+" : "";
                        const arrow = c.delta >= 0 ? "▲" : "▼";
                        changeCell  = chPct !== null
                            ? `${arrow} ${sign}₹${fmt(Math.abs(c.delta))} (${sign}${chPct.toFixed(1)}%)`
                            : "—";
                    }

                    return `| ${c.category} | ₹${fmt(c.current)} | ${pct}% | ${changeCell} |`;
                }).join("\n");

                // MoM overall change
                let momLine = "";
                if (prevTotal > 0) {
                    const diff    = total - prevTotal;
                    const pct     = safeChangePct(prevTotal, total);
                    const arrow   = diff >= 0 ? "▲" : "▼";
                    const sign    = diff >= 0 ? "+" : "";
                    momLine = `vs ${prevLabel}: ${arrow} ${sign}₹${fmt(Math.abs(diff))} (${sign}${(pct || 0).toFixed(1)}%)`;
                }

                // AI Insights
                const sortedByCurr = [...catComparison].filter(c => c.current > 0).sort((a, b) => b.current - a.current);
                const topCat       = sortedByCurr[0];
                const newCats      = catComparison.filter(c => c.previous === 0 && c.current > 0);
                const removedCats  = catComparison.filter(c => c.current  === 0 && c.previous > 0);
                const increased    = catComparison.filter(c => c.delta > 0 && c.previous > 0).sort((a, b) => b.delta - a.delta);
                const decreased    = catComparison.filter(c => c.delta < 0).sort((a, b) => a.delta - b.delta);

                const insights = [];
                if (topCat) {
                    const topPct = safePct(topCat.current, total);
                    insights.push(`**${topCat.category}** is your highest expense at ₹${fmt(topCat.current)} (${topPct}% of total spending).`);
                }
                if (increased[0]) {
                    const p = safeChangePct(increased[0].previous, increased[0].current);
                    insights.push(`Fastest growing: **${increased[0].category}** — up ₹${fmt(increased[0].delta)}${p ? " (+" + p.toFixed(1) + "%)" : ""}.`);
                }
                if (decreased[0]) {
                    const p = safeChangePct(decreased[0].previous, decreased[0].current);
                    insights.push(`Biggest reduction: **${decreased[0].category}** — down ₹${fmt(Math.abs(decreased[0].delta))}${p ? " (" + p.toFixed(1) + "%)" : ""}.`);
                }
                if (newCats.length > 0) {
                    insights.push(`New categories this month: **${newCats.map(c => c.category).join(", ")}**.`);
                }
                if (removedCats.length > 0) {
                    insights.push(`No spending this month on: ${removedCats.map(c => c.category).join(", ")}.`);
                }

                // Recommendations
                const recs = [];
                if (topCat && Number(safePct(topCat.current, total)) > 40) {
                    recs.push(`**${topCat.category}** accounts for ${safePct(topCat.current, total)}% of spending — above the recommended 35%. Consider setting a specific category budget.`);
                }
                if (increased[0] && increased[0].delta > 500) {
                    recs.push(`${increased[0].category} grew by ₹${fmt(increased[0].delta)} — review recent transactions to identify the cause.`);
                }
                if (newCats.length > 0) {
                    recs.push(`New categories (${newCats.map(c => c.category).join(", ")}) appeared — if recurring, include them in next month's budget.`);
                }
                if (decreased.length > 0) {
                    recs.push(`The reduction in ${decreased[0].category} (₹${fmt(Math.abs(decreased[0].delta))}) is a positive trend — maintain this habit.`);
                }

                const insightBlock = insights.map(i => `- ${i}`).join("\n");
                const recBlock     = recs.map(r => `- ${r}`).join("\n");

                const message =
                    `## 📅 ${dateRange.label} — Expense Summary\n\n` +
                    `**Total Spending:** ₹${fmt(total)} | **${expenses.length} transactions**\n` +
                    `**Average Daily:** ₹${fmt(avgDaily)}\n` +
                    (momLine ? `**${momLine}**\n` : "") +
                    `\n---\n\n` +
                    `## 📊 Category Breakdown vs ${prevTotal > 0 ? prevLabel : "Last Month"}\n\n` +
                    `| Category | Amount | % Total | vs Last Month |\n` +
                    `|----------|--------|---------|---------------|\n` +
                    catRows + "\n\n" +
                    `---\n\n` +
                    `## 💡 AI Insights\n\n` +
                    (insightBlock || "- No significant patterns detected.") + "\n\n" +
                    (recBlock ? `## 📌 Recommendations\n\n${recBlock}` : "") +
                    `\n\n💡 Say _"Generate monthly report"_ for a complete PDF with charts and analysis.`;

                return {
                    success:           true,
                    action:            "MONTHLY_EXPENSES",
                    message,
                    total,
                    count:             expenses.length,
                    categoryBreakdown: catMap,
                    expenses
                };

            } catch (error) {
                console.error("MONTHLY_EXPENSES error:", error);
                return {
                    success: false,
                    action:  "MONTHLY_EXPENSES",
                    message: "Could not fetch monthly expenses. Please try again."
                };
            }
        }

        // ==================================================
        // CATEGORY_EXPENSES
        // ==================================================

        case "CATEGORY_EXPENSES": {

            try {

                const category  = action.category;
                const dateRange = resolveDateRange(action.timePeriod || null);

                if (!category) {
                    return {
                        success: false,
                        action:  "CATEGORY_EXPENSES",
                        message: "Please specify a category (e.g., Food, Shopping, Travel)."
                    };
                }

                const start = new Date(dateRange.startDate);
                const end   = new Date(dateRange.endDate);

                // Category expenses for period
                const expenses = await Expense.find({
                    userId:   uid,
                    category: { $regex: new RegExp(category, "i") },
                    date:     { $gte: start, $lte: end }
                }).sort({ date: -1 });

                // Total spending this period (for % calculation)
                const allTotalAggr = await Expense.aggregate([
                    { $match: { userId: uid, date: { $gte: start, $lte: end } } },
                    { $group: { _id: null, total: { $sum: "$amount" } } }
                ]);
                const periodTotal = allTotalAggr[0]?.total || 0;

                if (expenses.length === 0) {
                    return {
                        success:  true,
                        action:   "CATEGORY_EXPENSES",
                        message:
                            `## 📂 ${category} Expenses — ${dateRange.label}\n\n` +
                            `No **${category}** expenses found for this period.\n\n` +
                            `You haven't recorded any ${category} expenses in ${dateRange.label}.\n` +
                            `Say _"Show all expenses this month"_ for a full breakdown.`,
                        total:    0,
                        count:    0,
                        expenses: []
                    };
                }

                const catTotal  = expenses.reduce((s, e) => s + e.amount, 0);
                const pct       = safePct(catTotal, periodTotal);
                const average   = catTotal / expenses.length;
                const highest   = [...expenses].sort((a, b) => b.amount - a.amount)[0];

                // Previous period comparison
                const prevStart = new Date(start.getFullYear(), start.getMonth() - 1, 1);
                const prevEnd   = new Date(start.getFullYear(), start.getMonth(), 0, 23, 59, 59, 999);
                const prevLabel = prevStart.toLocaleString("en-IN", { month: "long", year: "numeric" });

                const prevExpenses = await Expense.find({
                    userId:   uid,
                    category: { $regex: new RegExp(category, "i") },
                    date:     { $gte: prevStart, $lte: prevEnd }
                });
                const prevTotal2 = prevExpenses.reduce((s, e) => s + e.amount, 0);

                let compLine = "";
                if (prevTotal2 > 0) {
                    const delta   = catTotal - prevTotal2;
                    const chPct   = safeChangePct(prevTotal2, catTotal);
                    const arrow   = delta >= 0 ? "▲" : "▼";
                    const sign    = delta >= 0 ? "+" : "";
                    compLine = `${arrow} ${sign}₹${fmt(Math.abs(delta))} vs ${prevLabel}${chPct !== null ? ` (${sign}${chPct.toFixed(1)}%)` : ""}`;
                } else if (prevExpenses.length === 0) {
                    compLine = `🆕 New category — not present in ${prevLabel}`;
                }

                // Transaction table (up to 8)
                const rows = expenses.slice(0, 8).map(e =>
                    `| ${e.subCategory || "—"} | ₹${fmt(e.amount)} | ${fmtDate(e.date)} | ${e.paymentMethod} |`
                ).join("\n");

                const moreNote = expenses.length > 8
                    ? `\n_...and ${expenses.length - 8} more transactions_\n`
                    : "";

                // Payment method breakdown
                const pmMap = {};
                expenses.forEach(e => { pmMap[e.paymentMethod] = (pmMap[e.paymentMethod] || 0) + e.amount; });
                const pmLines = Object.entries(pmMap)
                    .sort(([, a], [, b]) => b - a)
                    .map(([pm, amt]) => `- **${pm}:** ₹${fmt(amt)} (${safePct(amt, catTotal)}%)`)
                    .join("\n");

                // Category concentration insight
                let concentrationInsight = "";
                if (Number(pct) > 40) {
                    concentrationInsight = `\n⚠️ **${category}** accounts for ${pct}% of your total spending — above the recommended 35% threshold.`;
                } else if (Number(pct) > 25) {
                    concentrationInsight = `\n**${category}** is a significant portion (${pct}%) of your monthly spending.`;
                }

                // Recommendation
                let recommendation = "";
                if (Number(pct) > 40) {
                    const targetAmt = Math.round(periodTotal * 0.35);
                    const savings   = catTotal - targetAmt;
                    recommendation = `${category} exceeds the recommended 35% budget share. Reducing it to ₹${fmt(targetAmt)} (35% of total) could save you ₹${fmt(savings)} this month.`;
                } else if (prevTotal2 > 0 && catTotal > prevTotal2 * 1.2) {
                    const growth = catTotal - prevTotal2;
                    recommendation = `${category} spending grew by ₹${fmt(growth)} compared to last month. Review recent transactions to identify recurring or unexpected charges.`;
                } else if (prevTotal2 > 0 && catTotal < prevTotal2) {
                    const saved = prevTotal2 - catTotal;
                    recommendation = `You reduced ${category} spending by ₹${fmt(saved)} compared to last month — excellent! Keep this momentum going.`;
                } else {
                    recommendation = `${category} spending is at ${pct}% of your total — within a healthy range. Continue tracking to spot trends.`;
                }

                const message =
                    `## 📂 ${category} Expenses — ${dateRange.label}\n\n` +
                    `**₹${fmt(catTotal)}** across **${expenses.length} transactions** | ${pct}% of total spending\n` +
                    (compLine ? `**Change:** ${compLine}\n` : "") +
                    `\n---\n\n` +
                    `| Description | Amount | Date | Payment |\n` +
                    `|-------------|--------|------|---------|\n` +
                    rows + "\n" +
                    moreNote + "\n" +
                    `---\n\n` +
                    `## 📊 Analysis\n\n` +
                    `- **Total:** ₹${fmt(catTotal)}\n` +
                    `- **Average per transaction:** ₹${fmt(average)}\n` +
                    `- **Highest transaction:** ${highest.subCategory || "—"} — ₹${fmt(highest.amount)} (${fmtDate(highest.date)})\n` +
                    `- **Transactions:** ${expenses.length}\n` +
                    concentrationInsight + "\n\n" +
                    `**Payment Methods:**\n${pmLines}\n\n` +
                    `---\n\n` +
                    `## 📌 Recommendation\n\n${recommendation}`;

                return {
                    success:    true,
                    action:     "CATEGORY_EXPENSES",
                    message,
                    total:      catTotal,
                    count:      expenses.length,
                    percentage: Number(pct),
                    expenses
                };

            } catch (error) {
                console.error("CATEGORY_EXPENSES error:", error);
                return {
                    success: false,
                    action:  "CATEGORY_EXPENSES",
                    message: "Could not fetch category expenses. Please try again."
                };
            }
        }

        default:
            return {
                success: false,
                action:  action.type,
                message: "Unsupported expense action."
            };
    }
};