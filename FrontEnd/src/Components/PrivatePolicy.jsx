import React from "react";
import { Link } from "react-router-dom";
import Images from "../Image";
import appIcon from "../Images/appIcon.png";

const PrivacyPolicy = () => {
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
            className="  m-2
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

      {/* Main */}
      <main className="mx-auto max-w-4xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

        {/* Page Header */}
        <div className="border-b border-gray-200 pb-10 dark:border-white/10">

          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#836565] dark:text-[#C9A3A3]">
            Legal
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-400">
            This Privacy Policy explains what information Track My Money
            collects, how that information is used, and how it is handled when
            you use our service.
          </p>

          <p className="mt-5 text-sm text-gray-500 dark:text-gray-500">
            Last updated: October 7, 2026
          </p>
        </div>

        {/* Policy Content */}
        <div className="divide-y divide-gray-200 dark:divide-white/10">

          {/* 01 */}
          <section className="py-10 first:pt-12">
            <h2 className="text-xl font-semibold tracking-tight">
              1. Information We Collect
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">

              <p>
                When you create a Track My Money account, we collect the
                information you provide, including your name, email address,
                password, and profile image when you choose to add one.
              </p>

              <p>
                When you use the application, we collect and store the
                financial information you enter, including your income and
                expense records, budgets, and financial goals.
              </p>

              <p>
                Expense records can include the transaction amount, category,
                sub-category, date, and payment method. Budget records can
                include the budget amount, budget mode, and date. Financial
                goals can include the goal name, description, target amount,
                and completion status.
              </p>

              <p>
                We also store information required to maintain your account,
                including account creation and update timestamps. When you use
                password-reset functionality, the application stores the
                information required to process the password-reset request.
              </p>

            </div>
          </section>

          {/* 02 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              2. How We Use Your Information
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">

              <p>
                We use the information we collect to provide the features and
                functionality of Track My Money and to maintain your account.
              </p>

              <ul className="list-disc space-y-2 pl-5">
                <li>Create and manage your account.</li>
                <li>Authenticate your account.</li>
                <li>Store and display your expenses and income records.</li>
                <li>Manage and display your budgets.</li>
                <li>Manage and display your financial goals.</li>
                <li>Provide financial summaries and related application features.</li>
                <li>Process password-reset requests.</li>
                <li>Maintain, secure, and improve the application.</li>
                <li>Respond to support requests and user inquiries.</li>
              </ul>

            </div>
          </section>

          {/* 03 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              3. Financial Information
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">

              <p>
                Track My Money is designed to help you record and organize
                your personal financial information. The financial data you
                enter is associated with your account so that you can view and
                manage it through the application.
              </p>

              <p>
                Track My Money is a personal finance management tool. It does
                not provide financial, investment, tax, accounting, or legal
                advice.
              </p>

            </div>
          </section>

          {/* 04 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              4. Account and Password Information
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">

              <p>
                Your Track My Money account is protected by the credentials you
                provide when registering. You are responsible for keeping your
                login credentials confidential and for any activity performed
                through your account.
              </p>

              <p>
                Track My Money also stores the information required to process
                password-reset requests when you use the forgot-password
                feature.
              </p>

              <p>
                If you believe that someone has accessed your account without
                your permission, please contact us as soon as possible.
              </p>

            </div>
          </section>

          {/* 05 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              5. Data Security
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">

              <p>
                We take reasonable measures to protect the information stored
                by Track My Money against unauthorized access, alteration,
                disclosure, or destruction.
              </p>

              <p>
                However, no method of storing or transmitting information over
                the internet can be guaranteed to be completely secure.
              </p>

            </div>
          </section>

          {/* 06 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              6. How Your Information Is Shared
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">

              <p>
                We do not sell your personal information.
              </p>

              <p>
                Your information is used to operate Track My Money and provide
                its features. We may disclose information when necessary to
                comply with applicable law, respond to valid legal requests,
                protect the security of the service, or prevent fraud and
                misuse.
              </p>

            </div>
          </section>

          {/* 07 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              7. Data Retention
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">

              <p>
                We retain your account and financial information while it is
                needed to provide Track My Money and maintain your account.
              </p>

              <p>
                When you request deletion of your account, we will take
                reasonable steps to delete the information associated with
                your account, subject to applicable legal or operational
                requirements.
              </p>

            </div>
          </section>

          {/* 08 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              8. Cookies and Browser Storage
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              Track My Money may use cookies, browser storage, or similar
              technologies when required for authentication, preferences, or
              application functionality.
            </p>
          </section>

          {/* 09 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              9. Third-Party Services
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              Track My Money may use third-party infrastructure and services
              to operate parts of the application. Where applicable, these
              services may process information as necessary to provide their
              functionality.
            </p>
          </section>

          {/* 10 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              10. Your Choices and Rights
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">

              <p>
                You can review and manage the information associated with your
                account through the features provided by Track My Money.
              </p>

              <p>
                Depending on your location and applicable law, you may also
                have rights to access, correct, update, or request deletion of
                your personal information.
              </p>

            </div>
          </section>

          {/* 11 */}
          <section className="py-10">
            <h2 className="text-xl font-semibold tracking-tight">
              11. Changes to This Policy
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              We may update this Privacy Policy from time to time to reflect
              changes to Track My Money, our data practices, or applicable
              requirements. Any updated version will be published on this page
              with a revised "Last updated" date.
            </p>
          </section>

          {/* 12 */}
          <section className="py-10 pb-0">
            <h2 className="text-xl font-semibold tracking-tight">
              12. Contact Us
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              If you have questions about this Privacy Policy or how your
              information is handled, please contact us at:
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

export default PrivacyPolicy;