import { motion } from "framer-motion";
import {
  Wallet,
  PiggyBank,
  TrendingUp,
  BarChart3,
} from "lucide-react";

const prompts = [
  {
    id: 1,
    icon: Wallet,
    title: "Add Expense",
    prompt: "I spent ₹250 on lunch today.",
  },
  {
    id: 2,
    icon: PiggyBank,
    title: "Plan Budget",
    prompt: "Help me create next month's budget.",
  },
  {
    id: 3,
    icon: TrendingUp,
    title: "Save Money",
    prompt: "How can I save ₹3000 this month?",
  },
  {
    id: 4,
    icon: BarChart3,
    title: "Insights",
    prompt: "Compare this month's expenses with last month.",
  },
];

const SuggestedPrompts = ({ onSelectPrompt }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      {prompts.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.1,
            }}
            whileHover={{
              y: -4,
            }}
            whileTap={{
              scale: 0.98,
            }}
            onClick={() => onSelectPrompt(item.prompt)}
            className="text-left rounded-2xl border border-gray-200 dark:border-[#303030] bg-white dark:bg-[#1A1A1A] p-5 transition-all hover:border-indigo-500 dark:hover:border-indigo-400"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-11 w-11 rounded-xl bg-indigo-500 text-white flex items-center justify-center">
                <Icon size={20} />
              </div>

              <h3 className="font-semibold text-gray-900 dark:text-white">
                {item.title}
              </h3>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-6">
              {item.prompt}
            </p>
          </motion.button>
        );
      })}
    </div>
  );
};

export default SuggestedPrompts;