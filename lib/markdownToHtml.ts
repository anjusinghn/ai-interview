// Minimal, safe-ish Markdown -> HTML renderer for our cleaned markdown
// Assumes input is pre-cleaned (no raw HTML) by cleanMarkdown

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function renderInline(md: string): string {
  // inline code first
  md = md.replace(/`([^`]+?)`/g, (_m, code) => `<code>${escapeHtml(code)}</code>`)
  // bold then italics
  md = md.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>')
  md = md.replace(/\*([^*]+?)\*/g, '<em>$1</em>')
  return md
}

export function renderMarkdownToHtml(src: string): string {
  const lines = String(src || '').split(/\n/)

  const out: string[] = []
  let i = 0
  let inCode = false
  let listType: 'ul' | 'ol' | null = null
  let inBlockquote = false
  let inTable = false
  let tableRows: string[][] = []

  const flushParagraph = (buf: string[]) => {
    if (!buf.length) return
    const text = buf.join(' ').trim()
    if (text) out.push(`<p>${renderInline(escapeHtml(text))}</p>`) 
    buf.length = 0
  }
  let pbuf: string[] = []

  const flushList = () => {
    if (!listType) return
    out.push(`</${listType}>`)
    listType = null
  }

  const flushBlockquote = () => {
    if (!inBlockquote) return
    out.push('</blockquote>')
    inBlockquote = false
  }

  const flushTable = () => {
    if (!inTable) return
    if (tableRows.length) {
      // Detect header divider row like ---
      let header: string[] | null = null
      let startIdx = 0
      if (tableRows.length >= 2 && tableRows[1].every(c => /^:?-{3,}:?$/.test(c.trim()))) {
        header = tableRows[0]
        startIdx = 2
      }
      const rows = tableRows.slice(startIdx)
      const thead = header ? `<thead><tr>${header.map(h => `<th>${renderInline(escapeHtml(h.trim()))}</th>`).join('')}</tr></thead>` : ''
      const tbody = `<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${renderInline(escapeHtml(c.trim()))}</td>`).join('')}</tr>`).join('')}</tbody>`
      out.push(`<table>${thead}${tbody}</table>`)
    }
    tableRows = []
    inTable = false
  }
