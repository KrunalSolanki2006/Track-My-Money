import { NavLink, useNavigate } from "react-router-dom";
import { MdLogin, MdLogout } from "react-icons/md";

import { CommonContext } from "../Context/CommonContext";
import { ExpenseContext } from "../Context/ExpenseContext";
import { BudgetContext } from "../Context/BudgetContext";
import {  useContext } from "react";
import Images from "../Image";
import appIcon from "../Images/appIcon.png";
import { userLogout } from "../Services/AuthService/AuthServices";
import {  X } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";
import {
   LayoutDashboard,
  ReceiptText,
  WalletCards,
  PiggyBank,
  UserRound,
  LogOut,
  FolderKanban
} from "lucide-react";


function SideManu() {
  const { isLoggedIn, setIsLoggedIn, open, setOpen } =
    useContext(CommonContext);
  const { setExpenseData } = useContext(ExpenseContext);
  const { setBudgetData } = useContext(BudgetContext);

  const navigate = useNavigate();

  // ================= NAVIGATION ITEMS =================

const navigationItems = [
  {
    name: "Dashboard",
    path: "/Dashboard",
    icon: LayoutDashboard,
    protected: false,
  },
  {
    name: "Expense",
    path: "/Expense",
    icon: ReceiptText,
    protected: true,
  },
  {
    name: "Budgets",
    path: "/Budgets",
    icon: WalletCards,
    protected: true,
  },
  {
    name: "Custom Groups",
    path: "/custom-groups",
    icon: FolderKanban,
    protected: true,
  },
  {
    name: "Savings",
    path: "/Saving",
    icon: PiggyBank,
    protected: true,
  },
  {
    name: "MyProfile",
    path: "/MyProfile",
    icon: UserRound,
    protected: true,
  },
];

// ================= REUSABLE NAVLINK STYLE =================

const navLinkClass = ({ isActive }) => `
  group
  flex
  items-center
  gap-3
  rounded-xl
  px-4
  py-3
  text-base
  font-semibold
  transition-all
  duration-200
  hover:translate-x-1

  ${
    isActive
      ? "bg-[#8365651A] text-[#6B4F4F] shadow-sm dark:bg-[#83656533] dark:text-[#F5F5F5]"
      : "text-[#111827] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#1A1A1A]"
  }
`;

  const handleLogout = async () => {
    try {
      await userLogout();

      setIsLoggedIn(false);
      setExpenseData([]);
      setBudgetData([]);
      sessionStorage.clear();
      localStorage.clear();

      navigate("/");
    } catch (error) {
      console.log(error);
      alert(error.message);
    }
  };

  return (
   <aside
    className={`
      fixed inset-y-0 left-0 z-50
      flex h-dvh w-64 shrink-0 flex-col
      overflow-hidden
      border border-[#b1b1b1]
      bg-white
      dark:border-[#262626]
      dark:bg-[#0B0B0C]

      transform transition-transform duration-300

      ${open ? "translate-x-0" : "-translate-x-full"}

      min-[900px]:static
      min-[900px]:m-2
      min-[900px]:mr-1
      min-[900px]:h-[calc(100dvh-16px)]
      min-[900px]:translate-x-0
      min-[900px]:rounded-2xl
    `}
  >
    {/* ================= MOBILE CLOSE BUTTON ================= */}

    <div className="flex justify-end p-3 min-[900px]:hidden">
      <button
        type="button"
        aria-label="Close sidebar"
        onClick={() => setOpen(false)}
        className="rounded-lg p-1 text-[#6B4F4F] transition-colors hover:bg-[#F5EDED] dark:text-[#D4D4D4] dark:hover:bg-[#262626]"
      >
        <X size={26} />
      </button>
    </div>

    {/* ================= LOGO ================= */}

    <div className="flex flex-col items-center ">
      <Images photo={appIcon} />

      <p
        className="
        mb-5
          bg-gradient-to-r
          from-[#7A5A5A]
          via-[#9A7B7B]
          to-[#C8A5A5]
          bg-clip-text
          text-center
          text-3xl
          font-semibold
          text-transparent
          dark:from-[#E8DADA]
          dark:via-[#C9A3A3]
          dark:to-[#9A7B7B]
        "
      >
        Track My Money
      </p>
    </div>

    {/* ================= SCROLLABLE NAVIGATION ================= */}

    <nav className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-3 scrollbar-thin">
      <ul className="space-y-1">
        {navigationItems
          .filter((item) => !item.protected || isLoggedIn)
          .map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={navLinkClass}
                  onClick={() => setOpen(false)}
                >
                  <Icon
                    size={20}
                    className="shrink-0 text-[#111827] transition-transform duration-200 group-hover:scale-110 dark:text-white "
                  />

                  <span className="text-lg">{item.name}</span>
                </NavLink>
              </li>
            );
          })}

        {/* ================= AUTH LINKS ================= */}

        {!isLoggedIn && (
          <>
            <li>
              <NavLink
                to="/SignUp"
                className={navLinkClass}
                onClick={() => setOpen(false)}
              >
                <MdLogin
                  size={20}
                  className="shrink-0 text-[#836565] dark:text-[#A78686]"
                />
                Sign Up
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/SignIn"
                className={navLinkClass}
                onClick={() => setOpen(false)}
              >
                <MdLogin
                  size={20}
                  className="shrink-0 text-[#836565] dark:text-[#A78686]"
                />
                Sign In
              </NavLink>
            </li>
          </>
        )}
      </ul>

      {/* ================= LOGOUT ================= */}

      {isLoggedIn && (
        <button
          type="button"
          onClick={handleLogout}
          className="
            group mt-2 flex w-full items-center gap-3
            rounded-xl px-4 py-3
            text-base font-semibold
            text-[#111827]
            transition-all duration-200
            hover:translate-x-1
            hover:bg-[#F5EDED]
            dark:text-[#D4D4D4]
            dark:hover:bg-[#1A1A1A]
          "
        >
          <LogOut
            size={20}
            className="shrink-0 text-[#836565] transition-transform group-hover:scale-110 dark:text-[#A78686]"
          />
          Logout
        </button>
      )}
    </nav>

    {/* ================= DARK MODE TOGGLE ================= */}

    {open && (
      <div className="shrink-0 border-t border-[#E5E7EB] p-3 dark:border-[#262626]">
        <DarkModeToggle />
      </div>
    )}
  </aside>
  );
}

export default SideManu;
