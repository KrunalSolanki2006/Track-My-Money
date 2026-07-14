import { useState, useContext } from "react";
import Images from "../../Image";
import SignInImg from "../../Images/SignIn.png";
import appIcon from "../../Images/appicon.png";
import { useNavigate, NavLink, Link } from "react-router-dom";
import { signIn } from "../../Services/AuthService/AuthServices";
import { CommonContext } from "../../Context/CommonContext";
import { IoMdArrowBack } from "react-icons/io";

function SignIn() {
  const [errors, setErrors] = useState([]);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { setIsLoggedIn } = useContext(CommonContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    try {
      await signIn(formData);
      setIsLoggedIn(true);
      navigate("/Dashboard");
    } catch (err) {
      if (err?.errors) {
        setErrors(err.errors);
      } else {
        setErrors([{ msg: err?.message || "Login failed" }]);
      }
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#FFFFFF] dark:bg-[#0B0B0C] overflow-x-clip">
      <div className="p-4 sm:p-6">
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
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5 mt-2">
          <div className="w-15 h-15">
            <Images photo={appIcon} alt="App Icon" />
          </div>
          <p className="text-2xl min-[900px]:text-4xl font-semibold text-[#6B4F4F] dark:text-[#836565]">
            Track My Money
          </p>
        </div>

        <div>
          <div
            className="bg-[#FFFFFF] dark:bg-[#0F0F0F] flex flex-col min-[1100px]:flex-row gap-0 
                        rounded-2xl border border-[#836565] dark:border-[#674646] 
                        text-[#111827]  dark:text-[#FAFAFA] shadow-lg overflow-hidden"
          >
            <div className="w-full p-5 sm:p-10 flex flex-col justify-center">
              <h2 className="text-2xl min-[900px]:text-3xl font-semibold text-center mb-6">
                Sign in to your account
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
                className="space-y-4 min-[500px]:space-y-5"
              >
                <div>
                  <label htmlFor="email" className="block mb-1 font-semibold">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full px-3 py-2.5 text-base rounded-lg border border-[#D6C2C2] 
                             dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] 
                             focus:outline-none focus:ring-2 focus:ring-[#C9A3A3]"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block mb-1 font-semibold"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full px-3 py-2.5 text-base rounded-lg border border-[#D6C2C2] 
                             dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] 
                             focus:outline-none focus:ring-2 focus:ring-[#C9A3A3]"
                    required
                  />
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
                  className="w-full h-10 min-[900px]:h-11  rounded-lg  font-semibold text-white 
                           bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] 
                           shadow-md hover:shadow-lg transition duration-200 text-base min-[900px]:text-lg"
                >
                  Sign In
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
