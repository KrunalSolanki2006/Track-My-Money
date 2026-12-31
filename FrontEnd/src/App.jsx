import DashBoard from "./Components/DashBoardPage/DashBoard";
import Expense from "./Components/ExpensePage/Expense";
import Budgets from "./Components/BudgetPage/Budgets";
import SignUp from "./Components/AuthPage/SignUp";
import SignIn from "./Components/AuthPage/SignIn";
import ForgetPassword from "./Components/AuthPage/forgetPassword";
import SavingDashBoard from "./Components/SavingPage/SavingDashBoard";
import MyProfilePage from "./Components/MyProfilePage/MyProfilePage";
import LandingPage from "./Components/LandingPage";
import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { CommonContext } from "./Context/CommonContext";
import ProtectedRoute from "./ProtectedRoute";
import { useContext } from "react";
import MainLayout from "./MainLayout";
import AuthLayout from "./Authlayout";
import "./App.css";
import PrivacyPolicy from "./Components/PrivatePolicy";
import TermsOfService from "./Components/TermsAndService";
import CustomGroupsDashBoard from "./Components/GroupingPage/CustomGroupsdashBoard";
import { Toaster } from "react-hot-toast";

function App() {
  const { isLoggedIn, loading } = useContext(CommonContext);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  if (loading) {
    return <div className="min-h-screen dark:bg-[#0F0F0F] bg-[#F5F7FB]"></div>;
  }

  const router = createBrowserRouter([
    {
      element: <AuthLayout />,
      children: [
        { path: "/SignIn", element: <SignIn /> },
        { path: "/SignUp", element: <SignUp /> },
        { path: "/forgetPassword", element: <ForgetPassword /> },
      ],
    },

    {
      element: <MainLayout />,
      children: [
        {
          path: "/",
          element: isLoggedIn ? <Navigate to="/Dashboard" /> : <LandingPage />,
        },
        { path: "/Dashboard", element: <DashBoard /> },
        {
          path: "/Expense",
          element: (
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Expense />
            </ProtectedRoute>
          ),
        },
        {
          path: "/Budgets",
          element: (
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Budgets />
            </ProtectedRoute>
          ),
        },
        {
          path: "/Saving",
          element: (
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <SavingDashBoard />
            </ProtectedRoute>
          ),
        },

        {
          path: "/MyProfile",
          element: (
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <MyProfilePage />
            </ProtectedRoute>
          ),
        },
        {
          path: "/custom-groups",
          element: (
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <CustomGroupsDashBoard/>
            </ProtectedRoute>
          ),
        },
        {
          path: "/privacy-policy",
          element: (
              <PrivacyPolicy />
          ),
        },{
          path: "/teams-and-service",
          element: (
              <TermsOfService />
          ),
        },
      ],
    },
  ]);

  return (
    <>
    <Toaster position="top-center" />
    <RouterProvider router={router} />;
    </>
  )
}

export default App;
