import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signUp, verifyOtp } from "../../Services/AuthService/AuthServices";
import Images from "../../Image";
import AuthUI from "../../Images/AuthPage.png";
import appIcon from "../../Images/appicon.png";
import { IoMdArrowBack } from "react-icons/io";

function SignUp() {
  const navigate = useNavigate();

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState("");

  const [errors, setErrors] = useState([]);

  const handleChange = (e) => {
    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors([]);

    try {
      const response = await signUp(signupData);

      if (response.success) {
        setShowOtpModal(true);
      }
    } catch (err) {
      if (err?.errors) {
        setErrors(err.errors);
      } else if (err?.message) {
        setErrors([{ msg: err.message }]);
      } else {
        setErrors([{ msg: "Signup failed" }]);
      }
    }
  };

  const verifyOtpHandler = async () => {
    try {
      const response = await verifyOtp({
        email: signupData.email,
        otp,
      });

      if (response.success) {
        navigate("/SignIn");
      }
    } catch (err) {
      setErrors([
        {
          msg: err?.message || "Invalid OTP",
        },
      ]);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#FFFFFF] dark:bg-[#0B0B0C] overflow-x-clip">
      <div className="p-4 sm:p-6">
        <button
          onClick={() => navigate("/")}
          className="group flex items-center gap-3 rounded-2xl px-3 py-2 transition-all duration-300"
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

      <div className="flex-1 flex flex-col justify-start min-[900px]:justify-center items-center px-4 pb-6">
        <div className="flex items-center gap-1 mb-5">
          <div className="w-15 h-15">
            <Images photo={appIcon} alt="App Icon" />
          </div>
          <p className="text-2xl  sm:text-4xl font-semibold text-[#6B4F4F] dark:text-[#836565]">
            Track My Money
          </p>
        </div>
        <div>
          {showOtpModal ? (
            <div className="  flex items-center justify-center px-4">
              <div className="bg-[#FFFFFF] dark:bg-[#171717] w-full max-w-md rounded-2xl p-6 shadow-2xl">
                <h2 className="text-2xl font-bold text-center mb-4 text-[#6B4F4F]">
                  Verify OTP
                </h2>

                <p className="text-center text-sm text-gray-500 mb-5">
                  Enter the OTP sent to your email
                </p>

                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter OTP"
                  className="w-full border border-[#D6C2C2] dark:border-[#3A2F2F] rounded-2xl px-4 py-3 text-center text-2xl tracking-[12px] bg-[#FFFFFF] dark:bg-[#0F0F0F] text-[#111827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] focus:border-[#6B4F4F]"
                />

                <button
                  onClick={verifyOtpHandler}
                  className="w-full mt-5 py-3 rounded-2xl bg-[#836565] hover:bg-[#6B4F4F] text-white font-semibold"
                >
                  Verify OTP
                </button>
              </div>
            </div>
          ) : (
            <div
              className="bg-[#FFFFFF] dark:bg-[#0F0F0F] flex flex-col lg:flex-row 
                        rounded-2xl sm:rounded-4xl border border-[#836565] dark:border-[#674646] 
                        text-[#111827]  dark:text-[#FAFAFA] shadow-lg overflow-hidden"
            >
              <div className="w-full  p-5 lg:p-10   flex flex-col justify-center">
                <h2 className="text-2xl min-[900px]:text-3xl font-semibold text-center mb-6">
                  Sign up to your account
                </h2>

                {errors.length > 0 && (
                  <div className="mb-4 text-red-600 dark:text-red-400 text-sm">
                    {errors.map((err, idx) => (
                      <p key={idx}>{err.msg}</p>
                    ))}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex flex-col">
                    <label
                      htmlFor="name"
                      className="font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full Name"
                      value={signupData.name}
                      onChange={handleChange}
                      className="border px-3 py-2 w-full  rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base   bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
                      required
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email address"
                      value={signupData.email}
                      onChange={handleChange}
                      className="border px-3 py-2  w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base  bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
                      required
                    />
                  </div>

                  <div className="flex flex-col">
                    <div className="flex items-center justify-between mb-1">
                      <label className="font-bold text-[#6B7280] dark:text-[#FAFAFA]">
                        Password
                      </label>
                    </div>
                    <input
                      type="password"
                      name="password"
                      placeholder="Create a strong password"
                      value={signupData.password}
                      onChange={handleChange}
                      className="border px-3 py-2  w-full  rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base   bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] 
              focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
                      required
                    />
                  </div>

                  <div className="flex flex-col">
                    <label
                      htmlFor="confirmpassword"
                      className="font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1"
                    >
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      name="confirmpassword"
                      placeholder="Re-enter your password"
                      value={signupData.confirmpassword}
                      onChange={handleChange}
                      className="border px-3 py-2 mb-4  w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base   bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] 
              focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-10 min-[900px]:h-11  rounded-lg text-lg font-semibold text-white 
                           bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] 
                           shadow-md hover:shadow-lg transition duration-200"
                  >
                    Sign Up
                  </button>
                </form>

                <p className="text-sm mt-6 text-center text-[#6B7280] dark:text-[#A1A1AA]">
                  Already have an account?{" "}
                  <Link
                    to="/SignIn"
                    className="font-semibold hover:underline text-[#836565]"
                  >
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SignUp;
