import { Bot, Circle } from "lucide-react";

const ChatHeader = () => {
  return (
    <div className="flex items-center justify-between px-6 py-3 border-b  bg-[#FFFFFF]  dark:bg-[#151515] dark:border-[#262626] border-[#b1b1b1]">
      {/* Left */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-xl bg-[#272727] flex items-center justify-center">
          <Bot size={28} className="text-[#836565]" />
        </div>

        <div>
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight  text-[#111827] dark:text-[#FAFAFA]">
            AI Assistant
          </h1>

          <p className="text-sm text-[#6B7280] dark:text-[#A1A1AA] mt-1">
            Your Smart Financial Companion
          </p>
        </div>
      </div>

     
    </div>
  );
};

export default ChatHeader;