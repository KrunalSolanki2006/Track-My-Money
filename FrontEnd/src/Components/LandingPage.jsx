import { useNavigate } from "react-router-dom";
import Images from "../Image";
import appIcon from "../Images/appIcon.png";
import { motion } from "framer-motion";
import DashboardPreview from "./DashBoardPreview";
import { SiSimpleanalytics } from "react-icons/si";
import { IoMdWallet } from "react-icons/io";
import { FaMoneyBillWave } from "react-icons/fa";
import { MdExtension } from "react-icons/md";
import AnimatedText from "./AnimatedText";
import Footer from "./LandingFooter"

function LandingPage() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.96,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };
  return (
    <>
      <div className="min-h-screen dark:bg-[#0F0F0F] bg-[#FFFFFF] overflow-x-hidden">
        <nav className="fixed top-0 left-0 right-0 z-50 flex  sm:flex-row justify-between gap-4  p-2  bg-white/80 dark:bg-[#0F0F0F]/80 backdrop-blur-md shadow-md">
          <div className="flex  items-center">
            <div className="w-10 h-10 sm:w-14 sm:h-14">
              <Images photo={appIcon} />
            </div>
            <h1 className="font-semibold text-xl sm:text-3xl text-[#6B4F4F] dark:text-[#836565] ">
              Track My Money
            </h1>
            
          </div>

          <div className="flex gap-3">
            <button
              className="border px-4 py-2  text-sm sm:text-xl rounded-l-full rounded-r-full border-[#b1b1b1]  dark:border-[#3A2F2F] text-[#111827] dark:text-[#FAFAFA] hover:border-[#836565] hover:bg-[#F5EDED] bg-[#FFFFFF] dark:bg-[#1A1A1A] dark:hover:bg-[#2B2121] transition duration-200"
              onClick={() => navigate("/SignIn")}
            >
              Sign In
            </button>

            <button
              className="hidden sm:block   px-4 py-2  text-sm sm:text-xl  rounded-l-full rounded-r-full text-white bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] shadow-md hover:shadow-lg transition duration-200"
              onClick={() => navigate("/SignUp")}
            >
              Get Started
            </button>
          </div>
        </nav>

        <section className="pt-24 lg:pt-50 flex flex-col-reverse lg:flex-row items-center justify-between px-4 sm:px-6 lg:px-20 py-10 lg:py-16 gap-8 lg:gap-16">
          <div className="text-center lg:text-left w-full lg:w-1/2">
            <AnimatedText
              text="MANAGE YOUR"
              className="font-semibold text-4xl lg:text-7xl text-[#111827] dark:text-[#F5F5F5] leading-tight text-center lg:text-left"
            />

            <AnimatedText
              text="EXPENSES SMARTLY"
              className="font-semibold text-4xl lg:text-7xl text-[#6B4F4F] dark:text-[#836565] leading-tight text-center lg:text-left"
            />

            <AnimatedText
              text="Track your spending, manage your budget,"
              className="mt-4 sm:mt-5 text-base sm:text-lg tracking-tight text-[#6B7280] dark:text-[#A1A1AA] leading-relaxed"
            />

            <AnimatedText
              text="and grow your savings with a clean and simple expense tracking experience."
              className="sm:mt-5 text-base sm:text-lg tracking-tight text-[#6B7280] dark:text-[#A1A1AA] leading-relaxed"
            />

            <div className="flex gap-5 mt-6 justify-center lg:justify-start">
              <button
                className="px-6 py-3 text-base sm:text-xl font-semibold rounded-l-full rounded-r-full text-white bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] shadow-md hover:shadow-lg transition duration-200"
                onClick={() => navigate("/SignUp")}
              >
                Start Tracking
              </button>
            </div>
          </div>

          <div className="hidden md:block  justify-center w-full lg:w-1/2 mb-6 lg:mb-0">
            <DashboardPreview />
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-20 py-10 lg:py-16">
          <h2 className="text-3xl uppercase sm:text-4xl lg:text-5xl font-bold text-center mb-10 lg:mb-14 text-[#111827] dark:text-[#F5F5F5]">
            Features
          </h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1  lg:grid-cols-2 gap-6 lg:gap-8"
          >
            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: {
                  duration: 0.2,
                },
              }}
              className="backdrop-blur-md p-2 rounded-3xl border bg-[#FFFFFF] dark:bg-[#1A1A1A] border-[#b1b1b1] dark:border-[#262626] shadow-sm hover:border-[#836565]/40 
  hover:shadow-[0_15px_40px_rgba(131,101,101,0.25)] 
"
            >
              <div className="flex items-center  gap-2  m-2 mb-4">
                <motion.div
                  whileHover={{
                    rotate: 8,
                    scale: 1.1,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="w-10 h-10 lg:w-14 lg:h-14 rounded-2xl bg-emerald-500/15 flex items-center justify-center"
                >
                  <FaMoneyBillWave className="text-xl sm:text-3xl text-emerald-500" />
                </motion.div>

                <h3 className="text-2xl lg:text-3xl font-semibold  text-emerald-600 dark:text-emerald-500 ">
                  Expense Tracking
                </h3>
              </div>

              <ul className="space-y-2 text-[#444850] dark:text-[#A1A1AA] text-sm lg:text-lg ml-6 list-disc">
                <li>Add, edit, and delete expenses easily.</li>
                <li>Identify the highest spending days each month.</li>
                <li>Visualize spending across categories with charts.</li>
                <li>Search and filter transactions instantly.</li>
              </ul>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: {
                  duration: 0.2,
                },
              }}
              className="backdrop-blur-md p-2 rounded-3xl border bg-[#FFFFFF] dark:bg-[#1A1A1A] border-[#b1b1b1] dark:border-[#262626] shadow-sm hover:border-[#836565]/40 
  hover:shadow-[0_15px_40px_rgba(131,101,101,0.25)] "
            >
              <div className="flex   items-center  gap-2  m-2 mb-4">
                <motion.div
                  whileHover={{
                    rotate: 8,
                    scale: 1.1,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="w-10 h-10 lg:w-14 lg:h-14 rounded-2xl bg-amber-500/15 flex items-center justify-center"
                >
                  <IoMdWallet className="text-xl sm:text-3xl text-amber-500" />
                </motion.div>
                <h3 className="text-2xl lg:text-3xl font-semibold text-amber-600 dark:text-amber-500">
                  Budget Management
                </h3>
              </div>

              <ul className="space-y-2 text-[#444850] dark:text-[#A1A1AA] text-sm lg:text-lg ml-6 list-disc">
                <li>Set monthly budgets for better financial control.</li>
                <li>Track spending against each budget category.</li>
                <li>Monitor your remaining balance in real time.</li>
                <li>Build healthy financial habits through planning.</li>
              </ul>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: {
                  duration: 0.2,
                },
              }}
              className="backdrop-blur-md p-2 rounded-3xl border bg-[#FFFFFF] dark:bg-[#1A1A1A] border-[#b1b1b1] dark:border-[#262626] shadow-sm hover:border-[#836565]/40 
  hover:shadow-[0_15px_40px_rgba(131,101,101,0.25)] "
            >
              <div className="flex items-center  gap-2  m-2 mb-4">
                <motion.div
                  whileHover={{
                    rotate: 8,
                    scale: 1.1,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="w-10 h-10 lg:w-14 lg:h-14 rounded-2xl bg-blue-500/15 flex items-center justify-center m-2"
                >
                  <SiSimpleanalytics className="text-xl sm:text-3xl text-blue-500" />
                </motion.div>
                <h3 className="text-2xl lg:text-3xl font-semibold  text-blue-600 dark:text-blue-500 ">
                  Savings & Growth
                </h3>
                
              </div>

              <ul className="space-y-2 text-[#444850] dark:text-[#A1A1AA] text-sm lg:text-lg ml-6 list-disc">
                <li>Track your monthly savings effortlessly.</li>
                <li>View average savings over time.</li>
                <li>Analyze savings trends with visual reports.</li>
                <li>Achieve financial goals with smart insights.</li>
              </ul>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: {
                  duration: 0.2,
                },
              }}
              className="backdrop-blur-md p-2 rounded-3xl border bg-[#FFFFFF] dark:bg-[#1A1A1A] border-[#b1b1b1] dark:border-[#262626] shadow-sm hover:border-[#836565]/40 
  hover:shadow-[0_15px_40px_rgba(131,101,101,0.25)] "
            >
              <div className="flex  items-center  gap-2  m-2 mb-4">
                <motion.div
                  whileHover={{
                    rotate: 8,
                    scale: 1.1,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="w-10 h-10 lg:w-14 lg:h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center m-2"
                >
                  <MdExtension className="text-xl sm:text-3xl text-indigo-500" />
                </motion.div>
                <h3 className="text-2xl lg:text-3xl font-semibold  text-indigo-600 dark:text-indigo-500 ">
                  Additional Features
                </h3>
              </div>

              <ul className="space-y-2 text-[#444850] dark:text-[#A1A1AA] text-sm lg:text-lg ml-6 list-disc">
                <li>Light and Dark mode support.</li>
                <li>Advanced date range filtering.</li>
                <li>Multi-month financial tracking.</li>
                <li>Create and manage personal savings goals.</li>
                <li>Responsive design for mobile and desktop.</li>
              </ul>
            </motion.div>
          </motion.div>
        </section>
      </div>

     <Footer></Footer>
    </>
  );
}

export default LandingPage;
