import {
  FaHome,
  FaUtensils,
  FaBolt,
  FaBus,
  FaHeartbeat,
  FaShoppingCart,
  FaBook,
  FaFilm,
  FaPlane,
  FaWallet,
  FaUser,
  FaEllipsisH,
  FaMoneyBillWave,
  FaPiggyBank,
  FaShieldAlt
} from "react-icons/fa";

export const Categories = [

  // 💰 Income
  { 
    name: "Income", 
    icon: FaMoneyBillWave, 
    sub: ["Salary", "Freelance", "Business", "Interest"], 
    color: "bg-[#DCFCE7] text-[#16A34A]"  
  },

  // 🏠 Housing
  { 
    name: "Housing", 
    icon: FaHome, 
    sub: ["Rent", "Maintenance", "Property Tax"], 
    color: "bg-[#DBEAFE] text-[#2563EB]"  
  },

  // 🍔 Food
  { 
    name: "Food", 
    icon: FaUtensils, 
    sub: ["Groceries", "Dining Out", "Fast Food"], 
    color: "bg-[#FFEDD5] text-[#F97316]"  
  },

  // ⚡ Bills & Utilities
  { 
    name: "Bills & Utilities", 
    icon: FaBolt, 
    sub: ["Electricity", "Water", "Internet", "Mobile Recharge"], 
    color: "bg-[#FEF9C3] text-[#FACC15]" 
  },

  // 🚗 Transportation
  { 
    name: "Transportation", 
    icon: FaBus, 
    sub: ["Fuel", "Public Transport", "Cab/Auto", "Parking"], 
    color: "bg-[#CCFBF1] text-[#14B8A6]"  
  },

  // ❤️ Health
  { 
    name: "Health", 
    icon: FaHeartbeat, 
    sub: ["Doctor", "Medicines", "Health Checkup"], 
    color: "bg-[#FEE2E2] text-[#EF4444]"  
  },

  // 🛡️ Insurance
  { 
    name: "Insurance", 
    icon: FaShieldAlt, 
    sub: ["Health Insurance", "Vehicle Insurance", "Life Insurance"], 
    color: "bg-[#FFE4E6] text-[#E11D48]"  
  },

  // 🛍️ Shopping
  { 
    name: "Shopping", 
    icon: FaShoppingCart, 
    sub: ["Clothing", "Electronics", "Accessories"], 
    color: "bg-[#FCE7F3] text-[#EC4899]" 
  },

  // 🎓 Education
  { 
    name: "Education", 
    icon: FaBook, 
    sub: ["Fees", "Books", "Courses"], 
    color: "bg-[#E0E7FF] text-[#6366F1]" 
  },

  // 🎬 Entertainment
  { 
    name: "Entertainment", 
    icon: FaFilm, 
    sub: ["Movies", "Games", "OTT Subscriptions"], 
    color: "bg-[#EDE9FE] text-[#8B5CF6]"  
  },

  // ✈️ Travel
  { 
    name: "Travel", 
    icon: FaPlane, 
    sub: ["Tickets", "Hotel", "Local Travel"], 
    color: "bg-[#E0F2FE] text-[#0EA5E9]" 
  },

  // 💳 Loans & Payments
  { 
    name: "Loans & Payments", 
    icon: FaWallet, 
    sub: ["EMI", "Credit Card Bill", "Loan Payment"], 
    color: "bg-[#DCFCE7] text-[#22C55E]" 
  },

  // 🧑 Personal
  { 
    name: "Personal", 
    icon: FaUser, 
    sub: ["Salon", "Gym", "Self Care"], 
    color: "bg-[#F1F5F9] text-[#64748B]"  
  },

  // 🏦 Savings & Investment
  { 
    name: "Savings & Investment", 
    icon: FaPiggyBank, 
    sub: ["SIP", "Stocks", "FD"], 
    color: "bg-[#ECFCCB] text-[#65A30D]"  
  },

  // 🔘 Miscellaneous
  { 
    name: "Miscellaneous", 
    icon: FaEllipsisH, 
    sub: ["Gifts", "Donations", "Family Functions", "Others"], 
    color: "bg-[#F3E8FF] text-[#A855F7]"  
  },

];