import React from "react";
import { Link } from "react-router-dom";
import Images from "../Image";
import appIcon from "../Images/appIcon.png";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-white text-[#171717] dark:bg-[#0F0F0F] dark:text-white">

      {/* Header */}
      <header className="border-b border-gray-200 dark:border-white/10">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between p-2">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-1">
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
          </Link>

          {/* Back to Home */}
          <Link
            to="/"
            className=" m-2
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
              text-xs
              md:text-lg
              lg:text-lg"
          >
            Back to home
          </Link>

        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

        {/* Page Header */}
        <div className="border-b border-gray-200 pb-10 dark:border-white/10">

          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#836565] dark:text-[#C9A3A3]">
            Legal
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Terms of Service
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-400">
            These Terms of Service explain the rules and conditions that apply
            when you create an account or use Track My Money.
          </p>

          <p className="mt-5 text-sm text-gray-500 dark:text-gray-500">
            Last updated: October 7, 2026
          </p>
        </div>

        {/* Terms Content */}
        <div className="divide-y divide-gray-200 dark:divide-white/10">

          {/* 01 */}
          <section className="py-10 first:pt-12">
            <h2 className="text-xl font-semibold tracking-tight">
              1. Acceptance of Terms
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              <p>
                By creating an account or using Track My Money, you agree to
                these Terms of Service and our Privacy Policy.
              </p>

              <p>
                If you do not agree with these terms, please do not create an
                account or use the service.
              </p>
            </div>
          </section>

          {/* 02 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              2. About Track My Money
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              <p>
                Track My Money is a personal finance management application
                that helps you record, organize, and review your income,
                expenses, budgets, and financial goals.
              </p>

              <p>
                The service is intended to help you manage your personal
                finances. It does not provide professional financial,
                investment, tax, accounting, or legal advice.
              </p>
            </div>
          </section>

          {/* 03 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              3. Your Account
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              <p>
                To use features that require an account, you must provide
                accurate and complete information when registering.
              </p>

              <p>
                You are responsible for keeping your account credentials
                confidential and for activities performed through your
                account.
              </p>

              <p>
                You should notify us promptly if you believe your account has
                been accessed or used without your permission.
              </p>
            </div>
          </section>

          {/* 04 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              4. Acceptable Use
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">

              <p>
                You agree to use Track My Money only for lawful purposes and
                in a way that does not interfere with the service or other
                users.
              </p>

              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Do not attempt to gain unauthorized access to the service or
                  another user's account.
                </li>

                <li>
                  Do not interfere with, disrupt, or damage the application.
                </li>

                <li>
                  Do not attempt to bypass security or authentication
                  mechanisms.
                </li>

                <li>
                  Do not upload or distribute malicious software or content.
                </li>

                <li>
                  Do not misuse the features or infrastructure of the service.
                </li>
              </ul>

            </div>
          </section>

          {/* 05 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              5. Your Financial Data
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              <p>
                You are responsible for the accuracy of the financial
                information you enter into Track My Money.
              </p>

              <p>
                You should review your transactions, budgets, and financial
                goals carefully and maintain a personal backup of information
                that is important to you.
              </p>

              <p>
                Track My Money does not independently verify the financial
                information entered by users.
              </p>
            </div>
          </section>

          {/* 06 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              6. Financial Disclaimer
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              <p>
                Track My Money provides tools for recording, organizing, and
                reviewing financial information.
              </p>

              <p>
                The application does not provide personalized financial,
                investment, tax, accounting, or legal advice.
              </p>

              <p>
                Any totals, calculations, summaries, charts, or other
                information displayed by Track My Money is provided for
                informational and personal management purposes only.
              </p>
            </div>
          </section>

          {/* 07 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              7. Service Availability
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              We work to keep Track My Money available and reliable, but we
              cannot guarantee that the service will always be available,
              uninterrupted, secure, or error-free. Maintenance, updates,
              technical issues, or circumstances outside our reasonable
              control may temporarily affect the service.
            </p>
          </section>

          {/* 08 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              8. Changes to the Service
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              We may add, change, suspend, or remove features of Track My Money
              as the product develops. We may also make changes to the
              service when necessary for security, maintenance, legal, or
              operational reasons.
            </p>
          </section>

          {/* 09 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              9. Account Suspension or Termination
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              <p>
                We may suspend or terminate an account if we reasonably
                believe that the account is being used in violation of these
                Terms, applicable law, or in a way that could harm the service
                or other users.
              </p>

              <p>
                You may stop using Track My Money or request deletion of your
                account at any time.
              </p>
            </div>
          </section>

          {/* 10 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              10. Intellectual Property
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              <p>
                Track My Money, including its name, branding, interface,
                design, software, and original content, belongs to the
                respective owner and is protected by applicable intellectual
                property laws.
              </p>

              <p>
                You may use the service for its intended purpose, but you may
                not copy, modify, distribute, reproduce, or commercially
                exploit protected parts of the service without appropriate
                authorization.
              </p>
            </div>
          </section>

          {/* 11 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              11. Limitation of Liability
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              To the extent permitted by applicable law, Track My Money will
              not be responsible for losses arising from reliance on
              information displayed by the application, temporary service
              interruptions, technical issues, or circumstances outside our
              reasonable control.
            </p>
          </section>

          {/* 12 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              12. Third-Party Services
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              Track My Money may use third-party services or infrastructure to
              support certain parts of the application. Your use of those
              services may also be subject to the terms and policies of the
              respective providers.
            </p>
          </section>

          {/* 13 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              13. Changes to These Terms
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              We may update these Terms of Service from time to time to
              reflect changes to Track My Money, our services, or applicable
              requirements. When we make changes, the updated version will be
              published on this page with a revised "Last updated" date.
            </p>
          </section>

          {/* 14 */}
          <section className="py-10 pb-0">
            <h2 className="text-xl font-semibold tracking-tight">
              14. Contact Us
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              If you have questions about these Terms of Service, please
              contact us at:
            </p>

            <a
              href="mailto:support@trackmymoney.com"
              className="mt-4 inline-block text-[15px] font-medium text-[#836565] underline-offset-4 hover:underline dark:text-[#C9A3A3]"
            >
              support@trackmymoney.com
            </a>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">

          <p>
            © 2026 Track My Money. All rights reserved.
          </p>

          <div className="flex gap-5">
            <Link
              to="/privacy-policy"
              className="transition-colors hover:text-[#836565] dark:hover:text-[#C9A3A3]"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-of-service"
              className="transition-colors hover:text-[#836565] dark:hover:text-[#C9A3A3]"
            >
              Terms of Service
            </Link>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default TermsOfService;