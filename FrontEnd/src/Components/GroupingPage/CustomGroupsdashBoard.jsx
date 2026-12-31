import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  Menu,
  FolderKanban,
  Plus,
  Search,
  Archive,
  ArrowUpRight,
  Wallet,
  ReceiptText,
  Layers3,
  RotateCcw,
  LoaderCircle,
  X,
  CalendarDays,
  ChevronRight,
} from "lucide-react";
import CountUp from "react-countup";
import FormAnimation from "../FormAnimation.jsx";

import { FiRepeat } from "react-icons/fi";
import { FaArrowTrendDown } from "react-icons/fa6";
import { FaLayerGroup } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";

import SideManu from "../SideManu";
import { CommonContext } from "../../Context/CommonContext.jsx";
import { Pencil, Trash2 } from "lucide-react";

import {
  getCustomGroups,
  getCustomGroupSummary,
  updateCustomGroupStatus,
  updateCustomGroup,
  deleteCustomGroup,
} from "../../Services/CustomeGroupService/CustomeGroupService.jsx";
import CreateCustomGroup from "./CreateCustomGroup";
import CustomGroupDetails from "./CustomGroupDetails";

const formatCurrency = (amount = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

const getErrorMessage = (error) =>
  error?.message ||
  error?.data?.message ||
  (typeof error === "string" ? error : "Something went wrong.");

function CustomGroupsDashBoard() {
  const { open, setOpen } = useContext(CommonContext);

  const [groups, setGroups] = useState([]);
  const [summary, setSummary] = useState({});
  const [filter, setFilter] = useState("active");
  const [search, setSearch] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [editingGroup, setEditingGroup] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [savingGroup, setSavingGroup] = useState(false);
  const [deletingGroupId, setDeletingGroupId] = useState("");

  const openEditGroup = (event, group) => {
    event.stopPropagation();

    setEditingGroup(group);
    setEditName(group.name || "");
    setEditDescription(group.description || "");
    setError("");
  };

  const handleUpdateGroup = async (event) => {
    event.preventDefault();

    if (!editingGroup) return;

    const name = editName.trim();
    const description = editDescription.trim();

    if (!name) {
      setError("Group name is required.");
      return;
    }

    setSavingGroup(true);
    setError("");

    try {
      await updateCustomGroup(editingGroup._id, {
        name,
        description,
      });

      setEditingGroup(null);
      await loadGroups();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSavingGroup(false);
    }
  };

  const textColors = [
    "#16A34A",
    "#2563EB",
    "#F97316",
    "#FACC15",
    "#14B8A6",
    "#EF4444",
    "#E11D48",
    "#EC4899",
    "#6366F1",
    "#8B5CF6",
    "#0EA5E9",
    "#22C55E",
    "#64748B",
    "#65A30D",
    "#A855F7",
  ];

  const groupNumbers = useMemo(() => {
  const sortedGroups = [...groups].sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
  );

  return Object.fromEntries(
    sortedGroups.map((group, index) => [
      group._id,
      index + 1,
    ])
  );
}, [groups]);

  const handleDeleteGroup = async (event, group) => {
    event.stopPropagation();

    const confirmed = window.confirm(
      `Permanently delete "${group.name}" and ALL expenses associated with it? This action cannot be undone.`,
    );

    if (!confirmed) return;

    setDeletingGroupId(group._id);
    setError("");

    try {
      await deleteCustomGroup(group._id);

      if (selectedGroupId === group._id) {
        setSelectedGroupId(null);
      }

      await loadGroups();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeletingGroupId("");
    }
  };

  const loadGroups = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [groupResponse, summaryResponse] = await Promise.all([
        getCustomGroups(filter),
        getCustomGroupSummary(),
      ]);

      const receivedGroups = Array.isArray(groupResponse)
        ? groupResponse
        : groupResponse?.groups || groupResponse?.data?.groups || [];

      setGroups(receivedGroups);
      setSummary(summaryResponse?.summary || summaryResponse || {});
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadGroups();
  }, [loadGroups]);

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return groups;

    return groups.filter(
      (group) =>
        group.name?.toLowerCase().includes(query) ||
        group.description?.toLowerCase().includes(query),
    );
  }, [groups, search]);

  const totalSpent = Number(summary.totalSpent ?? summary.totalGroupSpent ?? 0);

  const totalTransactions = Number(
    summary.transactionCount ?? summary.totalTransactions ?? 0,
  );

  const totalGroups = Number(
    summary.totalGroups ?? summary.groupCount ?? groups.length,
  );

  const handleStatusChange = async (event, group) => {
    event.stopPropagation();

    const nextStatus = group.status === "archived" ? "active" : "archived";

    const confirmed = window.confirm(
      nextStatus === "archived"
        ? `Archive "${group.name}"? Its existing expenses will be preserved.`
        : `Restore "${group.name}"?`,
    );

    if (!confirmed) return;

    setActionId(group._id);

    try {
      await updateCustomGroupStatus(group._id, nextStatus);
      await loadGroups();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setActionId("");
    }
  };

  const handleGroupCreated = async () => {
    setShowCreateModal(false);
    setFilter("active");
    await loadGroups();
  };

  // Show group details inside this component without changing the URL.
  if (selectedGroupId) {
    return (
      <CustomGroupDetails
        groupId={selectedGroupId}
        groupNumber={groupNumbers[selectedGroupId] ?? 1}
        onBack={() => setSelectedGroupId(null)}
      />
    );
  }

  return (
    <div className="flex h-dv w-full overflow-hidden bg-white dark:bg-[#0B0B0C]">
      <SideManu />

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 min-[900px]:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <main className="flex-1 p-2 sm:p-3 lg:p-4">
        <div className="rounded-2xl border border-gray-200 bg-white dark:border-[#262626] dark:bg-[#0B0B0C] overflow-hidden overflow-y-auto h-screen">
          {/* Header */}
          <header className="flex flex-col gap-4  border-gray-200 p-4 dark:border-[#262626] sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3">
              <button
                type="button"
                aria-label="Open sidebar"
                className="mt-1 rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-[#1A1A1A] min-[900px]:hidden"
                onClick={() => setOpen(true)}
              >
                <Menu size={22} />
              </button>

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-[#FAFAFA] sm:text-3xl">
                    Custom Groups
                  </h1>
                </div>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Organize and track spending for your trips, festivals, events,
                  and personal goals.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center justify-center rounded-2xl border border-[#b1b1b1] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#1A1A1A] text-[#111827] dark:text-[#FAFAFA] px-2 py-1 sm:px-4 sm:py-2 text-sm sm:text-lg font-medium shadow-sm transition-all duration-200 hover:bg-[#F8F4F4] dark:hover:bg-[#2B2121] hover:border-[#836565] hover:-translate-y-[2px] active:scale-[0.98]"
            >
              Create Group
            </button>
          </header>

          <div className="space-y-6 p-4 sm:p-6">
            {/* Summary cards */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 ml-[10%] mr-[10%]">
              <div className="min-[900px]:h-34  rounded-2xl border   flex flex-col justify-center pt-4 pl-4 pr-4 pb-2 bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
                <div className="flex gap-6">
                  <FaLayerGroup className="p-2 w-12 h-12 mt-2 rounded-full  backdrop-blur-sm bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 " />
                  <div className="flex-1">
                    <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                      Total Groups
                    </p>
                    {loading ? (
                      <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF] backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                    ) : (
                      <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl  text-blue-600  dark:text-blue-400 truncate overflow-hidden whitespace-nowrap">
                        {" "}
                        <CountUp
                          end={totalGroups}
                          formattingFn={(value) =>
                            value.toLocaleString("en-IN")
                          }
                          duration={0.5}
                        />
                      </h1>
                    )}
                  </div>
                </div>
              </div>

              <div className="min-[900px]:h-34  rounded-2xl border   flex flex-col justify-center pt-4 pl-4 pr-4 pb-2 bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
                <div className="flex gap-6">
                  <FaArrowTrendDown className="p-2 w-12 h-12 mt-2 rounded-full text-[#ff0000] dark:text-[#ff5959] bg-[#ff00003a] dark:bg-[#FF6B6B1A]" />
                  <div className="flex-1">
                    <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                      Group Spending
                    </p>
                    {loading ? (
                      <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF] backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                    ) : (
                      <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl  text-[#ff0000] dark:text-[#ff5959] truncate overflow-hidden whitespace-nowrap">
                        ₹{" "}
                        <CountUp
                          end={totalSpent}
                          formattingFn={(value) =>
                            value.toLocaleString("en-IN")
                          }
                          duration={0.5}
                        />
                      </h1>
                    )}
                  </div>
                </div>
              </div>

              <div className="min-[900px]:h-34  rounded-2xl border   flex flex-col justify-center pt-4 pl-4 pr-4 pb-2 bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
                <div className="flex gap-6">
                  <FiRepeat className="p-2 w-12 h-12 mt-2 rounded-full bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400" />
                  <div className="flex-1">
                    <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                      Transactions
                    </p>
                    {loading ? (
                      <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF] backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                    ) : (
                      <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl  text-violet-600  dark:text-violet-400 truncate overflow-hidden whitespace-nowrap">
                        {" "}
                        <CountUp
                          end={totalTransactions}
                          formattingFn={(value) =>
                            value.toLocaleString("en-IN")
                          }
                          duration={0.5}
                        />
                      </h1>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Search and filters */}
            <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-sm">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search groups..."
                  className="w-full rounded-xl border  py-3 pl-10 pr-4 text-sm bg-[#FFFFFF] dark:bg-[#151515] dark:border-[#262626] border-[#D6C2C2] text-[#111827] dark:text-[#F5F5F5] focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] focus:outline-none hover:border-[#6B4F4F] transition duration-200"
                />
              </div>

              <div className="flex w-full gap-2 sm:w-auto">
                {["active", "archived", "all"].map((status) => (
                  <button
                    type="button"
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium capitalize transition sm:flex-none ${
                      filter === status
                        ? "bg-[#836565]/60 dark:bg-[#674646]/60 text-white"
                        : "border border-gray-200 text-gray-600 hover:bg-gray-100 dark:border-[#262626] dark:text-gray-300 dark:hover:bg-[#1A1A1A]"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </section>

            {error && (
              <div
                role="alert"
                className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-300 sm:flex-row sm:items-center sm:justify-between"
              >
                <span>{error}</span>
                <button
                  type="button"
                  onClick={loadGroups}
                  className="font-semibold underline"
                >
                  Try again
                </button>
              </div>
            )}

            {/* Groups list */}
            <section>
              <div className="mb-4 flex items-center justify-between gap-3 overflow-hidden overflow-y-auto">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {filter === "all"
                      ? "All Groups"
                      : filter === "archived"
                        ? "Archived Groups"
                        : "Your Active Groups"}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {filteredGroups.length}{" "}
                    {filteredGroups.length === 1 ? "group" : "groups"} found
                  </p>
                </div>

                <button
                  type="button"
                  onClick={loadGroups}
                  title="Refresh groups"
                  className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-100 dark:border-[#262626] dark:text-gray-300 dark:hover:bg-[#1A1A1A]"
                >
                  <RotateCcw size={17} />
                </button>
              </div>

              {loading ? (
                <div className="flex min-h-48 items-center justify-center gap-3 text-gray-500 dark:text-gray-400">
                  <LoaderCircle className="animate-spin" size={22} />
                  Loading groups...
                </div>
              ) : filteredGroups.length === 0 ? (
                <div className="flex  flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 px-2 py-4 text-center dark:border-[#333]">
                  <div className="mb-4 rounded-2xl bg-[#836565]/10 p-4">
                    <FolderKanban size={30} className="text-[#836565]" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {search ? "No matching groups" : "No groups to display"}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-gray-500 dark:text-gray-400">
                    {search
                      ? "Try another search term."
                      : filter === "archived"
                        ? "Archived groups will appear here."
                        : "Create a group to organize expenses for a trip, festival, event, or personal goal."}
                  </p>

                  {!search && filter !== "archived" && (
                    <button
                      type="button"
                      onClick={() => setShowCreateModal(true)}
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#6B4F4F] px-4 py-3 text-sm font-semibold text-white hover:bg-[#836565]"
                    >
                      <Plus size={17} />
                      Create your first group
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
                  {filteredGroups.map((group, index) => (
                    <article
                      key={group._id}
                      onClick={() => setSelectedGroupId(group._id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedGroupId(group._id);
                        }
                      }}
                      role="link"
                      tabIndex={0}
                      className="flex w-full min-w-0 flex-col rounded-2xl border border-[#b1b1b1] bg-white p-2 transition-all duration-200 hover:-translate-y-1 dark:border-[#262626] dark:bg-[#1A1A1A] dark:hover:border-[#333333]"
                    >
                      <div className="flex  items-start justify-between gap-3">
                        <div className="flex w-full flex-col min-w-0">
                          <div className="flex w-full items-center justify-between gap-2 border-b border-gray-100 p-2 dark:border-[#262626]">
                            <h3 className="text-gray-900 dark:text-white text-2xl">
                              {`GROUP : ${groupNumbers[group._id]}`}
                            </h3>

                            <div className="gap-3 flex">
                              {group.status !== "archived" && (
                                <button
                                  type="button"
                                  onClick={(event) =>
                                    openEditGroup(event, group)
                                  }
                                  className="inline-flex items-center gap-1 rounded-lg border border-blue-200 px-2.5 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50 disabled:opacity-50 dark:border-blue-900 dark:text-blue-400 dark:hover:bg-blue-950/30"
                                >
                                  <Pencil size={20} />
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={(event) =>
                                  handleDeleteGroup(event, group)
                                }
                                disabled={
                                  deletingGroupId === group._id ||
                                  actionId === group._id
                                }
                                className="inline-flex  gap-1 rounded-lg border border-red-200 px-2.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
                              >
                                {deletingGroupId === group._id ? (
                                  <LoaderCircle
                                    size={15}
                                    className="animate-spin"
                                  />
                                ) : (
                                  <Trash2 size={20} />
                                )}
                              </button>
                            </div>
                          </div>

                          <h3
                            className="truncate font-bold text-2xl mt-1"
                            style={{
                              color:
                                textColors[
                                  (groupNumbers[group._id] - 1) %
                                    textColors.length
                                ],
                            }}
                          >
                            {group.name}
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Created{" "}
                            {group.createdAt
                              ? new Date(group.createdAt).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  },
                                )
                              : "—"}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 min-h-10 text-sm leading-5 text-gray-900 dark:text-white">
                        {group.description || "No description added."}
                      </p>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-gray-50 p-3 dark:bg-[#151515] border border-gray-600">
                          <p className="text-xs md:text-lg lg:text-xl text-gray-500 dark:text-gray-400">
                            Total spent
                          </p>
                          <p className="mt-1 break-words text-base font-bold text-[#ff0000] dark:text-[#ff5959]">
                            {formatCurrency(
                              group.totalSpent ?? group.totalAmount ?? 0,
                            )}
                          </p>
                        </div>

                        <div className="rounded-xl bg-gray-50 p-3 dark:bg-[#151515] border border-gray-600">
                          <p className="text-xs md:text-lg lg:text-xl text-gray-500 dark:text-gray-400">
                            Transactions
                          </p>
                          <p className="mt-1 text-base font-bold text-violet-600  dark:text-violet-400">
                            {Number(
                              group.transactionCount ?? group.expenseCount ?? 0,
                            ).toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-2 dark:border-[#262626]">
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={(event) =>
                              handleStatusChange(event, group)
                            }
                            disabled={
                              actionId === group._id ||
                              deletingGroupId === group._id
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium  hover:bg-gray-100 disabled:opacity-50  dark:hover:bg-[#262626] text-gray-900 dark:text-white"
                          >
                            {actionId === group._id ? (
                              <LoaderCircle
                                size={16}
                                className="animate-spin"
                              />
                            ) : group.status === "archived" ? (
                              <RotateCcw size={16} />
                            ) : (
                              <Archive size={16} />
                            )}
                            {group.status === "archived"
                              ? "Restore"
                              : "Archive"}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setSelectedGroupId(group._id);
                            setSelectedIndex(index);
                          }}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-[#836565] dark:text-[#b09494] rounded-md"
                        >
                          View details
                          <ChevronRight size={17} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowCreateModal(false);
            }
          }}
        >
          <div className="relative my-auto max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-[#111113]">
            <button
              type="button"
              aria-label="Close create group form"
              onClick={() => setShowCreateModal(false)}
              className="absolute right-3 top-3 z-10 rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-[#262626]"
            >
              <X size={20} />
            </button>

            <CreateCustomGroup
              onSuccess={handleGroupCreated}
              onCancel={() => setShowCreateModal(false)}
            />
          </div>
        </div>
      )}

      {editingGroup && (
        <div
          className="fixed inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-sm z-50"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !savingGroup) {
              setEditingGroup(null);
            }
          }}
        >
          <FormAnimation show={true}>
            <form
              onSubmit={handleUpdateGroup}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#111827] dark:text-[#FAFAFA] z-[100] p-4 min-[500px]:p-6 min-[900px]:p-8 bg-[#FFFFFF] dark:bg-[#000000] rounded-2xl dark:border-[#674646] border-[#836565] border-2 w-[95vw] max-w-[520px] max-h-[100vh] overflow-hidden flex flex-col"
            >
              <div className="flex items-start gap-3 pr-8">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Edit Custom Group
                  </h2>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Update the group's name and description.
                  </p>
                </div>
                <div
                  disabled={savingGroup}
                  onClick={() => setEditingGroup(null)}
                  className="absolute top-3 right-3 cursor-pointer"
                >
                  <RxCross2 className="w-7 h-7 rounded-full p-1 text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200" />
                </div>
              </div>

              <div className="m-[4%]">
                <div>
                  <label
                    htmlFor="edit-group-name"
                    className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Group Name
                  </label>
                  <input
                    id="edit-group-name"
                    type="text"
                    required
                    maxLength={100}
                    value={editName}
                    onChange={(event) => setEditName(event.target.value)}
                    className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA]"
                    placeholder="Enter group name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-group-description"
                    className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Description
                  </label>
                  <textarea
                    id="edit-group-description"
                    rows={4}
                    maxLength={500}
                    value={editDescription}
                    onChange={(event) => setEditDescription(event.target.value)}
                    className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA]"
                    placeholder="Describe this group (optional)"
                  />
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  disabled={savingGroup}
                  onClick={() => setEditingGroup(null)}
                  className=" px-3 py-2 rounded-lg text-base font-semibold border border-[#836565] dark:border-[#262626] text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={savingGroup || !editName.trim()}
                  className="px-0.5 py-1 md:px-1 md:py-2 lg:px-1 lg:py-2  rounded-lg text-base font-semibold text-white bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] transition duration-200"
                >
                  {savingGroup && (
                    <LoaderCircle size={16} className="animate-spin" />
                  )}
                  {savingGroup ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </FormAnimation>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ title, value, icon: Icon, description }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-[#262626] dark:bg-[#111113] sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <p className="mt-2 break-words text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {value}
          </p>
        </div>
        <div className="rounded-xl bg-[#836565]/10 p-3 text-[#836565]">
          <Icon size={22} />
        </div>
      </div>
      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}

export default CustomGroupsDashBoard;
