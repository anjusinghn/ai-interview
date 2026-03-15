function parseFlags(argv) {
  const flags = {
    keepUrls: false,
    keepLinks: false,
    minWords: 2,
    allowTables: true,
    allowCode: true,
    allowQuotes: true,
    allowLists: true,
    allowHeadings: true,
  };
  argv.forEach((arg) => {
    if (arg === "--keep-urls") flags.keepUrls = true;
    else if (arg === "--keep-links") flags.keepLinks = true;
    else if (arg.startsWith("--min-words=")) {
      const n = Number(arg.split("=")[1]);
      if (!Number.isNaN(n) && n >= 0) flags.minWords = n;
    } else if (arg === "--no-tables") flags.allowTables = false;
    else if (arg === "--no-code") flags.allowCode = false;
    else if (arg === "--no-quotes") flags.allowQuotes = false;
    else if (arg === "--no-lists") flags.allowLists = false;
    else if (arg === "--no-headings") flags.allowHeadings = false;
  });
  return flags;
}

function cleanMarkdown(raw, opts = {}) {
  const {
    keepUrls = false,
    keepLinks = false,
    minWords = 2,
    allowTables = true,
    allowCode = true,
    allowQuotes = true,
    allowLists = true,
    allowHeadings = true,
  } = opts;

  let txt = String(raw || "");

  // Normalize newlines
  txt = txt.replace(/\r\n?/g, "\n");

  // Remove HTML comments
  txt = txt.replace(/<!--[\s\S]*?-->/g, "");

  // Remove <script>/<style> blocks completely
  txt = txt.replace(/<script[\s\S]*?<\/script>/gi, "");
  txt = txt.replace(/<style[\s\S]*?<\/style>/gi, "");

  // Protect fenced code blocks first (so we don't reformat inside)
  // We'll temporarily replace them with tokens.
  const codeBlocks = [];
  txt = txt.replace(/```([\s\S]*?)```/g, (m, inner) => {
    const token = `@@CODE_BLOCK_${codeBlocks.length}@@`;
    codeBlocks.push(inner);
    return token;
  });

  // Convert <pre><code>...</code></pre> to fenced blocks as well
  txt = txt.replace(
    /<pre[^>]*>\s*<code[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/gi,
    (_, inner) => {
      const token = `@@CODE_BLOCK_${codeBlocks.length}@@`;
      codeBlocks.push(inner.replace(/<\/?[^>]+>/g, "")); // strip tags inside code
      return token;
    },
  );

  // Remove Markdown images and HTML <img>
  txt = txt.replace(/!\[[^\]]*?\]\([^)]+?\)/g, ""); // ![alt](url)
  txt = txt.replace(/<img\b[^>]*>/gi, "");

  // Replace <br> with newlines
  txt = txt.replace(/<br\s*\/?>/gi, "\n");

  // Strip most HTML tags but keep their text
  txt = txt.replace(
    /<(?!\/?(?:h[1-6]|p|li|ul|ol|blockquote|table|thead|tbody|tr|th|td|em|strong|code)\b)[^>]*>/gi,
    "",
  );

  // Convert basic HTML headings/paragraph/list tags to plain lines (best effort)
  // We won't attempt a full HTML to MD conversion; just keep text.
  txt = txt.replace(/<\/?(?:p|em|strong)>/gi, "");
  // Keep table HTML lines as text (later filtered) if allowTables.

  // Handle Markdown links
  if (!keepLinks) {
    // [text](url) -> text
    txt = txt.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
  }

  // Handle bare URLs
  if (!keepUrls) {
    txt = txt.replace(/https?:\/\/\S+/g, "");
  }

  // Collapse spam like word.word.word... -> word…
  txt = txt.replace(/\b([A-Za-z]{3,})(?:\.\1){2,}\b/g, "$1…");

  // Restore fenced code blocks (as triple-backtick blocks)
  txt = txt.replace(/@@CODE_BLOCK_(\d+)@@/g, (_, idx) => {
    const inner = codeBlocks[Number(idx)] || "";
    return (
      "```" +
      (inner.startsWith("\n") ? "" : "\n") +
      inner.replace(/\n+$/, "") +
      "\n```"
    );
  });

  // Split into lines and normalize
  let lines = txt
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .map((l) => l.replace(/•/g, "-")) // bullets
    .map((l) => l.replace(/\u00A0/g, " ")) // nbsp
    .filter((l) => l.length > 0);

  // Simple structural classifiers
  const isHeading = (l) => /^#{1,6}\s+/.test(l);
  const isList = (l) => /^(\-|\*|\d+\.)\s+/.test(l);
  const isQuote = (l) => /^>\s+/.test(l);
  const isTableLine = (l) => /\|/.test(l) && /[^|]\|[^|]/.test(l); // contains at least one cell sep
  const isFenceStart = (l) => /^```/.test(l);

  // If code disabled, drop fenced blocks
  if (!allowCode) {
    const cleaned = [];
    let inFence = false;
    for (const l of lines) {
      if (isFenceStart(l)) {
        inFence = !inFence;
        continue;
      }
      if (!inFence) cleaned.push(l);
    }
    lines = cleaned;
  }

  // Filter lines based on content
  const filtered = [];
  let inFence = false;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];

    if (isFenceStart(l)) {
      inFence = !inFence;
      if (allowCode) filtered.push(l);
      continue;
    }
    if (inFence) {
      if (allowCode) filtered.push(l);
      continue;
    }

    if (!allowHeadings && isHeading(l)) continue;
    if (!allowLists && isList(l)) continue;
    if (!allowQuotes && isQuote(l)) continue;
    if (!allowTables && isTableLine(l)) continue;

    // Drop trivial CTA-like lines (very generic heuristic; conservative)
    if (
      /^\b(get|download|book|start|try|signup|sign up|log in|login|contact|subscribe)\b/i.test(
        l,
      ) &&
      l.split(/\s+/).length <= 6
    ) {
      continue;
    }

    // Keep headings/lists/quotes/tables regardless of length
    if (isHeading(l) || isList(l) || isQuote(l) || isTableLine(l)) {
      filtered.push(l);
      continue;
    }

    // Keep substantive paragraphs
    const wordCount = l.split(/\s+/).filter(Boolean).length;
    if (wordCount >= minWords || l.length >= 25) {
      filtered.push(l);
    }
  }

  // De-duplicate consecutive identical lines
  const dedup = [];
  for (const l of filtered) {
    if (!dedup.length || dedup[dedup.length - 1] !== l) dedup.push(l);
  }

  // Insert blank lines between blocks: headings vs text/list/quote/table/code
  const out = [];
  const prevType = () => {
    if (!out.length) return null;
    const p = out[out.length - 1];
    if (/^#{1,6}\s+/.test(p)) return "h";
    if (/^(\-|\*|\d+\.)\s+/.test(p)) return "l";
    if (/^>\s+/.test(p)) return "q";
    if (/^```/.test(p)) return "c";
    if (/\|/.test(p) && /[^|]\|[^|]/.test(p)) return "t";
    return "p";
  };

  for (let i = 0; i < dedup.length; i++) {
    const l = dedup[i];
    const thisType = /^#{1,6}\s+/.test(l)
      ? "h"
      : /^(\-|\*|\d+\.)\s+/.test(l)
        ? "l"
        : /^>\s+/.test(l)
          ? "q"
          : /^```/.test(l)
            ? "c"
            : /\|/.test(l) && /[^|]\|[^|]/.test(l)
              ? "t"
              : "p";
    const pType = prevType();

    if (out.length) {
      // put a blank line between different block types or after a heading
      if (pType !== thisType || thisType === "h" || pType === "h") out.push("");
    }
    out.push(l);
  }

  // Collapse multiple blank lines to max 2
  return (
    out
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim() + "\n"
  );
}

// --- CLI runner ---
if (require.main === module) {
  const flags = parseFlags(process.argv.slice(2));
  let data = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => (data += chunk));
  process.stdin.on("end", () => {
    const cleaned = cleanMarkdown(data, flags);
    process.stdout.write(cleaned);
  });
}

module.exports = { cleanMarkdown };
