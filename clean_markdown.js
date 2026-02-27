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
