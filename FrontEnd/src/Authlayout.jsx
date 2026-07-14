import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

function AuthLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#FAF7F7] dark:bg-[#0F0F0F]">
      <AnimatePresence mode="wait">
        <motion.div
        key={location.pathname}
initial={{ opacity: 0, y: 40 }}   // start from bottom
animate={{ opacity: 1, y: 0 }}    // move to center
exit={{ opacity: 0, y: -20 }}     // exit slightly upward
transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default AuthLayout;