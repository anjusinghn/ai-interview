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
