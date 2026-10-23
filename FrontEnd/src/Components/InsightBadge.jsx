
import { TrendingUp, TrendingDown } from "lucide-react";

const formatInsightText = (type, insight, label) => {
  if (!insight?.available) return null;

  const amount = `₹${Number(insight.difference).toLocaleString("en-IN", {
    minimumFractionDigits: type === "daily" ? 2 : 0,
    maximumFractionDigits: type === "daily" ? 2 : 0,
  })}`;

  const isHigher = insight.trend === "increase";

  switch (type) {
    case "budget":
    case "spent":
    case "remaining":
      return {
        amount,
        text: `${isHigher ? "higher" : "lower"} than ${label}`,
      };

    case "daily":
      return {
        amount: `${amount}/day`,
        text: `${isHigher ? "higher" : "lower"} than ${label}`,
      };

    default:
      return {
        amount,
        text: `changed from ${label}`,
      };
  }
};

const InsightBadge = ({
  insight,
  label,
  type = "default",
}) => {

  if (!insight?.available) return null;

  const isIncrease = insight.trend === "increase";

  const { amount, text } = formatInsightText(
    type,
    insight,
    label
  );

  return (
    <div className="mt-3 inline-flex items-center gap-1 text-sm font-medium">

      {isIncrease ? (
        <TrendingUp className="h-4 w-4 text-red-400" />
      ) : (
        <TrendingDown className="h-4 w-4 text-green-400" />
      )}

      {/* Amount */}
      <span
        className={
          isIncrease
            ? "text-red-400 font-semibold"
            : "text-green-400 font-semibold"
        }
      >
        {amount}
      </span>

      {/* Remaining text */}
      <span className="text-[#6B7280] dark:text-[#F3F4F6]">
        {text}
      </span>

    </div>
  );
};

export default InsightBadge;
