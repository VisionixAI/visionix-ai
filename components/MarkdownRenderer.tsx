import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import Mermaid from "@/components/Mermaid";

function textFromChildren(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map((child) => textFromChildren(child)).join("");
  }
  if (children && typeof children === "object" && "props" in children) {
    return textFromChildren(
      (children as { props?: { children?: ReactNode } }).props?.children,
    );
  }
  return "";
}

export default function MarkdownRenderer({ content }: { content: string }) {
  if (!content.trim()) {
    return (
      <div className="rounded-lg border border-white/10 bg-[#141414] p-6">
        <h1 className="text-xl font-medium text-[#f2f2f0]">
          Documentation is unavailable
        </h1>
        <p className="mt-2 text-[#c8c8c2]">
          The notes for this page did not load. Refresh, or read the CLI README
          on GitHub.
        </p>
        <a
          href="https://github.com/VisionixAI/visionix/blob/main/cli/README.md"
          className="mt-4 inline-flex text-sm text-[#f2f2f0] underline decoration-white/25 underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open the CLI README
        </a>
      </div>
    );
  }

  return (
    <div className="docs-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          pre({ children }) {
            return <>{children}</>;
          },
          code({ className, children }) {
            const match = /language-(\w+)/.exec(className || "");

            if (match?.[1] === "mermaid") {
              return <Mermaid chart={textFromChildren(children).trim()} />;
            }

            if (!match) {
              return <code>{children}</code>;
            }

            return (
              <pre>
                <code className={className}>{children}</code>
              </pre>
            );
          },
          a({ href, children }) {
            const external = href?.startsWith("http");
            return (
              <a
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
