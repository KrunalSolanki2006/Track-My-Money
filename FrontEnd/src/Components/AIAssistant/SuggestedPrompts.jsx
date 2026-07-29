import { motion } from "framer-motion";
import {
  Wallet,
  PiggyBank,
  TrendingUp,
  BarChart3,
  FileText,
  Lightbulb,
  Calendar,
  Search,
} from "lucide-react";

const prompts = [
  {
    id: 1,
    icon: Wallet,
    title: "Add Expense",
    desc: "Log a purchase instantly",
    prompt: "Add ₹250 food expense for lunch today.",
  },
  {
    id: 2,
    icon: BarChart3,
    title: "Monthly Report",
    desc: "Full PDF financial report",
    prompt: "Generate my monthly report for this month.",
  },
  {
    id: 3,
    icon: TrendingUp,
    title: "Compare Months",
    desc: "This vs last month",
    prompt: "Compare this month's expenses with last month.",
  },
  {
    id: 4,
    icon: PiggyBank,
    title: "Budget Status",
    desc: "How am I tracking?",
    prompt: "Show me my current budget status.",
  },
  {
    id: 5,
    icon: Search,
    title: "Search Expenses",
    desc: "Find any transaction",
    prompt: "Search my food expenses this month.",
  },
  {
    id: 6,
    icon: Lightbulb,
    title: "Save Money",
    desc: "AI spending tips",
    prompt: "How can I save ₹3000 this month?",
  },
  {
    id: 7,
    icon: Calendar,
    title: "Daily Trend",
    desc: "Spending pattern chart",
    prompt: "Show me my daily spending trend this month.",
  },
  {
    id: 8,
    icon: FileText,
    title: "Today's Expenses",
    desc: "What did I spend today?",
    prompt: "Show me today's expenses.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.06, duration: 0.28, ease: "easeOut" },
  }),
};

const SuggestedPrompts = ({ onSelectPrompt }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mt-7 w-full max-w-3xl mx-auto px-1">
      {prompts.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.button
            key={item.id}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelectPrompt(item.prompt)}
            className="text-left p-3.5 rounded-2xl transition-all duration-200 group"
            style={{
              background: "#161616",
              border: "1px solid #252525",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#836565";
              e.currentTarget.style.boxShadow =
                "0 4px 20px rgba(131,101,101,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#252525";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {/* Icon badge */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center mb-2.5"
              style={{ background: "rgba(131,101,101,0.12)" }}
            >
              <Icon size={16} style={{ color: "#836565" }} />
            </div>

            <p className="text-sm font-semibold text-white leading-tight mb-1">
              {item.title}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "#555" }}>
              {item.desc}
            </p>
          </motion.button>
        );
      })}
    </div>
  );
};

export default SuggestedPrompts;