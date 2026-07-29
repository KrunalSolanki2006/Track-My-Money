import { useState, useCallback } from "react";
import { Bot, User, Copy, Check, Download, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

/* ─────────────────────────────────────────
   Code Block with copy + language badge
───────────────────────────────────────── */
const CodeBlock = ({ language, children }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(children || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="my-4 rounded-xl overflow-hidden"
      style={{ border: "1px solid #2a2a2a" }}
    >
      {/* Header bar */}
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{ background: "#161616", borderBottom: "1px solid #2a2a2a" }}
      >
        <div className="flex items-center gap-2">
          <span
            className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider"
            style={{ background: "rgba(131,101,101,0.18)", color: "#836565" }}
          >
            {language || "code"}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-[11px] transition-colors duration-150 px-2 py-1 rounded-md"
          style={{ color: copied ? "#4ade80" : "#555" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = copied ? "#4ade80" : "#888")}
          onMouseLeave={(e) => (e.currentTarget.style.color = copied ? "#4ade80" : "#555")}
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Highlighted code */}
      <SyntaxHighlighter
        language={language || "text"}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          padding: "16px 20px",
          fontSize: "13px",
          lineHeight: "1.65",
          background: "#111111",
        }}
        showLineNumbers={false}
        wrapLongLines
      >
        {children || ""}
      </SyntaxHighlighter>
    </div>
  );
};

/* ─────────────────────────────────────────
   Markdown component map
───────────────────────────────────────── */
const mdComponents = {
  /* Headings */
  h1: ({ children }) => (
    <h1 className="text-xl font-bold text-white mt-5 mb-3 pb-2" style={{ borderBottom: "1px solid #222" }}>
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-lg font-semibold text-white mt-4 mb-2">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-base font-semibold mt-3 mb-1.5" style={{ color: "#c4a882" }}>
      {children}
    </h3>
  ),

  /* Paragraph */
  p: ({ children }) => (
    <p className="text-[14.5px] leading-7 my-1.5" style={{ color: "#d1d1d1" }}>
      {children}
    </p>
  ),

  /* Inline */
  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic" style={{ color: "#c4a882" }}>{children}</em>
  ),

  /* Inline code */
  code: ({ inline, className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className || "");
    if (!inline && match) {
      return (
        <CodeBlock language={match[1]}>
          {String(children).replace(/\n$/, "")}
        </CodeBlock>
      );
    }
    return (
      <code
        className="px-1.5 py-0.5 rounded text-[13px] font-mono"
        style={{ background: "#232323", color: "#e06c75", border: "1px solid #2e2e2e" }}
        {...props}
      >
        {children}
      </code>
    );
  },

  /* Lists */
  ul: ({ children }) => (
    <ul className="my-2 space-y-1">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-2 space-y-1">{children}</ol>
  ),
  li: ({ children, ordered, index }) => (
    <li className="flex items-start gap-2.5 text-[14.5px] leading-7" style={{ color: "#d1d1d1" }}>
      <span
        className="flex-shrink-0 mt-[10px] w-1.5 h-1.5 rounded-full"
        style={{ background: "#836565" }}
      />
      <span className="flex-1">{children}</span>
    </li>
  ),

  /* Blockquote */
  blockquote: ({ children }) => (
    <blockquote
      className="my-3 pl-4 py-1"
      style={{ borderLeft: "3px solid #836565", color: "#888" }}
    >
      {children}
    </blockquote>
  ),

  /* Horizontal rule */
  hr: () => (
    <hr className="my-4" style={{ border: "none", borderTop: "1px solid #222" }} />
  ),

  /* Tables */
  table: ({ children }) => (
    <div className="overflow-x-auto my-4 rounded-xl" style={{ border: "1px solid #252525" }}>
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead style={{ background: "#1a1a1a" }}>{children}</thead>
  ),
  th: ({ children }) => (
    <th
      className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide"
      style={{ color: "#836565", borderBottom: "1px solid #252525" }}
    >
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td
      className="px-4 py-2.5 text-[13px]"
      style={{ color: "#ccc", borderBottom: "1px solid #1e1e1e" }}
    >
      {children}
    </td>
  ),
};

/* ─────────────────────────────────────────
   Main ChatMessage component
───────────────────────────────────────── */
const ChatMessage = ({
  role,
  message,
  time,
  action,
  payload,
  isStreaming = false,
}) => {
  const isUser = role === "user";
  const hasReport = action === "MONTHLY_REPORT" && payload?.reportUrl;
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(message || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [message]);

  const handleDownload = useCallback(() => {
    if (!payload?.reportUrl) return;
    const link = document.createElement("a");
    link.href = payload.reportUrl;
    link.download = payload.fileName || "Monthly_Report.pdf";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [payload]);

  /* ── USER bubble ── */
  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 24, scale: 0.97 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="flex gap-3 justify-end"
      >
        <div className="max-w-[78%] sm:max-w-[65%] flex flex-col items-end">
          <div
            className="rounded-2xl rounded-br-sm px-5 py-3.5 shadow-md"
            style={{
              background: "linear-gradient(135deg, #836565 0%, #5e3f3f 100%)",
              boxShadow: "0 2px 16px rgba(131,101,101,0.3)",
            }}
          >
            <p className="text-[14.5px] leading-7 text-white whitespace-pre-wrap break-words">
              {message}
            </p>
          </div>
          {time && (
            <p className="text-[10px] mt-1.5 pr-1" style={{ color: "#3a3a3a" }}>
              {time}
            </p>
          )}
        </div>

        {/* User avatar */}
        <div
          className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center mt-1"
          style={{ background: "linear-gradient(135deg, #836565, #5e3f3f)" }}
        >
          <User size={15} className="text-white" />
        </div>
      </motion.div>
    );
  }

  /* ── AI bubble ── */
  return (
    <motion.div
      initial={{ opacity: 0, x: -24, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="flex gap-3 justify-start group"
    >
      {/* AI avatar */}
      <div
        className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center mt-1 shadow-md"
        style={{
          background: "linear-gradient(135deg, #836565, #5e3f3f)",
          boxShadow: "0 2px 10px rgba(131,101,101,0.3)",
        }}
      >
        <Bot size={15} className="text-white" />
      </div>

      <div className="max-w-[85%] sm:max-w-[80%] flex flex-col">
        {/* Main bubble */}
        <div
          className="relative rounded-2xl rounded-bl-sm px-5 py-4"
          style={{
            background: "#171717",
            border: "1px solid #242424",
          }}
        >
          {/* Copy button — appears on hover when done streaming */}
          <AnimatePresence>
            {!isStreaming && message && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute top-3 right-3 p-1.5 rounded-lg transition-all duration-150 opacity-0 group-hover:opacity-100"
                style={{ background: "#242424", border: "1px solid #2e2e2e" }}
                onClick={handleCopy}
                title="Copy message"
              >
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0.6 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.6 }}
                    >
                      <Check size={12} style={{ color: "#4ade80" }} />
                    </motion.div>
                  ) : (
                    <motion.div key="copy" initial={{ scale: 0.6 }} animate={{ scale: 1 }}>
                      <Copy size={12} style={{ color: "#666" }} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Message content via ReactMarkdown */}
          <div className="ai-markdown-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
              {message || ""}
            </ReactMarkdown>
          </div>

          {/* Streaming cursor */}
          {isStreaming && (
            <motion.span
              className="inline-block ml-0.5 rounded-sm align-middle"
              style={{ width: 2, height: 16, background: "#836565" }}
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.55, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          {/* Download Report card */}
          {hasReport && !isStreaming && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.3 }}
              className="mt-5 pt-4 rounded-xl p-4"
              style={{
                background: "#111111",
                border: "1px solid #252525",
              }}
            >
              {/* File info */}
              <div className="flex items-center gap-2 mb-3">
                <FileText size={14} style={{ color: "#836565" }} />
                <span className="text-xs font-medium" style={{ color: "#888" }}>
                  {payload.fileName || "Monthly_Report.pdf"}
                </span>
              </div>

              {/* Download button */}
              <motion.button
                onClick={handleDownload}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold shadow-md"
                style={{
                  background: "linear-gradient(135deg, #836565, #5e3f3f)",
                  color: "#fff",
                  boxShadow: "0 4px 16px rgba(131,101,101,0.35)",
                }}
              >
                <Download size={15} />
                Download Report
              </motion.button>
            </motion.div>
          )}
        </div>

        {/* Timestamp */}
        {time && !isStreaming && (
          <p className="text-[10px] mt-1.5 pl-1" style={{ color: "#3a3a3a" }}>
            {time}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default ChatMessage;