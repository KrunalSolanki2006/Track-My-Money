import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { FiTrendingDown, FiShoppingBag } from "react-icons/fi";
import { MdSavings, MdWallet } from "react-icons/md";
import { TbMoneybag } from "react-icons/tb";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaRegCalendarAlt } from "react-icons/fa";
import CountUp from "react-countup";

/**
 * DashboardPreview
 *
 * Responsive behavior:
 *
 * Mobile (< 640px)
 * ├── Savings + Income
 * ├── Dashboard
 * └── Budget + Recent Expense
 *
 * Tablet / Laptop / Desktop (>= 640px)
 * └── Original floating-card composition
 */

/* ============================================================
   FLOATING CARD
============================================================ */

const FloatingCard = ({
  children,
  wrapperStyle = {},
  wrapperClassName = "",
  width,
  float = {
    amplitude: 20,
    duration: 3.5,
    delay: 0,
  },
  hover = true,
  ariaLabel,
}) => {
  const controls = useAnimation();

  useEffect(() => {
    (async () => {
      // Entrance animation
      await controls.start({
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.5,
          ease: "easeOut",
        },
      });

      // Continuous floating animation
      controls.start({
        y: [0, -float.amplitude, 0],
        transition: {
          duration: float.duration,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
          delay: float.delay || 0,
        },
      });
    })();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /*
   * If width is provided, use fixed width.
   * If width is undefined, allow Tailwind's w-full
   * or parent width to control the card.
   */
  const innerStyle = width
    ? {
        width,
        willChange: "transform",
      }
    : {
        willChange: "transform",
      };

  return (
    <div className={wrapperClassName} style={wrapperStyle}>
      <motion.div
        role={ariaLabel ? "img" : undefined}
        aria-label={ariaLabel}
        initial={{ opacity: 0, y: 6 }}
        animate={controls}
        whileHover={hover ? { scale: 1.035 } : undefined}
        className="
          p-4
          rounded-2xl
          border border-white/20
          dark:border-[#0F0F0F]
          bg-white/5
          z-30
          hover:border-[#836565]/40
          shadow-sm
          dark:shadow-[#837f7f]
          inset-shadow-sm
          inset-shadow-[#837f7f]
          
        "
        style={innerStyle}
      >
        {children}
      </motion.div>
    </div>
  );
};

/* ============================================================
   CENTER DASHBOARD CONTENT
============================================================ */

function CenterCardContent() {
  return (
    <>
      {/* Dashboard Heading */}
      <div className="flex justify-between items-center mb-1  ">
        <div>
          <h3
            className="
              text-[#111827]
              dark:text-[#FAFAFA]
              font-bold
              text-base
              sm:text-lg
            "
          >
            Dashboard
          </h3>
        </div>
      </div>

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-1 sm:gap-3 ">

        {/* =====================================================
            TOTAL BUDGET
        ====================================================== */}
        <div
          className="
            bg-[#FFFFFF]
            dark:bg-[#151515]
            border
            border-[#b1b1b1]
            dark:border-[#262626]
            p-3
            sm:p-4
            rounded-2xl
            sm:rounded-3xl
          "
        >
          <div className="flex items-center gap-2 mb-1">
            <TbMoneybag
              className="
                text-xl
                sm:text-2xl
                rounded
                bg-[#FFFFFF]/5
                dark:bg-[#0F0F0F]
                text-[#0F0F0F]
                dark:text-[#F5F5F5]
              "
            />

            <p
              className="
                text-[9px]
                sm:text-[10px]
                text-[#6B7280]
                dark:text-[#A1A1AA]
                uppercase
                tracking-wider
              "
            >
              Total Budget
            </p>
          </div>

          <h4
            className="
              text-base
              sm:text-lg
              font-bold
              text-[#0F0F0F]
              dark:text-[#F5F5F5]
            "
          >
            <CountUp
              end={7500}
              duration={1.8}
              separator=","
              prefix="₹"
            />
          </h4>
        </div>

        {/* =====================================================
            TOTAL SPENT
        ====================================================== */}
        <div
          className="
            bg-[#FFFFFF]
            dark:bg-[#151515]
            border
            border-[#b1b1b1]
            dark:border-[#262626]
            p-3
            sm:p-4
            rounded-2xl
            sm:rounded-3xl
          "
        >
          <div className="flex items-center gap-2 mb-1">
            <FiTrendingDown
              className="
                text-base
                sm:text-lg
                text-[#ff0000]
                dark:text-[#ff5959]
                bg-[#ff00003a]
                dark:bg-[#FF6B6B1A]
                rounded
              "
            />

            <p
              className="
                text-[9px]
                sm:text-[10px]
                text-[#6B7280]
                dark:text-[#A1A1AA]
                uppercase
                tracking-wider
              "
            >
              Total Spent
            </p>
          </div>

          <h4
            className="
              text-base
              sm:text-lg
              font-bold
              text-[#ff0000]
              dark:text-[#ff5959]
            "
          >
            <CountUp
              end={4337}
              duration={1.8}
              separator=","
              prefix="₹"
            />
          </h4>
        </div>

        {/* =====================================================
            REMAINING
        ====================================================== */}
        <div
          className="
            bg-[#FFFFFF]
            dark:bg-[#151515]
            border
            border-[#b1b1b1]
            dark:border-[#262626]
            p-3
            sm:p-4
            rounded-2xl
            sm:rounded-3xl
            hidden sm:block
          "
        >
          <div className="flex items-center gap-2 mb-1">
            <FaArrowTrendUp
              className="
                text-base
                sm:text-lg
                text-[#00ff08]
                bg-[#09ff003a]
                dark:text-[#22C55E]
                dark:bg-[#22C55E1A]
                rounded
              "
            />

            <p
              className="
                text-[9px]
                sm:text-[10px]
                text-[#6B7280]
                dark:text-[#A1A1AA]
                uppercase
                tracking-wider
              "
            >
              Remaining
            </p>
          </div>

          <h4
            className="
              text-base
              sm:text-lg
              font-bold
              text-[#00ff08]
              dark:text-[#22C55E]
            "
          >
            <CountUp
              end={3163}
              duration={1.8}
              separator=","
              prefix="₹"
            />
          </h4>
        </div>

        {/* =====================================================
            DAILY AVERAGE
        ====================================================== */}
        <div
          className="
            bg-[#FFFFFF]
            dark:bg-[#151515]
            border
            border-[#b1b1b1]
            dark:border-[#262626]
            p-3
            sm:p-4
            rounded-2xl
            sm:rounded-3xl
            hidden sm:block
          "
        >
          <div className="flex items-center gap-2 mb-1">
            <FaRegCalendarAlt
              className="
                text-base
                sm:text-lg
                text-[#0015ff]
                bg-[#0011ff3a]
                dark:text-[#3B82F6]
                dark:bg-[#3B82F61A]
                rounded
              "
            />

            <p
              className="
                text-[9px]
                sm:text-[10px]
                text-[#6B7280]
                dark:text-[#A1A1AA]
                uppercase
                tracking-wider
              "
            >
              Daily Avg.
            </p>
          </div>

          <h4
            className="
              text-base
              sm:text-lg
              font-bold
              text-[#0015ff]
              dark:text-[#3B82F6]
            "
          >
            <CountUp
              end={105.43}
              duration={1.8}
              separator=","
              prefix="₹"
            />
          </h4>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   MAIN DASHBOARD PREVIEW
============================================================ */

export default function DashboardPreview() {
  const centerControls = useAnimation();

  /* ==========================================================
     CENTER CARD ANIMATION
  ========================================================== */

  useEffect(() => {
    (async () => {
      // Entrance animation
      await centerControls.start({
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.1,
          ease: "easeOut",
        },
      });

      // Continuous floating animation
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
    <div
      className="
        w-full
        mt-5
        lg:mt-0
        relative
        flex
        justify-center
        lg:justify-end
        px-1
        sm:px-6
      "
    >

      {/* ========================================================
          MOBILE VERSION
          < 640px
      ========================================================= */}

      <div
        className="
          sm:hidden
          
        "
      >

        {/* ======================================================
            MOBILE TOP CARDS
        ====================================================== */}

        <div className="grid grid-cols-2 gap-2 mb-3">

          {/* ----------------------------------------------------
              MONTHLY SAVINGS
          ----------------------------------------------------- */}

          <FloatingCard
            wrapperClassName="w-full"
            width={undefined}
            float={{
              amplitude: 5,
              duration: 2.8,
              delay: 0,
            }}
            ariaLabel="Monthly savings preview"
          >
            <div className="flex items-center gap-2">

              <div
                className="
                  w-8
                  h-8
                  bg-green-500/20
                  text-green-400
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  shrink-0
                "
              >
                <MdSavings className="text-lg text-green-400" />
              </div>

              <div className="min-w-0">
                <p
                  className="
                    text-[8px]
                    text-white/40
                    uppercase
                    font-bold
                    truncate
                  "
                >
                  Monthly Savings
                </p>

                <p
                  className="
                    text-sm
                    font-bold
                    text-green-400
                    font-mono
                  "
                >
                  <CountUp
                    end={3354}
                    duration={1.8}
                    separator=","
                    prefix="₹"
                  />
                </p>
              </div>

            </div>
          </FloatingCard>

          {/* ----------------------------------------------------
              TOTAL INCOME
          ----------------------------------------------------- */}

          <FloatingCard
            wrapperClassName="w-full"
            width={undefined}
            float={{
              amplitude: 4,
              duration: 3,
              delay: 0,
            }}
            ariaLabel="Total income preview"
          >
            <div className="flex items-center gap-2">

              <div
                className="
                  w-8
                  h-8
                  bg-[#FDE047]
                  text-black
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  shrink-0
                "
              >
                <MdWallet className="text-lg" />
              </div>

              <div className="min-w-0">
                <p
                  className="
                    text-[8px]
                    text-white/40
                    uppercase
                    font-bold
                    truncate
                  "
                >
                  Total Income
                </p>

                <p
                  className="
                    text-sm
                    font-bold
                    text-white
                    font-mono
                  "
                >
                  <CountUp
                    end={5240}
                    duration={1.8}
                    separator=","
                    prefix="₹"
                  />
                </p>
              </div>

            </div>
          </FloatingCard>

        </div>

        {/* ======================================================
            MOBILE CENTER DASHBOARD
        ====================================================== */}
        <div className="flex justify-center"> 
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={centerControls}
          whileHover={{
            scale: 1.01,
          }}
          className="
            w-[80%]
            md:w-full
            lg:w-full
            
            p-4
            rounded-[28px]
            border
            border-white/20
            shadow-lg
            shadow-[#8f8a8a]
            bg-white/5
            backdrop-blur-sm
            mb-3
          "
          role="img"
          aria-label="Financial dashboard preview"
        >
          <CenterCardContent />
        </motion.div>
        </div>

        {/* ======================================================
            MOBILE BOTTOM CARDS
        ====================================================== */}

        <div className="grid grid-cols-2 gap-4">

          {/* ----------------------------------------------------
              BUDGET SPENT
          ----------------------------------------------------- */}

          <FloatingCard
            wrapperClassName="w-full"
            width={undefined}
            float={{
              amplitude: 4,
              duration: 2.7,
              delay: 0,
            }}
            ariaLabel="Budget spent preview"
          >
            <div className="flex items-center gap-3">

              {/* Circular Progress */}
              <div className="relative w-9 h-9 shrink-0">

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
                    d="
                      M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831
                    "
                  />

                  <path
                    className="stroke-current text-blue-400"
                    strokeWidth="4"
                    strokeDasharray="58, 100"
                    strokeLinecap="round"
                    fill="none"
                    d="
                      M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831
                    "
                  />
                </svg>

                <div
                  className="
                    absolute
                    inset-0
                    flex
                    items-center
                    justify-center
                  "
                >
                  <span className="text-[8px] font-bold text-white">
                    58%
                  </span>
                </div>

              </div>

              <div className="min-w-0">
                <p
                  className="
                    text-[8px]
                    text-white/40
                    uppercase
                    font-bold
                  "
                >
                  Budget Spent
                </p>

                <p
                  className="
                    text-xs
                    font-bold
                    text-white
                    truncate
                  "
                >
                  of ₹7,500
                </p>
              </div>

            </div>
          </FloatingCard>

          {/* ----------------------------------------------------
              RECENT EXPENSE
          ----------------------------------------------------- */}

          <FloatingCard
            wrapperClassName="w-full"
            width={undefined}
            float={{
              amplitude: 4,
              duration: 2.9,
              delay: 0,
            }}
            ariaLabel="Recent expense preview"
          >
            <div className="flex items-center gap-2">

              <div
                className="
                  w-8
                  h-8
                  bg-red-500/20
                  text-red-400
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  shrink-0
                "
              >
                <FiShoppingBag className="text-lg" />
              </div>

              <div className="min-w-0">

                <p
                  className="
                    text-[8px]
                    text-white/40
                    uppercase
                    font-bold
                  "
                >
                  Recent Expense
                </p>


                <p
                  className="
                    text-xs
                    font-bold
                    text-red-400
                    font-mono
                  "
                >
                  -₹1,037
                </p>

              </div>

            </div>
          </FloatingCard>

        </div>
      </div>

      {/* ========================================================
          TABLET / LAPTOP / DESKTOP VERSION
          >= 640px
      ========================================================= */}

      <div
        className="
          hidden
          sm:block
          relative
          w-full
          max-w-[500px]
          h-[480px]
          md:h-[500px]
          lg:h-[440px]
          xl:h-[460px]
        "
      >

        {/* ======================================================
            CENTER DASHBOARD
        ====================================================== */}

        <div
          className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-[80%]
            md:w-[72%]
            lg:w-[72%]
            max-w-[460px]
            z-20
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={centerControls}
            whileHover={{
              scale: 1.02,
            }}
            className="
              w-full
              p-5
              md:p-6
              rounded-[34px]
              lg:rounded-[40px]
              border
              border-white/20
              shadow-lg
              shadow-[#8f8a8a]
              bg-white/5
              backdrop-blur-sm
            "
            style={{
              willChange: "transform",
            }}
            role="img"
            aria-label="Financial dashboard preview"
          >
            <CenterCardContent />
          </motion.div>
        </div>

        {/* ======================================================
            MONTHLY SAVINGS
        ====================================================== */}

        <FloatingCard
          wrapperClassName="
            absolute
            left-2
            top-2
            md:left-0
            md:top-0
            lg:left-[-20px]
            lg:top-[-20px]
          "
          width={170}
          float={{
            amplitude: 8,
            duration: 2.8,
            delay: 0,
          }}
          ariaLabel="Monthly savings preview"
        >
          <div className="flex items-center gap-2 sm:gap-3">

            <div
              className="
                w-9
                h-9
                sm:w-10
                sm:h-10
                bg-green-500/20
                text-green-400
                rounded-xl
                sm:rounded-2xl
                flex
                items-center
                justify-center
                shrink-0
              "
            >
              <MdSavings
                className="
                  text-xl
                  sm:text-2xl
                  text-green-400
                "
              />
            </div>

            <div className="min-w-0">

              <p
                className="
                  text-[9px]
                  sm:text-[10px]
                  text-white/40
                  uppercase
                  font-bold
                  truncate
                "
              >
                Monthly Savings
              </p>

              <p
                className="
                  text-lg
                  sm:text-xl
                  font-bold
                  text-green-400
                  font-mono
                "
              >
                <CountUp
                  end={3354}
                  duration={1.8}
                  separator=","
                  prefix="₹"
                />
              </p>

            </div>

          </div>
        </FloatingCard>

        {/* ======================================================
            TOTAL INCOME
        ====================================================== */}

        <FloatingCard
          wrapperClassName="
            absolute
            right-2
            top-2
            md:right-0
            md:top-0
            lg:right-[-20px]
            lg:top-[-20px]
          "
          width={160}
          float={{
            amplitude: 6,
            duration: 3,
            delay: 0,
          }}
          ariaLabel="Total income preview"
        >
          <div className="flex items-center gap-2 sm:gap-3">

            <div
              className="
                w-9
                h-9
                sm:w-10
                sm:h-10
                bg-[#FDE047]
                text-black
                rounded-xl
                sm:rounded-2xl
                flex
                items-center
                justify-center
                shrink-0
              "
            >
              <MdWallet
                className="
                  text-lg
                  sm:text-xl
                "
              />
            </div>

            <div className="min-w-0">

              <p
                className="
                  text-[9px]
                  sm:text-[10px]
                  text-white/40
                  uppercase
                  font-bold
                  truncate
                "
              >
                Total Income
              </p>

              <p
                className="
                  text-lg
                  sm:text-xl
                  font-bold
                  text-white
                  font-mono
                "
              >
                <CountUp
                  end={5240}
                  duration={1.8}
                  separator=","
                  prefix="₹"
                />
              </p>

            </div>

          </div>
        </FloatingCard>

        {/* ======================================================
            BUDGET SPENT
        ====================================================== */}

        <FloatingCard
          wrapperClassName="
            absolute
            left-2
            bottom-2
            md:left-0
            md:bottom-0
            lg:left-[-20px]
            lg:bottom-[-20px]
          "
          width={180}
          float={{
            amplitude: 5,
            duration: 2.7,
            delay: 0,
          }}
          ariaLabel="Budget spent preview"
        >
          <div className="flex items-center gap-3">

            {/* Circular Progress */}
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 shrink-0">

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
                  d="
                    M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831
                  "
                />

                <path
                  className="stroke-current text-blue-400"
                  strokeWidth="4"
                  strokeDasharray="58, 100"
                  strokeLinecap="round"
                  fill="none"
                  d="
                    M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831
                  "
                />
              </svg>

              <div
                className="
                  absolute
                  inset-0
                  flex
                  items-center
                  justify-center
                "
              >
                <span
                  className="
                    text-[9px]
                    sm:text-[10px]
                    font-bold
                    dark:text-white
                  "
                >
                  <CountUp
                    end={58}
                    duration={1.8}
                    separator=","
                  />
                  %
                </span>
              </div>

            </div>

            <div className="min-w-0">

              <p
                className="
                  text-[9px]
                  sm:text-[10px]
                  text-white/40
                  uppercase
                  font-bold
                "
              >
                Budget Spent
              </p>

              <p
                className="
                  text-base
                  sm:text-lg
                  font-bold
                  text-[#344dca]
                  dark:text-white
                  truncate
                "
              >
                of{" "}
                <CountUp
                  end={7500}
                  duration={1.8}
                  separator=","
                  prefix="₹"
                />
              </p>

            </div>

          </div>
        </FloatingCard>

        {/* ======================================================
            RECENT EXPENSE
        ====================================================== */}

        <FloatingCard
          wrapperClassName="
            absolute
            right-2
            bottom-2
            md:right-0
            md:bottom-0
            lg:right-[-30px]
            lg:bottom-[-20px]
          "
          width={210}
          float={{
            amplitude: 7,
            duration: 2.9,
            delay: 0,
          }}
          ariaLabel="Recent expense preview"
        >
          <div className="flex items-center gap-2 sm:gap-3">

            <div
              className="
                w-9
                h-9
                sm:w-10
                sm:h-10
                bg-red-500/20
                text-red-400
                rounded-xl
                sm:rounded-2xl
                flex
                items-center
                justify-center
                shrink-0
              "
            >
              <FiShoppingBag
                className="
                  text-lg
                  sm:text-xl
                "
              />
            </div>

            <div className="min-w-0">

              <p
                className="
                  text-[9px]
                  sm:text-[10px]
                  text-white/40
                  uppercase
                  font-bold
                "
              >
                Recent Expense
              </p>

              <p
                className="
                  text-xs
                  sm:text-sm
                  font-semibold
                  text-white
                  truncate
                "
              >
                Shopping [D-Mart]
              </p>

              <p
                className="
                  text-sm
                  font-bold
                  text-red-400
                  font-mono
                "
              >
                -₹1,037
              </p>

            </div>

          </div>
        </FloatingCard>

      </div>
    </div>
  );
}