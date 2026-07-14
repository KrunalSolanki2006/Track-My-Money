import { useEffect, useState, useContext } from "react";
import { MdOutlineLightMode } from "react-icons/md";
import { FaMoon } from "react-icons/fa";
import styled from "styled-components";
import { CommonContext } from "../Context/CommonContext";

function DarkModeToggle() {
  const { theme, setTheme, open, setOpen } = useContext(CommonContext);

  const dark = theme === "dark";

  return open ? (
    <div className="flex justify-center items-center gap-3 bg-[#F5EDED] dark:bg-[#83656533] rounded-2xl">
      <p className="text-lg font-semibold   p-2 text-[#111827] dark:text-[#D4D4D4]">
        Dark Mode
      </p>

      <button
        onClick={() => {
          setTheme(theme === "dark" ? "light" : "dark");

          setOpen(false);
        }}
        className={`
      relative w-14 h-8 flex items-center rounded-full transition-colors duration-300
      ${theme === "dark" ? "bg-[#83656533]" : "bg-[#a07777b8]"}
    `}
      >
        <span
          className={`
        absolute w-6 h-6 rounded-full bg-[#F5F7FB] border border-[#D1C7C7] shadow-sm 
        transform transition-transform duration-300
        ${theme === "dark" ? "translate-x-7" : "translate-x-1"}
      `}
        />
      </button>
    </div>
  ) : (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-10 flex justify-center items-center h-10 text-orange-700 bg-yellow-100 border-yellow-400 dark:text-yellow-300 dark:bg-gray-800 dark:border-yellow-500 rounded-full text-xl hover:text-2xl"
    >
      {dark ? <FaMoon /> : <MdOutlineLightMode />}
    </button>
  );
}

export default DarkModeToggle;
