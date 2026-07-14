

const LightModeColors = [
  "#4F46E5",
  "#06B6D4",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#EC4899",
  "#22C55E",
  "#3B82F6",
  "#F97316",
];

const DarkModeColors = [
  "#818CF8", 
  "#22D3EE", 
  "#34D399", 
  "#FBBF24", 
  "#F87171", 
  "#A78BFA", 
  "#F472B6", 
  "#4ADE80", 
  "#60A5FA", 
  "#FB923C", 

];

const isDark = document.documentElement.classList.contains("dark"); 
const COLORS = isDark ? DarkModeColors : LightModeColors

export const generateChartData = (expenses, budget) => {
  const totals = {};
  const result = [];

  const isMonthly = expenses.length > 0 && expenses[0]?.subCategory;

  if (isMonthly)
   {

    // this is for MOnth
    expenses.forEach((item) => {
      const category = item.category;
      const amount = Number(item.amount);

      if (!totals[category]) {
        totals[category] = 0;
      }

      totals[category] = totals[category] + amount;
    });
  } 
  else {

    //This is for year
    expenses.forEach((month) => {
      month.items.forEach((item) => {
        const cat = item.category;

        if (!totals[cat]) {
          totals[cat] = 0;
        }

        totals[cat] += item.amount;
      });
    });
  }

  let index = 0;

  Object.keys(totals).forEach((category) => {
    const value = totals[category];

    let percentage = 0;
    if (budget > 0) {
      percentage = ((value / budget) * 100).toFixed(2);
    }

    result.push({
      name: category,
      value: value,
      percentage: percentage,
      color: COLORS[index % COLORS.length],
    });

    index++;
  });

  return result;
};
