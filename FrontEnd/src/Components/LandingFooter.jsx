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

              <p
                className="
    text-2xl  lg:text-3xl font-semibold
    bg-gradient-to-r
    from-[#7A5A5A]
    via-[#9A7B7B]
    to-[#C8A5A5]
    dark:from-[#E8DADA]
    dark:via-[#C9A3A3]
    dark:to-[#9A7B7B]
    bg-clip-text text-transparent
  "
              >
                Track My Money
              </p>
            </div>

            <p className="text-center text-gray-600 dark:text-gray-400">
              Smart AI-powered expense tracker that helps you manage expenses,
              monitor budgets, and achieve your savings goals.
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
                  to="/teams-and-service"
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
            <a
              href="mailto:support@trackmymoney.com"
              className="text-gray-600 hover:text-[#836565] dark:text-gray-400 dark:hover:text-[#C9A3A3] transition-colors"
            >
              support@trackmymoney.com
            </a>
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
