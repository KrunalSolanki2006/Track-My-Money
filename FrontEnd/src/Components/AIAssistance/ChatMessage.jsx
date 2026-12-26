
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";

export default function ChatMessage({ content }) {
  return (
    <div className="
      max-w-full
      text-sm
      leading-7
      text-white
      break-words
      [&_p]:mb-3
      [&_p:last-child]:mb-0
      [&_strong]:font-bold
      [&_strong]:text-[#E8CACA]
      [&_h1]:mb-3
      [&_h1]:mt-4
      [&_h1]:text-lg
      [&_h1]:font-bold
      [&_h2]:mb-2
      [&_h2]:mt-4
      [&_h2]:text-base
      [&_h2]:font-bold
      [&_h3]:mb-2
      [&_h3]:mt-3
      [&_h3]:font-semibold
      [&_ul]:mb-3
      [&_ul]:ml-5
      [&_ul]:list-disc
      [&_ol]:mb-3
      [&_ol]:ml-5
      [&_ol]:list-decimal
      [&_li]:mb-1
      [&_blockquote]:my-3
      [&_blockquote]:border-l-2
      [&_blockquote]:border-[#A87979]
      [&_blockquote]:pl-3
      [&_blockquote]:text-[#D1BABA]
      [&_hr]:my-4
      [&_hr]:border-[#494949]
      [&_a]:text-[#D6AAAA]
      [&_a]:underline
      [&_code]:rounded
      [&_code]:bg-[#383838]
      [&_code]:px-1
      [&_code]:py-0.5
      [&_code]:text-[#E8CACA]
      [&_table]:my-3
      [&_table]:w-full
      [&_table]:border-collapse
      [&_th]:border
      [&_th]:border-[#555555]
      [&_th]:bg-[#383030]
      [&_th]:p-2
      [&_th]:text-left
      [&_td]:border
      [&_td]:border-[#494949]
      [&_td]:p-2
    ">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSanitize]}
        components={{
          a: ({ ...props }) => (
            <a
              {...props}
              target="_blank"
              rel="noopener noreferrer"
            />
          ),

          table: ({ ...props }) => (
            <div className="my-3 max-w-full overflow-x-auto">
              <table {...props} />
            </div>
          )
        }}
      >
        {content || ""}
      </ReactMarkdown>
    </div>
  );
}
