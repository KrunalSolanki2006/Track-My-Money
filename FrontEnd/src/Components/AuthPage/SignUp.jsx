import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signUp } from "../../Services/AuthService/AuthServices";
import Images from "../../Image";
import appIcon from "../../Images/appicon.png";
import { IoMdArrowBack } from "react-icons/io";
import { FiMail, FiUser, FiLock } from "react-icons/fi";
import TextType from "./TextType";
import toast from "react-hot-toast";

function SignUp() {
  const navigate = useNavigate();

  const [signingUp, setsigningUp] = useState(false);

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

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
    setsigningUp(true);
    const res = await signUp(signupData);

    const isDarkMode = document.documentElement.classList.contains("dark");

if (res.success) {
  toast.success("Your account has been created successfully! 🎉", {
    duration: 4500,
    position: "top-center",

    style: {
      background: isDarkMode ? "#1C3028" : "#F0F7F1",
      color: isDarkMode ? "#D1F0DA" : "#365C46",

      border: isDarkMode
        ? "1px solid #365A46"
        : "1px solid #C8DEC9",

      borderLeft: isDarkMode
        ? "4px solid #8FC9A3"
        : "4px solid #6B9B78",

      borderRadius: "14px",
      padding: "15px 20px",
      fontSize: "14px",
      fontWeight: "500",
      lineHeight: "1.6",

      boxShadow: isDarkMode
        ? "0 8px 28px rgba(0, 0, 0, 0.3)"
        : "0 8px 24px rgba(54, 92, 70, 0.12)",

      maxWidth: "420px",
    },

    iconTheme: {
      primary: isDarkMode ? "#8FC9A3" : "#6B9B78",
      secondary: isDarkMode ? "#1C3028" : "#F0F7F1",
    },
  });
}
    
  navigate("/SignIn")
  } catch (err) {
    if (err?.errors) {
      setErrors(err.errors);
    } else if (err?.message) {
      setErrors([{ msg: err.message }]);
    } else {
      setErrors([{ msg: "Signup failed" }]);
    }
  } finally {
      setsigningUp(false);
    }
};

  return (
    <div className="min-h-dvh flex flex-col bg-gradient-to-r from-white to-[#fffaf8] dark:from-[#070707] dark:to-[#050505]">
      {/* Top toolbar */}
      <div className="p-4 mb-5 md:mb-0 lg:mb-0">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 rounded-2xl px-3 py-2 transition-transform duration-200 hover:-translate-x-1"
        >
          <div className="flex items-center justify-center rounded-full p-1 bg-[#836565] dark:bg-[#6B4F4F] shadow-md transition-transform duration-200">
            <IoMdArrowBack size={20} className="text-white" />
          </div>
          <p className="font-semibold text-base text-[#111827] dark:text-[#D4D4D4]">
            Back to Home
          </p>
        </button>
      </div>

      {/* Centered content */}
      <div className="flex flex-col items-center justify-center min-[900px]:items-center  px-6 pb-16">
        <div className="flex justify-center items-center">
          <div className="w-15 h-15 md:w-18 md:h-18 lg:w-20 lg:h-20">
            <Images photo={appIcon} />
          </div>
          <TextType
            className="
    text-2xl md:text-4xl lg:text-5xl font-semibold
    bg-gradient-to-r
    from-[#7A5A5A] via-[#9A7B7B] to-[#C8A5A5]
    dark:from-[#E8DADA] dark:via-[#C9A3A3] dark:to-[#9A7B7B]
    bg-clip-text text-transparent
    leading-relaxed
    inline-block  
  "
            texts={["Track My Money"]}
            speed={90}
            pauseDuration={1500}
            cursorCharacter="|"
          />
        </div>

        {/* Card */}
        <div className="mt-10 bg-white dark:bg-[#0F0F0F] rounded-3xl shadow-2xl border border-[#836565] dark:border-[#674646]  overflow-hidden">
          <div className="p-5">
            {/* Brand + Title */}
            <div className="text-center mb-2">
              <h2 className="text-2xl md:text-3xl font-semibold mt-3 text-[#111827]  dark:text-[#FAFAFA]">
                Create Account
              </h2>
              <p className="text-sm text-gray-400">
  Create your account with your name, email, and password.
</p>
            </div>
               
               {errors.length > 0 && (
                <div className="mb-4 text-red-600 dark:text-red-400 text-sm">
                  {errors.map((err, idx) => (
                    <p key={idx}>{err.msg}</p>
                  ))}
                </div>
              )}
  

               
                <form onSubmit={handleSubmit} className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                     <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold text-[#111827]  dark:text-[#FAFAFA]  mb-2"
                      >
                        Name
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                          <FiUser />
                        </span>
                        <input
                          type="text"
                          name="name"
                          id="name"
                          placeholder="Enter Your Name"
                          value={signupData.name}
                          onChange={handleChange}
                          className="pl-10 pr-3 py-3 w-full rounded-lg border border-[#D6C2C2] dark:border-[#3A2F2F] bg-white dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] focus:border-[#6B4F4F]"
                          required
                        />
                      </div>
                    </div>
                    
                    {/* Email */}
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
                          value={signupData.email}
                          onChange={handleChange}
                          className="pl-10 pr-3 py-3 w-full rounded-lg border border-[#D6C2C2] dark:border-[#3A2F2F] bg-white dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] focus:border-[#6B4F4F]"
                          required
                        />
                      </div>
                    </div>

                    {/* Username */}
                   

                    {/* Password */}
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
                          value={signupData.password}
                          onChange={handleChange}
                          className="pl-10 pr-10 py-3 w-full rounded-lg border border-[#D6C2C2] dark:border-[#3A2F2F] bg-white dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] focus:border-[#6B4F4F]"
                          required
                        />
                      </div>
                    </div>

                    {/* Confirm Password */}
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
                          name="confirmpassword"
                          placeholder="Re-enter password"
                          value={signupData.confirmpassword}
                          onChange={handleChange}
                          className="pl-10 pr-10 py-3 w-full rounded-lg border border-[#D6C2C2] dark:border-[#3A2F2F] bg-white dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] focus:border-[#6B4F4F]"
                          required
                        />
                      </div>
                    </div>
                  </div>

                   <button
                      type="submit"
                       disabled={signingUp}
                  className={`mt-5 w-full h-10 lg:h-11 rounded-lg font-semibold text-white shadow-md transition duration-200 text-base min-[900px]:text-lg ${ 
                  signingUp
                  ? "bg-[#836565]/60 dark:bg-[#674646]/60 cursor-not-allowed"
                 : "bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] hover:shadow-lg cursor-pointer"}`}
                >
                  {signingUp ? "Creating Account..." : "Create Account"}
                    </button>

                  <div className="mt-6  text-center">
                    <p className="text-sm text-[#6B7280] dark:text-[#A1A1AA]">
                      Already have an account?{" "}
                      <Link
                        to="/SignIn"
                        className="font-semibold text-[#836565] hover:underline"
                      >
                        Sign In
                      </Link>
                    </p>

                   
                  </div>
                </form>
              
           </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
