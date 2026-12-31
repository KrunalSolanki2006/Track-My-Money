import { useState, useContext } from "react";
import Images from "../../Image";
import appIcon from "../../Images/appicon.png";
import { useNavigate, NavLink, Link } from "react-router-dom";
import { signIn } from "../../Services/AuthService/AuthServices";
import { CommonContext } from "../../Context/CommonContext";
import { IoMdArrowBack } from "react-icons/io";
import { FiMail, FiLock, } from "react-icons/fi";
import TextType from "./TextType";
import { getProfileData } from "../../Services/MyProfileService/ProfileService";

function SignIn() {
  const [errors, setErrors] = useState([]);
  const [signing, setsigning] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { setIsLoggedIn, setUserInfo } = useContext(CommonContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    try {
      setsigning(true);
      await signIn(formData);
      const userInfo = await getProfileData();

      setUserInfo(userInfo);
      setIsLoggedIn(true);
      navigate("/Dashboard");
    } catch (err) {
      if (err?.errors) {
        setErrors(err.errors);
      } else {
        setErrors([{ msg: err?.message || "Login failed" }]);
      }
    } finally {
      setsigning(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#FFFFFF] dark:bg-[#0B0B0C] overflow-x-clip">
      <div className="p-4 mb-5 md:mb-0 lg:mb-0 ">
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

      <div className="flex-1 flex flex-col justify-start min-[900px]:justify-center items-center px-4 pb-6">
        <div className="flex items-center gap-2 sm:gap-3 mb-8 ">
          <div className="w-15 h-15 md:w-18 md:h-18 lg:w-20 lg:h-20">
            <Images photo={appIcon} alt="App Icon" />
          </div>
          <TextType
            className="text-2xl md:text-4xl lg:text-5xl font-semibold bg-gradient-to-r from-[#7A5A5A] via-[#9A7B7B] to-[#C8A5A5] dark:from-[#E8DADA] dark:via-[#C9A3A3] dark:to-[#9A7B7B] bg-clip-text text-transparent leading-relaxed inline-block"
            texts={["Track My Money"]}
            speed={90}
            pauseDuration={1500}
            cursorCharacter="|"
          />
        </div>

        <div>
          <div
            className="bg-[#FFFFFF] dark:bg-[#0F0F0F] flex flex-col min-[1100px]:flex-row gap-0 
                        rounded-2xl border border-[#836565] dark:border-[#674646] 
                        text-[#111827]  dark:text-[#FAFAFA] shadow-lg overflow-hidden"
          >
            <div className="w-full  p-5 flex flex-col justify-center">
              <h2 className="text-2xl min-[900px]:text-3xl font-semibold text-center mb-6 ">
                Login to your account
              </h2>

              {errors.length > 0 && (
                <div className="mb-4 text-red-600 dark:text-red-400 text-sm">
                  {errors.map((err, idx) => (
                    <p key={idx}>{err.msg}</p>
                  ))}
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="space-y-4 min-[500px]:space-y-5 mt-5"
              >
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#111827]  dark:text-[#FAFAFA]  mb-2"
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

                <div>
                  <label className="block text-sm font-semibold text-[#111827]  dark:text-[#FAFAFA]  mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                      <FiLock />
                    </span>
                    <input
                      type="password"
                      name="password"
                      placeholder="Enter password"
                      value={formData.password}
                      onChange={handleChange}
                      className="pl-10 pr-10 py-3 w-full rounded-lg border border-[#D6C2C2] dark:border-[#3A2F2F] bg-white dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] focus:border-[#6B4F4F]"
                      required
                    />
                  </div>
                </div>

                <div className="text-right">
                  <NavLink
                    to="/forgetPassword"
                    className="text-sm underline hover:font-semibold"
                  >
                    Forgot Password?
                  </NavLink>
                </div>

                <button
                  type="submit"
                  disabled={signing}
                  className={`mt-5 w-full h-10 lg:h-11 rounded-lg font-semibold text-white shadow-md transition duration-200 text-base min-[900px]:text-lg ${ 
                  signing
                  ? "bg-[#836565]/60 dark:bg-[#674646]/60 cursor-not-allowed"
                 : "bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] hover:shadow-lg cursor-pointer"}`}
                >
                  {signing ? "Signing..." : "Sign In"}
                </button>
              </form>

              <p className="text-sm mt-6 text-center text-[#6B7280] dark:text-[#A1A1AA]">
                Don’t have an account?{" "}
                <Link
                  to="/SignUp"
                  className="font-semibold hover:underline text-[#836565] "
                >
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
