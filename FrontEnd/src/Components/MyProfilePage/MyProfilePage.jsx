import SideManu from "../SideManu";
import { useEffect, useState, useContext } from "react";
import { BudgetContext } from "../../Context/BudgetContext";
import { ExpenseContext } from "../../Context/ExpenseContext";
import {
  uploadProfileImage,
  deleteProfileImage,
  updateProfileName,
  getProfileData,
  deleteAccount,
} from "../../Services/MyProfileService/ProfileService";
import { CommonContext } from "../../Context/CommonContext";
import { formatValue } from "../../Utils/CommonFunction";
import CountUp from "react-countup";
import { useNavigate } from "react-router-dom";
import { Menu, Check, X, Pencil, Trash2 } from "lucide-react";
import { GoMail } from "react-icons/go";
import { RxCross2 } from "react-icons/rx";


function MyProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [profileImage, setProfileImage] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

   const { setIsLoggedIn } = useContext(CommonContext);

  const navigate = useNavigate();

  const handleUpdateName = async () => {
    const name = editedName.trim();

    if (!name || isSaving) return;

    try {
      setIsSaving(true);

      const res = await updateProfileName(name);

      setProfile((prev) => ({
        ...prev,
        name: res.name,
      }));

      setIsEditing(false);
    } catch (error) {
      console.error("Error updating name:", error);
      alert(error.message || "Failed to update name");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
  if (deleteConfirmation !== "DELETE" || isDeleting) return;

  try {
    setIsDeleting(true);
    setDeleteError("");

    await deleteAccount();

    setShowDeleteModal(false);
    setDeleteConfirmation("");
    setIsLoggedIn(false);

    // Clear authentication state using your existing auth context.
    // Also clear cached user-specific data.

    navigate("/", { replace: true });
  } catch (error) {
    console.error("Error deleting account:", error);

    setDeleteError(
      error.message || "Failed to delete account"
    );
  } finally {
    setIsDeleting(false);
  }
};

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      const res = await uploadProfileImage(file);

      setProfileImage(res.profileImage);

      setShowForm(false);
    } catch (error) {
      console.log(error);
    }
  };

  const { totalExpense } = useContext(ExpenseContext);
  const { budgetData } = useContext(BudgetContext);
  const { open, setOpen } = useContext(CommonContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getProfileData();
        setProfileImage(res.profileImage);
        setProfile(res);
      } catch (err) {
        console.error("Error while Fetching Profile Data", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleDeleteImage = async () => {
    try {
      await deleteProfileImage();

      setProfileImage("");

      setShowForm(false);
    } catch (error) {
      console.log(error);
    }
  };

  const onClose = () => setShowForm(false);

 return (
  <div className="flex h-dvh w-full overflow-hidden bg-white dark:bg-[#0B0B0C]">
    {/* Sidebar */}
    <SideManu />

    {/* Main Content */}
    <main className="min-w-0 flex-1 overflow-hidden text-[#111827] dark:text-[#FAFAFA]">

      {error && (
        <p className="p-4 text-red-500">
          Failed to load profile.
        </p>
      )}

      {profile && (
        <div className="flex h-full min-h-0 flex-col overflow-y-auto bg-white p-3 dark:bg-[#0B0B0C] sm:m-3 sm:h-[calc(100%-1.5rem)] sm:rounded-2xl sm:border sm:border-[#b1b1b1] sm:p-5 sm:dark:border-[#262626]">

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="fixed top-4 left-4 rounded-lg p-2 text-[#6B7280] min-[900px]:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          {/* Mobile Sidebar Overlay */}
          {open && (
            <div
              className="fixed inset-0 bg-black/40 min-[900px]:hidden"
              onClick={() => setOpen(false)}
            />
          )}

          {/* Page Heading */}
          <div className="mb-6 ml-12 sm:mt-2 lg:mt-0 shrink-0 min-[900px]:ml-0">
            <h1 className="text-xl font-bold tracking-tight text-[#111827] dark:text-[#FAFAFA] sm:text-3xl">
              My Profile
            </h1>
          </div>

          {/* ================= PROFILE CARD ================= */}

          <div className="mx-auto my-auto w-full max-w-[390px] shrink-0 overflow-hidden rounded-[24px] border border-[#E8DADA] bg-white shadow-[0_12px_40px_rgba(80,50,50,0.12)] dark:border-[#363030] dark:bg-[#171717]">

            {/* Decorative Header */}
            <div className="relative h-20 overflow-hidden bg-gradient-to-br from-[#674646] via-[#836565] to-[#B89595] sm:h-25 dark:from-[#493030] dark:via-[#674646] dark:to-[#8B6666]">

              {/* Decorative Shapes */}
              <div className="pointer-events-none absolute -right-10 -top-16 h-38 w-38 rounded-full bg-white/10" />

              <div className="pointer-events-none absolute -left-12 bottom-0 h-26 w-26 rounded-full bg-white/10" />

              <div className="pointer-events-none absolute right-10 top-10 h-10 w-10 rounded-full border border-white/10" />

            </div>

            {/* Profile Image */}
            <div className="relative z-10 -mt-14 flex justify-center">

              <button
                type="button"
                onClick={() => setShowForm(true)}
                aria-label="Change profile picture"
                className="group relative h-28 w-28 overflow-hidden rounded-full border-[5px] border-white bg-[#F5EDED] shadow-lg transition-transform duration-200 hover:scale-105 dark:border-[#171717] sm:h-32 sm:w-32"
              >

                <img
                  src={
                    profileImage ||
                    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  alt="Profile"
                  className="h-full w-full object-cover"
                />

                {/* Image Edit Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-black/50 py-1.5 text-center text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  Change Photo
                </div>

              </button>
            </div>

            {/* Card Content */}
            <div className="px-5 pb-6 pt-4 sm:px-7">

              {/* ================= EDITABLE NAME ================= */}

              <div className="text-center">

                {isEditing ? (

                  <div className="flex w-full items-center justify-center gap-2">

                    <input
                      type="text"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      autoFocus
                      maxLength={80}
                      aria-label="Profile name"
                      className="w-full min-w-0 rounded-lg border border-[#D6C2C2] bg-white px-3 py-2 text-sm font-semibold text-[#111827] outline-none focus:border-[#836565] dark:border-[#3A2F2F] dark:bg-[#0B0B0C] dark:text-[#FAFAFA]"
                    />

                    {/* Save Name */}
                    <button
                      type="button"
                      onClick={handleUpdateName}
                      disabled={isSaving || !editedName.trim()}
                      className="shrink-0 rounded-lg p-2 text-[#836565] transition-colors hover:bg-[#F5EDED] disabled:cursor-not-allowed disabled:opacity-50 dark:text-[#cf9090] dark:hover:bg-[#262626]"
                      aria-label="Save name"
                    >
                      <Check size={20} />
                    </button>

                    {/* Cancel Editing */}
                    <button
                      type="button"
                      onClick={() => {
                        setEditedName(profile.name);
                        setIsEditing(false);
                      }}
                      disabled={isSaving}
                      className="shrink-0 rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 disabled:opacity-50 dark:text-gray-400 dark:hover:bg-[#262626]"
                      aria-label="Cancel editing"
                    >
                      <X size={20} />
                    </button>

                  </div>

                ) : (

                  <div className="flex items-center justify-center gap-2">

                    <h2 className="min-w-0 break-words text-xl font-bold text-[#111827] dark:text-[#FAFAFA] sm:text-2xl">
                      {profile.name}
                    </h2>

                    {/* Edit Name */}
                    <button
                      type="button"
                      onClick={() => {
                        setEditedName(profile.name);
                        setIsEditing(true);
                      }}
                      className="shrink-0 rounded-lg p-1.5 text-[#836565] transition-colors hover:bg-[#F5EDED] dark:text-[#cf9090] dark:hover:bg-[#262626]"
                      aria-label="Edit name"
                    >
                      <Pencil size={17} />
                    </button>

                  </div>

                )}

              </div>

              {/* Divider */}
              <div className="my-5 h-px bg-[#EADDDD] dark:bg-[#363030]" />

              {/* ================= EMAIL INFORMATION ================= */}

              <div className="rounded-xl bg-[#FAF6F6] px-4 py-3 dark:bg-[#211B1B]">

                <div className="flex items-center gap-3">

                  {/* Email Icon */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEDDDD] text-[#836565] dark:bg-[#392929] dark:text-[#D4AAAA]">
                    <GoMail size={19} />
                  </div>

                  {/* Email Details */}
                  <div className="min-w-0 flex-1">

                    <p className="text-xs font-medium text-[#9A7777] dark:text-[#BFA0A0]">
                      Email Address
                    </p>

                    <p className="mt-0.5 break-all text-sm font-semibold text-[#332727] dark:text-[#F5EDED]">
                      {profile.email}
                    </p>

                  </div>

                </div>

              </div>
             

              {/* ================= DELETE ACCOUNT ================= */}

              <div className="mt-6 border-t border-[#EADDDD] pt-5 dark:border-[#363030]">

                <button
                  type="button"
                  onClick={() => {
                    setDeleteConfirmation("");
                    setDeleteError("");
                    setShowDeleteModal(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition-all duration-200 hover:border-red-300 hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-400 dark:hover:bg-red-950/40"
                >
                  <Trash2 size={17} />
                  Delete Account
                </button>

              </div>

            </div>
          </div>

          {/* ================= PROFILE IMAGE MODAL ================= */}

          {showForm && (

            <div
              className="fixed inset-0 z-[65] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-label="Update profile picture"
            >

              <div className="my-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-xl dark:bg-[#171717] sm:p-6">

                {/* Close Button */}
                <div className="mb-2 flex justify-end">

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close dialog"
                    className="rounded-full p-1 text-[#6B4F4F] transition-colors hover:bg-[#F5EDED] dark:text-[#D4D4D4] dark:hover:bg-[#262626]"
                  >
                    <RxCross2 size={24} />
                  </button>

                </div>

                <div className="flex flex-col items-center">

                  {/* Image Preview */}
                  <div className="mb-4 h-32 w-32 overflow-hidden rounded-full border-4 border-[#836565] sm:h-44 sm:w-44">

                    <img
                      src={
                        profileImage ||
                        "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                      }
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />

                  </div>

                  <h3 className="text-lg font-bold text-[#332727] dark:text-[#FAFAFA]">
                    Profile Picture
                  </h3>

                  <p className="mt-1 text-center text-xs text-gray-500 dark:text-gray-400">
                    Upload a new image or remove your current picture.
                  </p>

                  {/* Upload and Delete */}
                  <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:flex-row">

                    <label
                      htmlFor="profileUpload"
                      className="cursor-pointer rounded-lg bg-[#836565] px-5 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939]"
                    >
                      Upload Image
                    </label>

                    <input
                      type="file"
                      id="profileUpload"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleImageUpload}
                    />

                    <button
                      type="button"
                      onClick={handleDeleteImage}
                      className="rounded-lg border border-[#836565] px-5 py-2.5 text-sm font-semibold text-[#6B4F4F] transition-colors hover:bg-[#F5EDED] dark:border-[#3A2F2F] dark:text-[#D4D4D4] dark:hover:bg-[#262626]"
                    >
                      Delete Image
                    </button>

                  </div>

                </div>
              </div>
            </div>

          )}

          {/* ================= DELETE ACCOUNT MODAL ================= */}

          {showDeleteModal && (

            <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm">

              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-account-title"
                className="my-auto w-full max-w-md rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl dark:border-[#333333] dark:bg-[#171717] sm:p-6"
              >

                {/* Header */}
                <div className="mb-5 flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/40">
                    <Trash2
                      size={24}
                      className="text-red-600 dark:text-red-400"
                    />
                  </div>

                  <div>

                    <h2
                      id="delete-account-title"
                      className="text-xl font-bold text-[#111827] dark:text-[#FAFAFA]"
                    >
                      Delete Account?
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      This action is permanent and cannot be undone.
                      Your account and associated financial data will
                      be deleted.
                    </p>

                  </div>
                </div>

                {/* Confirmation Input */}
                <div className="mb-5">

                  <label
                    htmlFor="deleteConfirmation"
                    className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Type{" "}
                    <span className="font-bold text-red-600">
                      DELETE
                    </span>{" "}
                    to confirm
                  </label>

                  <input
                    id="deleteConfirmation"
                    type="text"
                    value={deleteConfirmation}
                    onChange={(e) =>
                      setDeleteConfirmation(e.target.value)
                    }
                    placeholder="Type DELETE"
                    autoComplete="off"
                    disabled={isDeleting}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-[#111827] outline-none transition-colors focus:border-red-500 dark:border-[#3A3A3A] dark:bg-[#0B0B0C] dark:text-white"
                  />

                </div>

                {/* Delete Error */}
                {deleteError && (
                  <p role="alert" className="mb-4 text-sm text-red-600">
                    {deleteError}
                  </p>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col-reverse justify-end gap-3 min-[400px]:flex-row">

                  {/* Cancel */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowDeleteModal(false);
                      setDeleteConfirmation("");
                      setDeleteError("");
                    }}
                    disabled={isDeleting}
                    className="rounded-xl border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition-colors hover:bg-gray-100 disabled:opacity-50 dark:border-[#3A3A3A] dark:text-gray-300 dark:hover:bg-[#262626]"
                  >
                    Cancel
                  </button>

                  {/* Confirm Delete */}
                  <button
                    type="button"
                    onClick={handleDeleteAccount}
                    disabled={
                      deleteConfirmation !== "DELETE" || isDeleting
                    }
                    className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 size={17} />

                    {isDeleting ? "Deleting..." : "Delete Account"}

                  </button>

                </div>

              </div>
            </div>

          )}

        </div>
      )}

    </main>
  </div>
);
}

export default MyProfilePage;

/**
  <div className="flex  justify-center items-center mt-6 mb-6 ">
              
               <div className="bg-[#836565] dark:bg-[#674646] w-10 h-10 rounded-xl flex items-center justify-center">
               <GoMail size={26} className="text-white" />
              </div>
                
                <p className="border m-1 px-3 py-2 rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-lg  bg-[#FFFFFF] dark:bg-[#171717] focus:border-[#6B4F4F] hover:border-[#6B4F4F] transition duration-200 w-full max-w-full min-[900px]:w-fit break-all text-center overflow-hidden">
                  {profile.email}
                </p>
              </div>
              
<div className="flex flex-col landscape:flex-row min-[900px]:flex-row justify-center items-center gap-6 min-[900px]:gap-20">
                <div>
                  <p className="m-1 px-2 py-1 w-full max-w-full break-all text-center overflow-hidden rounded-lg text-2xl font-bold tracking-tight font-semibold text-white bg-[#836565]  dark:bg-[#674646]">
                    Total Expense
                  </p>
                  <p className="border m-1  mt-2 px-3 py-2 rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-lg  bg-[#FFFFFF] dark:bg-[#171717] focus:border-[#6B4F4F] hover:border-[#6B4F4F] transition duration-200 w-full max-w-full break-all text-center overflow-hidden">
                    ₹{" "}
                    <CountUp
                      end={totalExpense}
                      formattingFn={(value) =>
                        isCompactView
                          ? formatValue(value)
                          : value.toLocaleString("en-IN")
                      }
                      duration={0.8}
                    />
                  </p>
                </div>
                <div>
                  <p className="m-1 px-2 py-1 w-full max-w-full break-all text-center overflow-hidden rounded-lg text-2xl font-bold tracking-tight font-semibold text-white bg-[#836565]  dark:bg-[#674646] ">
                    Total Budget
                  </p>
                  <p className="border m-1 mt-2  px-3 py-2 rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-lg  bg-[#FFFFFF] dark:bg-[#171717] focus:border-[#6B4F4F] hover:border-[#6B4F4F] transition duration-200 w-full max-w-full break-all text-center overflow-hidden">
                    ₹{" "}
                    <CountUp
                      end={budgetData?.totalBudget}
                      formattingFn={(value) =>
                        isCompactView
                          ? formatValue(value)
                          : value.toLocaleString("en-IN")
                      }
                      duration={0.8}
                    />
                  </p>
                </div>
              </div>

 */
