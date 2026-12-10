import type { ElementType } from "react";

export default function Split({ text, as: Tag = "h2", className = "" }: { text: string; as?: ElementType; className?: string }) {
  return (
    <Tag className={className} data-split aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="split-word" aria-hidden>
          <span>{w}&nbsp;</span>
        </span>
      ))}
    </Tag>
  );
}
