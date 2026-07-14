import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

function MainLayout() {
  const location = useLocation();

  const isLandingPage = location.pathname === "/";

  return (
    <div className="min-h-screen bg-[#FFFFFF] dark:bg-[#0F0F0F] overflow-hidden">
      <AnimatePresence mode="wait">
        {isLandingPage ? (
          <motion.div
            key={location.pathname}
            initial={{
              opacity: 0,
              y: 80,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -40,
            }}
            transition={{
              type: "spring",
              stiffness: 70,
              damping: 18,
            }}
          >
            <Outlet />
          </motion.div>
        ) : (
          <Outlet />
        )}
      </AnimatePresence>
    </div>
  );
}

export default MainLayout;
