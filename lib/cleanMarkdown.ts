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

