import { useNavigate } from "react-router-dom";

import Images from "../Image";
import appIcon from "../Images/appIcon.png";

import { motion } from "framer-motion";

import DashboardPreview from "./DashBoardPreview";

import { SiSimpleanalytics } from "react-icons/si";
import { IoMdWallet } from "react-icons/io";
import { FaMoneyBillWave } from "react-icons/fa";
import { MdExtension } from "react-icons/md";
import { RiRobot2Line } from "react-icons/ri";
import { HiOutlineDocumentReport } from "react-icons/hi";

import AnimatedText from "./AnimatedText";
import Footer from "./LandingFooter";

function LandingPage() {
  const navigate = useNavigate();

  /* =========================================
     FEATURES
  ========================================= */

  const features = [
    {
      number: "1.",
      title: "Expense Tracking",
      icon: FaMoneyBillWave,
      color: "emerald",
      description:
        "Track My Money makes expense management simple with smart expense categorization, quick transaction search and filtering, and clear analytics to help you understand your spending patterns.",
    },

    {
      number: "2.",
      title: "Budget Management",
      icon: IoMdWallet,
      color: "amber",
      description:
        "Track My Money helps you plan and control your spending with monthly and category-wise budgets, real-time budget tracking, overspending alerts, and clear spending comparisons.",
    },

    {
      number: "3.",
      title: "AI Assistant",
      icon: RiRobot2Line,
      color: "violet",
      description:
        "Manage your finances through natural conversations, add expenses using voice commands, get instant spending insights, and receive personalized financial recommendations.",
    },

    {
      number: "4.",
      title: "Savings & Financial Growth",
      icon: SiSimpleanalytics,
      color: "blue",
      description:
        "Build better saving habits by automatically tracking your savings, setting personalized goals, monitoring progress, and understanding your savings trends.",
    },

    {
      number: "5.",
      title: "Insights & Reports",
      icon: HiOutlineDocumentReport,
      color: "cyan",
      description:
        "Get a clear view of your financial performance with daily, monthly, and yearly insights, category-wise analysis, comparisons, PDF reports, and AI-powered recommendations.",
    },

    {
      number: "6.",
      title: "Additional Features",
      icon: MdExtension,
      color: "indigo",
      description:
        "Enjoy a flexible experience with light and dark modes, custom date filtering, multi-month tracking, interactive charts, secure authentication, and responsive design.",
    },
  ];

  /* =========================================
     FEATURE COLORS
  ========================================= */

  const colorStyles = {
    emerald: {
      text: "text-emerald-500",
      bg: "bg-emerald-500/15",
      border: "hover:border-emerald-500/50",
      line: "bg-emerald-500",
      shadow:
        "hover:shadow-[0_8px_30px_rgba(16,185,129,0.15)]",
    },

    amber: {
      text: "text-amber-500",
      bg: "bg-amber-500/15",
      border: "hover:border-amber-500/50",
      line: "bg-amber-500",
      shadow:
        "hover:shadow-[0_8px_30px_rgba(245,158,11,0.15)]",
    },

    violet: {
      text: "text-violet-500",
      bg: "bg-violet-500/15",
      border: "hover:border-violet-500/50",
      line: "bg-violet-500",
      shadow:
        "hover:shadow-[0_8px_30px_rgba(139,92,246,0.15)]",
    },

    blue: {
      text: "text-blue-500",
      bg: "bg-blue-500/15",
      border: "hover:border-blue-500/50",
      line: "bg-blue-500",
      shadow:
        "hover:shadow-[0_8px_30px_rgba(59,130,246,0.15)]",
    },

    cyan: {
      text: "text-cyan-500",
      bg: "bg-cyan-500/15",
      border: "hover:border-cyan-500/50",
      line: "bg-cyan-500",
      shadow:
        "hover:shadow-[0_8px_30px_rgba(6,182,212,0.15)]",
    },

    indigo: {
      text: "text-indigo-500",
      bg: "bg-indigo-500/15",
      border: "hover:border-indigo-500/50",
      line: "bg-indigo-500",
      shadow:
        "hover:shadow-[0_8px_30px_rgba(99,102,241,0.15)]",
    },
  };

  /* =========================================
     CARD ANIMATION
  ========================================= */

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      {/* =========================================
          NAVBAR
      ========================================= */}

      <nav
        className="
          fixed
          top-0
          left-0
          right-0
          z-50
          flex
          justify-between
          items-center
          gap-4
          p-2
          bg-white/80
          dark:bg-[#0F0F0F]
          backdrop-blur-md
        "
      >
        {/* Logo */}

        <div className="flex items-center lg:ml-[5%] lg:mr-[5%]">
          <div className="w-10 h-10 sm:w-14 sm:h-14">
            <Images photo={appIcon} />
          </div>

          <p
            className="
              text-xl
              md:text-2xl
              lg:text-3xl
              font-semibold
              bg-gradient-to-r
              from-[#7A5A5A]
              via-[#9A7B7B]
              to-[#C8A5A5]
              dark:from-[#E8DADA]
              dark:via-[#C9A3A3]
              dark:to-[#9A7B7B]
              bg-clip-text
              text-transparent
            "
          >
            Track My Money
          </p>
        </div>

        {/* Navigation Buttons */}

        <div className="flex items-center">
          <button
            className="
              m-2
              px-2
              py-1
              lg:px-4
              lg:text-lg
              rounded-full
              border
              border-[#b1b1b1]
              dark:border-[#3A2F2F]
              text-[#111827]
              dark:text-[#FAFAFA]
              hover:border-[#836565]
              hover:bg-[#F5EDED]
              bg-white
              dark:bg-[#151515]
              dark:hover:bg-[#2B2121]
              transition
              duration-200
            "
            onClick={() => navigate("/SignIn")}
          >
            Sign In
          </button>

          <button
            className="
              hidden
              sm:block
              m-2
              px-3
              py-1
              text-lg
              rounded-full
              text-white
              bg-[#836565]
              hover:bg-[#6B4F4F]
              dark:bg-[#674646]
              dark:hover:bg-[#613939]
              shadow-md
              hover:shadow-lg
              transition
              duration-200
            "
            onClick={() => navigate("/SignUp")}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <main
        className="
          min-h-screen
          pt-20
          lg:pt-24
          bg-white
          dark:bg-[#0F0F0F]
          overflow-x-hidden
        "
      >
        <div className="ml-[5%] mr-[5%]">
          <section
            className="
              flex
              flex-col
              lg:flex-row
              items-center
              justify-between
              overflow-hidden
            "
          >
            {/* Hero Content */}

            <div className="w-full lg:w-[70%]">
              {/* Badge */}
              
              <div className="flex items-center justify-between w-full h-10">
              <div
                className="
                  inline-flex
                  items-center
                  px-7
                  py-2
                  rounded-full
                  bg-white
                  dark:bg-[#0F0F0F]
                  border
                  border-[#836565]
                  dark:border-[#674646]
                "
              >
                <div className="relative flex size-3 mr-2">
                  <div
                    className="
                      absolute
                      inline-flex
                      h-full
                      w-full
                      animate-ping
                      rounded-full
                      bg-gray-400
                      opacity-75
                    "
                  />

                  <div
                    className="
                      relative
                      inline-flex
                      size-3
                      rounded-full
                      bg-white
                    "
                  />
                </div>

                <p
                  className="
                    text-[#8B6B6B]
                    dark:text-[#A98C8C]
                    text-xs
                    md:text-sm
                    lg:text-sm
                    font-medium
                  "
                >
                  Smart Personal Finance Management
                </p>
              </div>
              </div>

              {/* Hero Text */}

              <div className="text-center lg:text-left">
                <AnimatedText
                  text="MANAGE YOUR"
                  className="
                    font-bold
                    text-4xl
                    lg:text-[80px]
                    text-[#111827]
                    dark:text-[#F5F5F5]
                    leading-tight
                    text-center
                    lg:text-left
                  "
                />

                <AnimatedText
                  text="EXPENSES SMARTLY"
                  className="
                    font-bold
                    text-4xl
                    lg:text-[80px]
                    bg-gradient-to-r
                    from-[#6B4F4F]
                    via-[#8B6B6B]
                    to-[#C9A3A3]
                    bg-clip-text
                    text-transparent
                    dark:from-[#A98C8C]
                    dark:via-[#C9A3A3]
                    dark:to-[#E0C7C7]
                    leading-tight
                    text-center
                    lg:text-left
                  "
                />

                <AnimatedText
                  text="Take a clearer view of your financial life by understanding where your money goes and how you spend it. Manage your expenses, monitor your budget, discover your spending patterns, and make more confident decisions to stay on track with your financial goals."
                  className="
                    mt-4
                    sm:mt-5
                    text-base
                    sm:text-lg
                    text-[#6B7280]
                    dark:text-gray-300
                    leading-relaxed
                    text-center
                    lg:text-left
                  "
                />

                {/* CTA */}

                <div className="flex mt-6 justify-center lg:justify-start">
                  <button
                    className="
                      px-8
                      py-4
                      text-xl
                      lg:text-3xl
                      font-semibold
                      rounded-full
                      text-white
                      bg-[#836565]
                      hover:bg-[#6B4F4F]
                      dark:bg-[#674646]
                      dark:hover:bg-[#613939]
                      shadow-md
                      hover:shadow-lg
                      transition
                      duration-200
                    "
                    onClick={() => navigate("/SignUp")}
                  >
                    Start Tracking
                  </button>
                </div>
              </div>
            </div>

            {/* Dashboard Preview */}

            <div className="w-full lg:w-[60%] hero-dashboard">
              <DashboardPreview />
            </div>
          </section>
        </div>
      </main>

      {/* Section Divider */}

      <div
        className="
          border-t
          border-gray-200
          dark:border-neutral-800
          bg-white
          dark:bg-[#0F0F0F]
          transition-colors
          duration-300
        "
      />

      {/* =========================================
          FEATURES SECTION
      ========================================= */}

      <section
        id="features"
        className="
          relative
          overflow-hidden
          px-5
          sm:px-8
          lg:px-20
          py-20
          lg:py-28
          bg-white
          dark:bg-[#0F0F0F]
        "
      >
        {/* Features Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.6,
          }}
          className="
            text-center
            max-w-3xl
            mx-auto
            mb-16
            lg:mb-24
          "
        >
          <h2
            className="
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-bold
              uppercase
              tracking-tight
              text-[#111827]
              dark:text-[#F5F5F5]
            "
          >
            Features
          </h2>

          <p
            className="
              mt-4
              text-sm
              sm:text-base
              lg:text-lg
              leading-7
              text-[#444850]
              dark:text-gray-400
            "
          >
            Everything you need to track spending, manage budgets,
            and make smarter financial decisions.
          </p>
        </motion.div>

        {/* =========================================
            TIMELINE
        ========================================= */}

        <div className="relative max-w-6xl mx-auto">
          {/* Desktop Center Line */}

          <div
            className="
              hidden
              md:block
              absolute
              left-1/2
              top-0
              bottom-0
              w-px
              -translate-x-1/2
              bg-gray-200
              dark:bg-[#292929]
            "
          />

          {/* Mobile Left Line */}

          <div
            className="
              md:hidden
              absolute
              left-[15px]
              top-0
              bottom-0
              w-px
              bg-gray-200
              dark:bg-[#292929]
            "
          />

          {/* Feature Items */}

          <div className="space-y-12 md:space-y-0">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const styles = colorStyles[feature.color];

              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={feature.number}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  className="
                    relative
                    md:min-h-[230px]
                    flex
                    items-center
                  "
                >
                  {/* =====================================
                      DESKTOP TIMELINE DOT
                  ====================================== */}

                  <div
                    className={`
                      hidden
                      md:block
                      absolute
                      left-1/2
                      top-1/2
                      -translate-x-1/2
                      -translate-y-1/2
                      w-3
                      h-3
                      rounded-full
                      ${styles.line}
                      ring-4
                      ring-white
                      dark:ring-[#0F0F0F]
                      z-20
                    `}
                  />

                  {/* =====================================
                      MOBILE TIMELINE DOT
                  ====================================== */}

                  <div
                    className={`
                      md:hidden
                      absolute
                      left-[9px]
                      top-1/2
                      -translate-y-1/2
                      w-[13px]
                      h-[13px]
                      rounded-full
                      ${styles.line}
                      ring-4
                      ring-white
                      dark:ring-[#0F0F0F]
                      z-20
                    `}
                  />

                  {/* =====================================
                      DESKTOP CARD
                  ====================================== */}

                  <div
                    className={`
                      hidden
                      md:block
                      w-[43%]
                      ${
                        isLeft
                          ? "mr-auto text-right"
                          : "ml-auto text-left"
                      }
                    `}
                  >
                    <FeatureCard
                      feature={feature}
                      Icon={Icon}
                      styles={styles}
                      isLeft={isLeft}
                    />
                  </div>

                  {/* =====================================
                      MOBILE CARD
                  ====================================== */}

                  <div
                    className="
                      md:hidden
                      w-full
                      pl-10
                    "
                  >
                    <FeatureCard
                      feature={feature}
                      Icon={Icon}
                      styles={styles}
                      isLeft={false}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

       <div
        className="
          border-t
          border-gray-200
          dark:border-neutral-800
          bg-white
          dark:bg-[#0F0F0F]
          transition-colors
          duration-300
        "
      />

      <section
      className="
        relative
        overflow-hidden
        px-5
        py-24
        sm:py-28
        lg:py-32
      "
    >
      {/* Subtle background glow */}
      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[500px]
          h-[300px]
          bg-[#836565]/10
          blur-[120px]
          rounded-full
          pointer-events-none
        "
      />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="
          relative
          z-10
          max-w-4xl
          mx-auto
          text-center
        "
      >
        {/* Heading */}

        <h2
          className="
            text-4xl
            sm:text-5xl
            lg:text-6xl
            xl:text-7xl
            font-bold
            tracking-tight
            
            text-white
          "
        >
          Ready to take control of
          <br />

          <span
            className="
           
              font-semibold
              text-[#C9A3A3]
            "
          >
            your money?
          </span>
        </h2>

        {/* Description */}

        <p
          className="
            max-w-2xl
            mx-auto
            mt-6
            text-sm
            sm:text-base
            lg:text-lg
            leading-7
            text-[#A9A9A9]
          "
        >
          Start tracking your expenses, manage your budget, and
          build better financial habits with Track My Money.
        </p>

        {/* Buttons */}

        <div
          className="
            flex
            flex-col
            sm:flex-row
            items-center
            justify-center
            gap-4
            mt-9
          "
        >
          {/* Primary Button */}

          <button
            onClick={() => navigate("/SignUp")}
            className="
              w-full
              sm:w-auto
              min-w-[180px]
              px-7
              py-3.5
              text-white
              bg-[#836565]
              hover:bg-[#6B4F4F]
              dark:bg-[#674646]
              dark:hover:bg-[#613939]

              text-sm
              sm:text-base
              font-semibold
              border
              border-[#836565]
              dark:border-[#674646]
              
              hover:border-[#D7B8B8]
              transition-all
              duration-300
              rounded-r-full
              rounded-l-full
            "
          >
            START TRACKING
          </button>

          {/* Secondary Button */}

          <button
            onClick={() =>
              document
                .getElementById("features")
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
            className="
              w-full
              sm:w-auto
              min-w-[180px]
              px-7
              py-3.5
              text-sm
              sm:text-base
              font-semibold
              border
              border-[#b1b1b1]
              dark:border-[#3A2F2F]
              text-[#111827]
              dark:text-[#FAFAFA]
              hover:border-[#836565]
              hover:bg-[#F5EDED]
              bg-white
              dark:bg-[#151515]
              dark:hover:bg-[#2B2121]
              transition-all
              duration-300
              rounded-r-full
              rounded-l-full
            "
          >
            EXPLORE FEATURES
          </button>
        </div>
      </motion.div>
    </section>

      {/* =========================================
          FOOTER
      ========================================= */}

      <Footer />
    </>
  );
}

/* =========================================
   FEATURE CARD COMPONENT
========================================= */

const FeatureCard = ({
  feature,
  Icon,
  styles,
  isLeft,
}) => {
  return (
    <motion.div
      whileHover={{
        y: -5,
        transition: {
          duration: 0.2,
        },
      }}
      className={`
        relative
        group
        rounded-2xl
        border
        border-gray-200
        dark:border-[#202020]
        bg-white
        dark:bg-[#151515]
        p-5
        sm:p-6
        transition-all
        duration-300
        ${styles.border}
        ${styles.shadow}
      `}
    >
      {/* =====================================
          DESKTOP CONNECTOR
      ====================================== */}

      <div
        className={`
          hidden
          md:block
          absolute
          top-1/2
          -translate-y-1/2
          w-10
          h-px
          ${styles.line}
          opacity-40
          ${
            isLeft
              ? "-right-10"
              : "-left-10"
          }
        `}
      />

      {/* =====================================
          CARD HEADER
      ====================================== */}

      <div
        className={`
          flex
          items-center
          gap-4
          mb-4
          ${
            isLeft
              ? "md:flex-row-reverse"
              : "flex-row"
          }
        `}
      >
        {/* Icon */}

        <motion.div
          whileHover={{
            rotate: 8,
            scale: 1.08,
          }}
          transition={{
            duration: 0.2,
          }}
          className={`
            flex
            shrink-0
            items-center
            justify-center
            w-12
            h-12
            sm:w-14
            sm:h-14
            rounded-2xl
            ${styles.bg}
          `}
        >
          <Icon
            className={`
              text-2xl
              sm:text-3xl
              ${styles.text}
            `}
          />
        </motion.div>

        {/* Number + Title */}

        <div
          className={`
            ${
              isLeft
                ? "md:text-right"
                : "text-left"
            }
          `}
        >
          <div className="flex gap-3 ">
          <span
            className={`
              block
               text-xl
              sm:text-2xl
              lg:text-3xl
              font-semibold

              ${styles.text}
              
            `}
          >
            {feature.number}
          </span>

          <h3
            className="
              text-lg
              sm:text-xl
              lg:text-2xl
              font-semibold
              text-[#111827]
              dark:text-white
            "
          >
            {feature.title}
          </h3>
          </div>
        </div>
      </div>

      {/* =====================================
          DESCRIPTION
      ====================================== */}

      <p
        className={`
          text-sm
          sm:text-base
          leading-6
          text-[#555B65]
          dark:text-gray-400
          ${
            isLeft
              ? "md:text-right"
              : "text-left"
          }
        `}
      >
        {feature.description}
      </p>

      
    </motion.div>

    

    
  );
};

export default LandingPage;