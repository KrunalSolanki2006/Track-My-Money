import SideManu from "../SideManu";
import { useEffect, useState, useContext } from "react";
import { getProfileData } from "../../Services/MyProfileService/ProfileService";
import { BudgetContext } from "../../Context/BudgetContext";
import { ExpenseContext } from "../../Context/ExpenseContext";
import { RxCross2 } from "react-icons/rx";
import {
  uploadProfileImage,
  deleteProfileImage,
} from "../../Services/MyProfileService/ProfileService";
import { CommonContext } from "../../Context/CommonContext";
import { Menu } from "lucide-react";
import Loader from "../Loader";
import { formatValue } from "../../Utils/CommonFunction";
import CountUp from "react-countup";


function MyProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [profileImage, setProfileImage] = useState("");

   const { isCompactView, setIsCompactView } = useContext(CommonContext);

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
    <div className="flex dark:bg-[#0B0B0C] bg-[#FFFFFF] min-h-screen overflow-x-hidden">
      <SideManu />

      <div className="flex-1 text-white">
        {error && <p className="text-red-500">Failed to load profile.</p>}

        {profile && (
          <>
            <div className="bg-[#FFFFFF]  sm:border   sm:border-[#b1b1b1] sm:dark:border-[#262626] dark:bg-[#0B0B0C] flex-1 flex flex-col sm:m-3 min-[900px]:m-3 p-3 min-[900px]:p-5 rounded-2xl">
              <button
                className="fixed landscape:top-6 min-[900px]:hidden   rounded-2xl dark:border-[#262626] text-[#6B7280]"
                onClick={() => setOpen(true)}
              >
                <Menu size={22} />
              </button>

              {open && (
                <div
                  className="fixed inset-0 bg-black/40  min-[900px]:hidden"
                  onClick={() => setOpen(false)}
                />
              )}
              <div className="flex flex-col items-center mb-6">
                {showForm && (
                  <>
                    <div className="fixed inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-sm z-65 " />

                    <div className="fixed inset-0 flex justify-center items-center z-65">
                      <div className="bg-[#FFFFFF] dark:bg-[#171717] p-6 rounded-2xl shadow-xl w-[90%] max-w-md h-auto">
                        <div
                          className="flex justify-end mb-2"
                          onClick={onClose}
                        >
                          <RxCross2 className="w-7 h-7 rounded-full p-1 text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200 cursor-pointer" />
                        </div>

                        <div className="flex flex-col items-center ">
                          <div className="w-40 h-40 landscape:w-28 landscape:h-28 min-[900px]:w-60 min-[900px]:h-60  rounded-full overflow-hidden mb-4 cursor-pointer border-4 border-[#836565]">
                            <img
                              src={
                                profileImage ||
                                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                              }
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="flex flex-col  landscape:flex-row min-[900px]:flex-row gap-2 w-full mt-4 justify-center">
                            <label
                              htmlFor="profileUpload"
                              className="rounded-lg text-lg font-semibold px-2 py-1  text-white bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] transition duration-200 cursor-pointer text-center"
                            >
                              Upload Image
                            </label>

                            <input
                              type="file"
                              id="profileUpload"
                              accept="image/*"
                              className="hidden"
                              onChange={handleImageUpload}
                            />

                            <button
                              onClick={handleDeleteImage}
                              className=" px-2 py-1 rounded-lg text-lg font-semibold border border-[#836565] dark:border-[#262626] text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200"
                            >
                              Delete Image
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div
                  onClick={() => setShowForm(true)}
                  className="w-32 h-32 max-[900px]:landscape:w-24 max-[900px]:landscape:h-24 min-[900px]:w-52 min-[900px]:h-52 rounded-full overflow-hidden  border-4 border-[#836565]"
                >
                  <img
                    src={
                      profileImage ||
                      "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    }
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>

                <h1 className="text-2xl font-bold tracking-tight landscape:text-lg min-[900px]:text-2xl font-bold mt-4">
                  {profile.name}
                </h1>
              </div>

              <div className="flex flex-col justify-center items-center mt-6 mb-6 ">
                <p className="m-1 px-2 py-1 w-20 rounded-lg text-2xl font-bold tracking-tight font-semibold text-white bg-[#836565]  dark:bg-[#674646] text-center">
                  Email
                </p>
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
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default MyProfilePage;
