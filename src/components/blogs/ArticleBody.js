export function parseArticleMarkdown(markdown = "") {
  const lines = String(markdown).split(/\r?\n/);
  const blocks = [];
  const toc = [];
  const faqs = [];

  let i = 0;
  let inFaqSection = false;
  let currentFaqQuestion = null;

  const makeId = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 80);

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i += 1;
      continue;
    }

    // H2 Heading
    if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      const id = makeId(text);
      inFaqSection = text.toLowerCase().includes("frequently asked questions");
      currentFaqQuestion = null;
      toc.push({ id, title: text });
      blocks.push({ type: "h2", id, text });
      i += 1;
      continue;
    }

    // H3 Heading
    if (line.startsWith("### ")) {
      const text = line.slice(4).trim();
      const id = makeId(text);
      if (inFaqSection) {
        currentFaqQuestion = text;
      }
      blocks.push({ type: "h3", id, text });
      i += 1;
      continue;
    }

    // Highlighted Tip / Callout (> ...)
    if (line.startsWith("> ")) {
      const calloutLines = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        calloutLines.push(lines[i].trim().slice(2).trim());
        i += 1;
      }
      blocks.push({ type: "callout", text: calloutLines.join(" ") });
      continue;
    }

    // Unordered list (- ... or * ...)
    if (line.startsWith("- ") || line.startsWith("* ")) {
      const items = [];
      while (
        i < lines.length &&
        (lines[i].trim().startsWith("- ") || lines[i].trim().startsWith("* "))
      ) {
        items.push(lines[i].trim().slice(2).trim());
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    // Ordered list (1. ...)
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, "").trim());
        i += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("## ") &&
      !lines[i].trim().startsWith("### ") &&
      !lines[i].trim().startsWith("> ") &&
      !lines[i].trim().startsWith("- ") &&
      !lines[i].trim().startsWith("* ") &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    const paraText = paraLines.join(" ");
    if (inFaqSection && currentFaqQuestion) {
      faqs.push({ question: currentFaqQuestion, answer: paraText });
      currentFaqQuestion = null;
    }
    blocks.push({ type: "p", text: paraText });
  }

  const wordCount = markdown.trim().split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200));

  return { blocks, toc, faqs, readingMinutes, wordCount };
}

function renderInlineBold(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[#081C44]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default function ArticleBody({ blocks }) {
  return (
    <div className="space-y-5 text-sm sm:text-[15px] text-[#5D687D] leading-[1.85]">
      {blocks.map((block, idx) => {
        if (block.type === "h2") {
          return (
            <h2
              key={idx}
              id={block.id}
              className="pt-6 scroll-mt-24 font-display text-2xl sm:text-[28px] font-extrabold tracking-[-0.02em] text-[#081C44] leading-snug"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3
              key={idx}
              id={block.id}
              className="pt-3 scroll-mt-24 font-display text-lg sm:text-xl font-bold text-[#081C44] leading-snug"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === "callout") {
          return (
            <div
              key={idx}
              className="rounded-xl border border-[#E6ECF5] border-l-4 border-l-[#0B4FF0] bg-[#F5F8FD] px-5 py-4 text-xs sm:text-sm text-[#081C44] leading-relaxed"
            >
              {renderInlineBold(block.text)}
            </div>
          );
        }

        if (block.type === "ul") {
          return (
            <ul key={idx} className="space-y-2.5 pl-5 list-disc marker:text-[#1F6FE5]">
              {block.items.map((item, j) => (
                <li key={j}>{renderInlineBold(item)}</li>
              ))}
            </ul>
          );
        }

        if (block.type === "ol") {
          return (
            <ol
              key={idx}
              className="space-y-2.5 pl-5 list-decimal marker:font-semibold marker:text-[#0B4FF0]"
            >
              {block.items.map((item, j) => (
                <li key={j}>{renderInlineBold(item)}</li>
              ))}
            </ol>
          );
        }

        return <p key={idx}>{renderInlineBold(block.text)}</p>;
      })}
    </div>
  );
}
