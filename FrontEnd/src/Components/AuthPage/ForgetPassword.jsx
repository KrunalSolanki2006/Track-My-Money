import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  sendOTP,
  verifyOTP,
  resetPassword,
} from "../../Services/AuthService/AuthServices";
import Loader from "../Loader";
import Images from "../../Image";
import appIcon from "../../Images/appicon.png";
import { IoMdArrowBack } from "react-icons/io";
import TextType from "./TextType";
import { FiMail, FiUser, FiLock, FiEye } from "react-icons/fi";

function ForgetPassword() {
  const [errors, setErrors] = useState([]);
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [isLoading, Loading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = async () => {
    Loading(true);
    setErrors([]);

    try {
      if (step === 1) {
        await sendOTP(formData.email);
        setStep(2);
        Loading(false);
      } else if (step === 2) {
        await verifyOTP(formData.email, formData.otp);
        setStep(3);
        Loading(false);
      } else if (step === 3) {
        if (formData.password !== formData.confirmPassword) {
          setErrors([{ msg: "Passwords do not match" }]);
          return;
        }
        await resetPassword(
          formData.email,
          formData.otp,
          formData.password,
          formData.confirmPassword,
        );
        navigate("/SignIn");
        Loading(false);
      }
    } catch (err) {
      if (err.errors) {
        setErrors(err.errors);
      } else if (err.message) {
        setErrors([{ msg: err.message }]);
      } else {
        setErrors([{ msg: "Something went wrong" }]);
      }
    } finally {
      Loading(false);
    }
  };

  const handleBack = () => setStep((s) => s - 1);

  return (
    <div className="min-h-dvh flex flex-col bg-[#EFEFEF] dark:bg-[#0B0B0C] overflow-x-clip">
      
        <div className="p-4 mb-5 md:mb-0 lg:mb-0">
          <button
            onClick={() => navigate("/")}
            className="group flex items-center gap-3 rounded-2xl px-3 py-2 transition-all duration-300 "
          >
            <div className="flex items-center justify-center rounded-full p-1 bg-[#836565] dark:bg-[#6B4F4F] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:-translate-x-1">
              <IoMdArrowBack
                size={22}
                className="text-white dark:text-[#F5F5F5]"
              />
            </div>

            <p className="font-semibold text-base sm:text-lgtext-[#111827] dark:text-[#D4D4D4] transition-colors duration-300">
              Back to Home
            </p>
          </button>
        </div>
      

      <div className="flex-1 flex flex-col justify-start sm:justify-center items-center px-4 pb-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-15 h-15 md:w-18 md:h-18 lg:w-20 lg:h-20">
            <Images photo={appIcon} alt="App Icon" />
          </div>
          <TextType
            className="
    text-2xl md:text-4xl lg:text-5xl font-semibold
    bg-gradient-to-r
    from-[#7A5A5A]
    via-[#9A7B7B]
    to-[#C8A5A5]
    dark:from-[#E8DADA]
    dark:via-[#C9A3A3]
    dark:to-[#9A7B7B]
    bg-clip-text text-transparent
  "
            texts={["Track My Money"]}
            speed={90}
            pauseDuration={1500}
            cursorCharacter="|"
          />
        </div>
        <div className="w-full max-w-md    bg-white dark:bg-[#1F1F1F] rounded-2xl dark:border-[#674646] border-[#836565] border p-5 sm:p-10 ">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-2xl font-bold text-gray-700 dark:text-[#FAFAFA]">
            Password reset
          </h2>
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-6">
            Follow the steps to reset your password
          </p>

          <div className="flex justify-between gap-2 mb-6">
            {["Email", "OTP", "Reset"].map((label, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div
                  className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full  text-xs sm:text-sm font-bold
            ${
              step >= i + 1
                ? "bg-[#836565] text-white"
                : "bg-gray-300 text-gray-600"
            }`}
                >
                  {i + 1}
                </div>
                <span className="text-[11px] sm:text-xs mt-1 text-gray-500 dark:text-gray-400">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {errors.length > 0 && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-700 p-2 rounded mb-4">
              {errors.map((err, i) => (
                <p key={i} className="text-red-600 dark:text-red-400 text-sm">
                  {err.msg}
                </p>
              ))}
            </div>
          )}

          {isLoading ? (
            <div className="flex justify-center py-10">
              <Loader />
            </div>
          ) : (
            <div className="transition-all duration-300 ease-in-out ">
              {step === 1 && (
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#111827]  dark:text-[#FAFAFA] "
                  >
                    Email
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                      <FiMail />
                    </span>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10 pr-3 py-3 w-full rounded-lg border border-[#D6C2C2] dark:border-[#3A2F2F] bg-white dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] focus:border-[#6B4F4F]"
                      required
                    />
                  </div>
                </div>
              )}
              {step === 2 && (
                <div className="flex flex-col gap-2 py-4">
                  <p className="text-sm sm:text-base  font-semibold text-gray-700 dark:text-[#FAFAFA]">
                    OTP sent to{" "}
                    <b className="text-sm text-gray-500 dark:text-gray-400 font-semibold break-all">
                      {formData.email}
                    </b>
                  </p>

                  <label className="font-semibold text-gray-700 dark:text-[#FAFAFA] mt-4">
                    OTP
                  </label>

                  <input
                    type="text"
                    name="otp"
                    placeholder="Enter OTP"
                    value={formData.otp}
                    onChange={handleChange}
                    className="border w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA]  px-3 py-2.5 text-base   bg-white dark:bg-[#171717] focus:outline-none focus:ring-2  focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] 
              focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200 "
                    required
                  />
                </div>
              )}
              {step === 3 && (
                <>
                  <div className="py-4">
                    <label className="block text-sm font-semibold text-[#111827]  dark:text-[#FAFAFA]  mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                        <FiLock />
                      </span>
                      <input
                        type="password"
                        name="password"
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={handleChange}
                        className="pl-10 pr-10 py-3 w-full rounded-lg border border-[#D6C2C2] dark:border-[#3A2F2F] bg-white dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] focus:border-[#6B4F4F]"
                        required
                      />
                    </div>
                    <p className="text-xs text-gray-500 mb-3">
                      Must be at least 8 characters
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#111827]  dark:text-[#FAFAFA]  mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                        <FiLock />
                      </span>
                      <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Re-enter your password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="pl-10 pr-10 py-3 w-full rounded-lg border border-[#D6C2C2] dark:border-[#3A2F2F] bg-white dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] focus:border-[#6B4F4F]"
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="flex flex-row gap-3 items-center justify-center">
                {step > 1 ? (
                  <button
                    type="submit"
                    className="w-50 h-10 min-[900px]:h-11  rounded-lg  font-semibold text-white 
                           bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] 
                           shadow-md hover:shadow-lg transition duration-200 text-base min-[900px]:text-lg mt-4"
                    onClick={handleBack}
                  >
                    back
                  </button>
                ) : (
                  <div />
                )}

                <button
                  type="submit"
                  className="w-50  h-10 min-[900px]:h-11  rounded-lg  font-semibold text-white 
                           bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] 
                           shadow-md hover:shadow-lg transition duration-200 text-base min-[900px]:text-lg mt-4"
                  onClick={handleNext}
                >
                  {step === 3 ? "Rest Password" : "Next"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForgetPassword;
