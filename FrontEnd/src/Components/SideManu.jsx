import { NavLink, useNavigate } from "react-router-dom";
import { MdLogin, MdLogout } from "react-icons/md";

import { TfiWallet } from "react-icons/tfi";
import { BsBank } from "react-icons/bs";
import { RiMoneyDollarBoxLine } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import { MdOutlineAnalytics } from "react-icons/md";
import { CommonContext } from "../Context/CommonContext";
import { ExpenseContext } from "../Context/ExpenseContext";
import { BudgetContext } from "../Context/BudgetContext";
import { useState, useContext } from "react";
import Images from "../Image";
import appIcon from "../Images/appIcon.png";
import { userLogout } from "../Services/AuthService/AuthServices";
import { set } from "date-fns";
import { Menu, X } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";
import {
  LayoutDashboard,
  ReceiptText,
  WalletCards,
  PiggyBank,
  UserRound,
  LogOut,
} from "lucide-react";
import { FaRobot } from "react-icons/fa";

function SideManu() {
  const { isLoggedIn, setIsLoggedIn, open, setOpen } =
    useContext(CommonContext);
  const { setExpenseData } = useContext(ExpenseContext);
  const { setBudgetData } = useContext(BudgetContext);

  const navigate = useNavigate();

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
    <>
      {/* Mobile Menu Button */}
      <div
        className={`
    fixed top-0 left-0 z-20 lg:z-0
      landscape:w-64 overflow-y-auto h-min-screen
    bg-[#FFFFFF] dark:bg-[#0B0B0C]
    border border-[#b1b1b1]
    dark:border-[#262626]
    p-3

    transform transition-transform duration-300

    ${open ? "translate-x-0" : "-translate-x-full"}

   min-[900px]:translate-x-0
   min-[900px]:static
   min-[900px]:rounded-2xl
   min-[900px]:m-2
   min-[900px]:mr-1
  `}
      >
        <div className="flex justify-end min-[900px]:hidden  ">
          <button
            className="text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#737373]"
            onClick={() => setOpen(false)}
          >
            <X size={28} />
          </button>
        </div>
        <div className="flex flex-col items-center">
          <div className="mb-2 mt-3">
            <Images photo={appIcon} />
          </div>

          <p className="text-3xl  font-semibold text-[#6B4F4F] dark:text-[#836565]">
            Track My Money
          </p>
        </div>

        <ul className="mt-10">
          <li>
            <NavLink
              to="/Dashboard"
              className={({ isActive }) =>
                ` hover:translate-x-1 group flex items-center pl-6 p-2 m-2 rounded-xl text-lg font-semibold transition-all duration-200 
            ${
              isActive
                ? "bg-[#8365651A] dark:bg-[#83656533] text-[#6B4F4F] dark:text-[#F5F5F5] shadow-sm"
                : "text-[#111827] dark:text-[#D4D4D4]"
            }`
              }
              onClick={() => setOpen(false)}
            >
              <LayoutDashboard className="mr-3 w-5 h-5" />
              Dashboard
            </NavLink>
          </li>

          {isLoggedIn && (
            <>
              <li>
                <NavLink
                  to="/Expense"
                  className={({ isActive }) => `
                 hover:translate-x-1 group flex items-center pl-6 p-2 m-2 rounded-xl text-lg font-semibold transition-all duration-200 
               ${
                 isActive
                   ? "bg-[#8365651A] dark:bg-[#83656533] text-[#6B4F4F] dark:text-[#F5F5F5] shadow-sm"
                   : "text-[#111827] dark:text-[#D4D4D4]"
               }`}
                  onClick={() => setOpen(false)}
                >
                  <ReceiptText className="mr-3  w-5 h-5" />
                  Expense
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/Budgets"
                  className={({ isActive }) =>
                    ` hover:translate-x-1 group flex items-center pl-6 p-2 m-2 rounded-xl text-lg font-semibold transition-all duration-200
                ${
                  isActive
                    ? "bg-[#8365651A] dark:bg-[#83656533] text-[#6B4F4F] dark:text-[#F5F5F5] shadow-sm"
                    : "text-[#111827] dark:text-[#D4D4D4]"
                }`
                  }
                  onClick={() => setOpen(false)}
                >
                  <WalletCards className="mr-3  w-5 h-5" />
                  Budgets
                </NavLink>
              </li>

               <li>
                <NavLink
                  to="/Saving"
                  className={({ isActive }) =>
                    ` hover:translate-x-1 group flex items-center pl-6 p-2 m-2 rounded-xl text-lg font-semibold transition-all duration-200
                ${
                  isActive
                    ? "bg-[#8365651A] dark:bg-[#83656533] text-[#6B4F4F] dark:text-[#F5F5F5] shadow-sm"
                    : "text-[#111827] dark:text-[#D4D4D4]"
                }`
                  }
                  onClick={() => setOpen(false)}
                >
                  <PiggyBank className="mr-3  w-5 h-5" />
                  Savings
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/ai-assistant"
                  className={({ isActive }) =>
                    ` hover:translate-x-1 group flex items-center pl-6 p-2 m-2 rounded-xl text-lg font-semibold transition-all duration-200
                ${
                  isActive
                    ? "bg-[#8365651A] dark:bg-[#83656533] text-[#6B4F4F] dark:text-[#F5F5F5] shadow-sm"
                    : "text-[#111827] dark:text-[#D4D4D4]"
                }`
                  }
                  onClick={() => setOpen(false)}
                >
                  <FaRobot
                   className="mr-3  w-5 h-5" />
                  AI Assistant
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/MyProfile"
                  className={({ isActive }) =>
                    ` hover:translate-x-1 group flex items-center pl-6 p-2 m-2 rounded-xl text-lg font-semibold transition-all duration-200
                ${
                  isActive
                    ? "bg-[#8365651A] dark:bg-[#83656533] text-[#6B4F4F] dark:text-[#F5F5F5] shadow-sm"
                    : "text-[#111827] dark:text-[#D4D4D4]"
                }`
                  }
                  onClick={() => setOpen(false)}
                >
                  <UserRound className="mr-3  w-5 h-5" />
                  MyProfile
                </NavLink>
              </li>
            </>
          )}
        </ul>

        {!isLoggedIn ? (
          <>
            <li>
              <NavLink
                to="/SignUp"
                className={({ isActive }) =>
                  ` hover:translate-x-1 group flex items-center pl-6 p-2 m-2 rounded-xl text-lg font-semibold transition-all duration-200
              ${
                isActive
                  ? "bg-[#8365651A] dark:bg-[#83656533] text-[#6B4F4F] dark:text-[#F5F5F5] shadow-sm"
                  : "text-[#111827] dark:text-[#D4D4D4]"
              }`
                }
                onClick={() => setOpen(false)}
              >
                <MdLogin className="mr-3  w-5 h-5" />
                Sign Up
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/SignIn"
                className={({ isActive }) =>
                  ` hover:translate-x-1 group flex items-center pl-6 p-2 m-2 rounded-xl text-lg font-semibold transition-all duration-200
              ${
                isActive
                  ? "bg-[#8365651A] dark:bg-[#83656533] text-[#6B4F4F] dark:text-[#F5F5F5] shadow-sm"
                  : "text-[#111827] dark:text-[#D4D4D4]"
              }`
                }
                onClick={() => setOpen(false)}
              >
                <MdLogin className="mr-3  w-5 h-5" />
                Sign In
              </NavLink>
            </li>
          </>
        ) : (
          <div className="m-2">
            <button
              onClick={handleLogout}
              className="group w-full flex items-center pl-6 p-2 m-2 rounded-xl text-lg font-semibold text-[#111827] dark:text-[#D4D4D4]
                      hover:translate-x-1 transition-all duration-200"
            >
              <LogOut className="mr-3 w-5 h-5 text-[#836565] dark:text-[#A78686] group-hover:scale-110 transition" />
              Logout
            </button>
          </div>
        )}

        {open && <DarkModeToggle />}
      </div>
    </>
  );
}

export default SideManu;
