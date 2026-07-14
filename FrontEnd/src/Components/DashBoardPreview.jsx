import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { FiBriefcase, FiTrendingDown, FiShoppingBag } from "react-icons/fi";
import { MdSavings, MdWallet } from "react-icons/md";
import { TbMoneybag } from "react-icons/tb";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaRegCalendarAlt } from "react-icons/fa";
import CountUp from "react-countup";

/**
 * DashboardPreview — center card floats continuously (entrance then loop)
 *
 * Install: npm i framer-motion react-icons
 */

const FloatingCard = ({
  children,
  wrapperStyle = {},
  wrapperClassName = "",
  width,
  float = { amplitude: 20, duration: 3.5, elay: 0 },
  hover = true,
  ariaLabel,
}) => {
  const controls = useAnimation();

  useEffect(() => {
    (async () => {
      await controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
      });
      await controls.start({
        y: [0, -float.amplitude, 0],
        transition: {
          duration: float.duration,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: float.delay,
        },
      });
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const innerStyle = width
    ? { width, willChange: "transform" }
    : { willChange: "transform" };

  return (
    <div className={wrapperClassName} style={wrapperStyle}>
      <motion.div
        role={ariaLabel ? "img" : undefined}
        aria-label={ariaLabel}
        initial={{ opacity: 0, y: 6 }}
        animate={controls}
        whileHover={hover ? { scale: 1.035 } : undefined}
        className="p-4 rounded-2xl border border-white/20 dark:border-[#0F0F0F] bg-white/5 z-30  hover:border-[#836565]/40 shadow-sm 
         dark:shadow-[#837f7f] inset-shadow-sm inset-shadow-[#837f7f]"
        style={innerStyle}
      >
        {children}
      </motion.div>
    </div>
  );
};

function CenterCardContent() {
  return (
    <>
      <div className="flex justify-between items-center mb-3">
        <div>
          <h3 className="text-[#111827] dark:text-[#FAFAFA] font-bold text-lg">Dashboard</h3>
        </div>
      </div>

      <div className="grid grid-cols-2  gap-2 mb-3">
        <div className="bg-[#FFFFFF]  dark:bg-[#151515] border border-[#b1b1b1] dark:border-[#262626] p-4 rounded-3xl">
          <div className="flex items-center gap-2 mb-1">
            <TbMoneybag className="text-2xl rounded bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#0F0F0F] text-[#0F0F0F] dark:text-[#F5F5F5]" />
            <p className="text-[10px] text-[#6B7280] dark:text-[#A1A1AA] uppercase tracking-wider">
              Total Budget
            </p>
          </div>
          <h4 className="text-lg font-bold text-[#0F0F0F] dark:text-[#F5F5F5]">
             <CountUp end={7500} duration={1.8} separator="," prefix="₹" />
          </h4>
        </div>

        <div className="bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626] border p-4 rounded-3xl">
          <div className="flex items-center gap-2 mb-1">
            <FiTrendingDown className="text-lg  text-[#ff0000] dark:text-[#ff5959] bg-[#ff00003a] dark:bg-[#FF6B6B1A] rounded" />
            <p className="text-[10px] text-[#6B7280] dark:text-[#A1A1AA] uppercase tracking-wider">
              Total Spent
            </p>
          </div>
          <h4 className="text-lg font-bold text-[#ff0000] dark:text-[#ff5959]">
             <CountUp end={4337} duration={1.8} separator="," prefix="₹" />
          </h4>
        </div>

        <div className="bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626] border p-4 rounded-3xl">
          <div className="flex items-center gap-2 mb-1">
            <FaArrowTrendUp className="text-lg text-[#00ff08] bg-[#09ff003a] dark:text-[#22C55E] dark:bg-[#22C55E1A]  rounded" />
            <p className="text-[10px] text-[#6B7280] dark:text-[#A1A1AA] uppercase tracking-wider">
              Total Spent
            </p>
          </div>
          <h4 className="text-lg font-bold text-[#00ff08]  dark:text-[#22C55E]">
             <CountUp end={3163} duration={1.8} separator="," prefix="₹" />
          </h4>
        </div>

        <div className="bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626] border p-4 rounded-3xl">
          <div className="flex items-center gap-2 mb-1">
            <FaRegCalendarAlt className="text-lg  text-[#0015ff] bg-[#0011ff3a] dark:text-[#3B82F6] dark:bg-[#3B82F61A]  rounded" />
            <p className="text-[10px] text-[#6B7280] dark:text-[#A1A1AA] uppercase tracking-wider">
              Daily Avg.
            </p>
          </div>
          <h4 className="text-lg font-bold text-[#0015ff]  dark:text-[#3B82F6] ">
             <CountUp end={105.43} duration={1.8} separator="," prefix="₹" />
          </h4>
        </div>
      </div>
    </>
  );
}

export default function DashboardPreview() {
  const centerControls = useAnimation();

  useEffect(() => {
    (async () => {
      // Entrance
      await centerControls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.1, ease: "easeOut" },
      });
      // Continuous float loop
      centerControls.start({
        y: [0, -6, 0],
        transition: {
          duration: 4.6,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: 0.08,
        },
      });
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full  mt-8 lg:mt-0 relative flex justify-center lg:justify-end">
      <div className="relative w-full max-w-[640px] h-[420px]">
        {/* Center main card wrapper - static positioning applied here */}
        <div
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={centerControls}
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-[40px] border  border-white/20 shadow-lg shadow-[#8f8a8a]  bg-white/5 z-20"
            style={{
              minWidth: 320,
              width: "72%",
              maxWidth: 460,
              willChange: "transform",
            }}
            role="img"
            aria-label="Financial dashboard preview"
          >
            <CenterCardContent />
          </motion.div>
        </div>

        {/* Floating decorative cards (hidden on small screens) */}
        <FloatingCard
          wrapperClassName="absolute"
          wrapperStyle={{ left: -30, top: -35 }}
          width={170}
          float={{ amplitude: 8, duration: 2.8 }}
          ariaLabel="Monthly savings preview"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500/20 text-green-400 rounded-2xl flex items-center justify-center">
              <MdSavings className="text-2xl text-green-400" />
            </div>
            <div>
              <p className="text-[10px] dark:text-white/40 uppercase font-bold">
                Monthly Savings
              </p>
              <p className="text-xl font-bold text-green-400 font-mono">
                 <CountUp end={3354} duration={1.8} separator="," prefix="₹" />
              </p>
            </div>
          </div>
        </FloatingCard>

        <FloatingCard
          wrapperClassName="absolute"
          wrapperStyle={{ right: -30, top: -28 }}
          width={160}
          float={{ amplitude: 6, duration: 3 }}
          ariaLabel="Total income preview"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FDE047] text-black rounded-2xl flex items-center justify-center">
              <MdWallet className="text-xl" />
            </div>
            <div>
              <p className="text-[10px] dark:text-white/40 uppercase font-bold ">
                Total Income
              </p>
              <p className="text-xl font-bold text-[#ffd504] dark:text-white font-mono">
                <CountUp end={5240} duration={1.8} separator="," prefix="₹" />
              </p>
            </div>
          </div>
        </FloatingCard>

        <FloatingCard
          wrapperClassName="absolute"
          wrapperStyle={{ left: -30, bottom: -25 }}
          width={180}
          float={{ amplitude: 5, duration: 2.7 }}
          ariaLabel="Budget spent preview"
        >
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12">
              <svg
                className="w-full h-full"
                viewBox="0 0 36 36"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  className="stroke-current text-white/10"
                  strokeWidth="4"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="stroke-current text-blue-400"
                  strokeWidth="4"
                  strokeDasharray="58, 100"
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[10px] font-bold dark:text-white"> <CountUp end={58} duration={1.8} separator="," prefix="₹" />%</span>
              </div>
            </div>

            <div>
              <p className="text-[10px] dark:text-white/40 uppercase font-bold ">
                Budget Spent
              </p>
              <p className="text-lg font-bold text-[#344dca] dark:text-white"> of <CountUp end={7500} duration={1.8} separator="," prefix="₹" /></p>
            </div>
          </div>
        </FloatingCard>

        <FloatingCard
          wrapperClassName="absolute"
          wrapperStyle={{ right: -40, bottom: -28 }}
          width={210}
          float={{ amplitude: 7, duration: 2.9 }}
          ariaLabel="Recent expense preview"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-500/20 text-red-400 rounded-2xl flex items-center justify-center">
              <FiShoppingBag className="text-xl" />
            </div>
            <div>
              <p className="text-[10px]  dark:text-white/40 uppercase font-bold">
                Recent Expense
              </p>
              <p className="text-sm font-semi dark:text-white">Shopping [D-Mart]</p>
              <p className="text-sm font-bold text-red-700 dark:text-red-400 font-mono">
                -₹1,037
              </p>
            </div>
          </div>
        </FloatingCard>
      </div>
    </div>
  );
}
