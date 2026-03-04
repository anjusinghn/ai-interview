export type CleanMarkdownOptions = {
  keepUrls?: boolean
  keepLinks?: boolean
  minWords?: number
  allowTables?: boolean
  allowCode?: boolean
  allowQuotes?: boolean
  allowLists?: boolean
  allowHeadings?: boolean
}

export function cleanMarkdown(raw: string, opts: CleanMarkdownOptions = {}): string {
  const {
    keepUrls = false,
    keepLinks = false,
    minWords = 2,
    allowTables = true,
    allowCode = true,
    allowQuotes = true,
    allowLists = true,
    allowHeadings = true,
  } = opts

  let txt = String(raw || "")

  // Normalize newlines
  txt = txt.replace(/\r\n?/g, "\n")

  // Remove HTML comments
  txt = txt.replace(/<!--[\s\S]*?-->/g, "")

  // Remove <script>/<style> blocks completely
  txt = txt.replace(/<script[\s\S]*?<\/script>/gi, "")
  txt = txt.replace(/<style[\s\S]*?<\/style>/gi, "")

  // Protect fenced code blocks first (so we don't reformat inside)
  // We'll temporarily replace them with tokens.
  const codeBlocks: string[] = []
  txt = txt.replace(/```([\s\S]*?)```/g, (_m, inner) => {
    const token = `@@CODE_BLOCK_${codeBlocks.length}@@`
    codeBlocks.push(String(inner))
    return token
  })

  // Convert <pre><code>...</code></pre> to fenced blocks as well
  txt = txt.replace(/<pre[^>]*>\s*<code[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/gi, (_m, inner) => {
    const token = `@@CODE_BLOCK_${codeBlocks.length}@@`
    codeBlocks.push(String(inner).replace(/<\/?[^>]+>/g, "")) // strip tags inside code
    return token
  })

  // Remove Markdown images and HTML <img>
  txt = txt.replace(/!\[[^\]]*?\]\([^)]+?\)/g, "") // ![alt](url)
  txt = txt.replace(/<img\b[^>]*>/gi, "")

  // Replace <br> with newlines
  txt = txt.replace(/<br\s*\/?>/gi, "\n")

  // Strip most HTML tags but keep their text
  txt = txt.replace(
    /<(?!\/?(?:h[1-6]|p|li|ul|ol|blockquote|table|thead|tbody|tr|th|td|em|strong|code)\b)[^>]*>/gi,
    "",
  )

  // Convert basic HTML headings/paragraph/list tags to plain lines (best effort)
  // We won't attempt a full HTML to MD conversion; just keep text.
  txt = txt.replace(/<\/?(?:p|em|strong)>/gi, "")

  // Handle Markdown links
  if (!keepLinks) {
    // [text](url) -> text
    txt = txt.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
  }

  // Handle bare URLs
  if (!keepUrls) {
    txt = txt.replace(/https?:\/\/\S+/g, "")
  }

  // Collapse spam like word.word.word... -> word…
  txt = txt.replace(/\b([A-Za-z]{3,})(?:\.\1){2,}\b/g, "$1…")

  // Restore fenced code blocks (as triple-backtick blocks)
  txt = txt.replace(/@@CODE_BLOCK_(\d+)@@/g, (_m, idx) => {
    const inner = codeBlocks[Number(idx)] || ""
    return (
      "```" + (inner.startsWith("\n") ? "" : "\n") + inner.replace(/\n+$/, "") + "\n```"
    )
  })

  // Split into lines and normalize
  let lines = txt
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .map((l) => l.replace(/•/g, "-")) // bullets
    .map((l) => l.replace(/\u00A0/g, " ")) // nbsp
    .filter((l) => l.length > 0)

  // Simple structural classifiers
  const isHeading = (l: string) => /^#{1,6}\s+/.test(l)
  const isList = (l: string) => /^(\-|\*|\d+\.)\s+/.test(l)
  const isQuote = (l: string) => /^>\s+/.test(l)
  const isTableLine = (l: string) => /\|/.test(l) && /[^|]\|[^|]/.test(l) // contains at least one cell sep
  const isFenceStart = (l: string) => /^```/.test(l)

  // If code disabled, drop fenced blocks
  if (!allowCode) {
    const cleaned: string[] = []
    let inFence = false
    for (const l of lines) {
      if (isFenceStart(l)) {
        inFence = !inFence
        continue
      }
      if (!inFence) cleaned.push(l)
    }
    lines = cleaned
  }

  // Filter lines based on content
  const filtered: string[] = []
  let inFence = false
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]

    if (isFenceStart(l)) {
      inFence = !inFence
      if (allowCode) filtered.push(l)
      continue
    }
    if (inFence) {
      if (allowCode) filtered.push(l)
      continue
    }

    if (!allowHeadings && isHeading(l)) continue
