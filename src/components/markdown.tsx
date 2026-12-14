import Image from "next/image";
import ReactMarkdown from "react-markdown";

export function Markdown({ children }: { children: string }) {
  return (
    <div className="md">
      <ReactMarkdown
        components={{
          // An image with no source, ![Caption](), shows as an empty slot.
          img: ({ src, alt }) =>
            typeof src === "string" && src ? (
              <Image src={src} alt={alt ?? ""} width={1200} height={900} className="h-auto w-full rounded-xl" />
            ) : (
              <span className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-raised text-sm text-muted">
                {alt}
              </span>
            ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
