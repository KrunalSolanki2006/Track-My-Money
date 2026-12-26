
import { useState } from "react";
import { FolderPlus, LoaderCircle, X } from "lucide-react";
import { createCustomGroup } from "../../Services/CustomeGroupService/CustomeGroupService.jsx";
import FormAnimation from "../FormAnimation";
import { RxCross2 } from "react-icons/rx";

const getErrorMessage = (error) =>
  error?.message ||
  error?.data?.message ||
  (typeof error === "string" ? error : "Unable to create group.");

function CreateCustomGroup({ onSuccess, onCancel }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();

    if (!trimmedName) {
      setError("Please enter a group name.");
      return;
    }

    if (trimmedName.length > 100) {
      setError("Group name cannot exceed 100 characters.");
      return;
    }

    if (trimmedDescription.length > 500) {
      setError("Description cannot exceed 500 characters.");
      return;
    }

    setLoading(true);

    try {
      await createCustomGroup({
        name: trimmedName,
        description: trimmedDescription,
      });

      setName("");
      setDescription("");

      if (onSuccess) {
        await onSuccess();
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
     <div
        onClick={onCancel}
        className="fixed inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-sm z-50"
      />

    <FormAnimation show={true}>
    <form onSubmit={handleSubmit} className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#111827] dark:text-[#FAFAFA] z-[100] p-4 min-[500px]:p-6 min-[900px]:p-8 bg-[#FFFFFF] dark:bg-[#000000] rounded-2xl dark:border-[#674646] border-[#836565] border-2 w-[95vw] max-w-[520px] max-h-[100vh] overflow-hidden flex flex-col">
      <div className="mb-6 flex items-start gap-3 pr-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white sm:text-xl">
            Create Custom Group
          </h2>
        </div>
        <div
            onClick={onCancel}
            className="absolute top-3 right-3 cursor-pointer"
          >
            <RxCross2 className="w-7 h-7 rounded-full p-1 text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200" />
          </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-300"
        >
          {error}
        </div>
      )}

      <div className="space-y-5">
        <div>
          <label
            htmlFor="group-name"
            className="mb-2 block text-sm font-medium text-gray-800 dark:text-gray-200"
          >
            Group name <span className="text-red-500">*</span>
          </label>

          <input
            id="group-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Diwali 2026, Goa Trip, College Semester"
            maxLength={100}
            required
            autoFocus
            className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA]"
          />

          <p className="mt-1 text-right text-xs text-gray-400">
            {name.length}/100
          </p>
        </div>

        <div>
          <label
            htmlFor="group-description"
            className="mb-2 block text-sm font-medium text-gray-800 dark:text-gray-200"
          >
            Description <span className="text-gray-400">(optional)</span>
          </label>

          <textarea
            id="group-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="What expenses will this group contain?"
            maxLength={500}
            rows={4}
            className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA]"
          />

          <p className="mt-1 text-right text-xs text-gray-400">
            {description.length}/500
          </p>
        </div>
      </div>

      <div className="mt-7 flex  gap-3 sm:flex-row sm:justify-between">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="px-3 py-2 rounded-lg text-base font-semibold border border-[#836565] dark:border-[#262626] text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={loading}
          className="px-0.5 py-1 md:px-1 md:py-2 lg:px-2 lg:py-3  rounded-lg text-base font-semibold text-white bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] transition duration-200"
        >
          {loading ? (
            <>
              <LoaderCircle size={17} className="animate-spin" />
              Creating...
            </>
          ) : (
            <>
              Create Group
            </>
          )}
        </button>
      </div>
    </form>
    </FormAnimation>
    </>

  );
}

export default CreateCustomGroup;
