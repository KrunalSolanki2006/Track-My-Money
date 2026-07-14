import { Link } from "react-router-dom";
import Images from "../Image";
import appIcon from "../Images/appicon.png";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 dark:border-neutral-800 bg-white dark:bg-[#0f0f0f] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top Section */}
        <div className="grid gap-10 md:grid-cols-3">

          {/* Logo */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-15 h-15">
            <Images photo={appIcon} alt="App Icon" />
          </div>

              <h2 className="text-2xl font-bold text-[#8b6565]">
                Track My Money
              </h2>
            </div>

            <p className="leading-7 text-gray-600 dark:text-gray-400">
              Smart AI-powered expense tracker that helps you manage
              expenses, monitor budgets, and achieve your savings goals.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#8b6565] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/terms"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#8b6565] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>

              <li>
                <Link
                  to="/signin"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#8b6565] transition-colors"
                >
                  Sign In
                </Link>
              </li>

              <li>
                <Link
                  to="/signup"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#8b6565] transition-colors"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Contact
            </h3>

            <p className="text-gray-600 dark:text-gray-400">
              support@trackmymoney.com
            </p>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-neutral-800 flex flex-col md:flex-row justify-between items-center">

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Track My Money. All rights reserved.
          </p>

          <p className="mt-3 md:mt-0 text-sm text-gray-500">
            AI Powered Expense Tracker
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;