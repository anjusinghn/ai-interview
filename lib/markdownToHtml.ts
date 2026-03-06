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

  const closeAllBlocks = () => {
    flushParagraph(pbuf)
    flushList()
    flushBlockquote()
    flushTable()
  }

  while (i < lines.length) {
    let line = lines[i]
    const raw = line

    // code fences
    if (/^```/.test(raw)) {
      if (!inCode) {
        closeAllBlocks()
        inCode = true
        out.push('<pre><code>')
      } else {
        inCode = false
        out.push('</code></pre>')
      }
      i++
      continue
    }
    if (inCode) {
      out.push(`${escapeHtml(raw)}\n`)
      i++
      continue
    }

    // table row detection: contains at least one pipe with text around
    if (/[^|]\|[^|]/.test(raw)) {
      flushParagraph(pbuf)
      flushList()
      flushBlockquote()
      const cells = raw.split('|').map(s => s.trim()).filter((_c, idx, arr) => !(idx === 0 && raw.trimStart().startsWith('|')) && !(idx === arr.length - 1 && raw.trimEnd().endsWith('|')))
      tableRows.push(cells)
      inTable = true
      i++
      // check next lines; we'll flush when a non-table line appears
      // so continue loop
      // if next line not a table, flush below after determining
      if (i < lines.length && !/[^|]\|[^|]/.test(lines[i])) {
        flushTable()
      }
      continue
    } else if (inTable) {
      flushTable()
    }

    // headings
    const h = raw.match(/^(#{1,6})\s+(.*)$/)
    if (h) {
      closeAllBlocks()
      const level = Math.min(6, h[1].length)
      const text = h[2].trim()
      out.push(`<h${level}>${renderInline(escapeHtml(text))}</h${level}>`)
      i++
      continue
    }

    // blockquote
    const bq = raw.match(/^>\s+(.*)$/)
    if (bq) {
      flushParagraph(pbuf)
      if (!inBlockquote) {
        flushList()
        inBlockquote = true
        out.push('<blockquote>')
      }
      out.push(`<p>${renderInline(escapeHtml(bq[1]))}</p>`)
      i++
      // close if next line not a quote
      if (i < lines.length && !/^>\s+/.test(lines[i])) {
        flushBlockquote()
      }
      continue
    } else if (inBlockquote) {
      flushBlockquote()
    }

    // lists
    let li: RegExpMatchArray | null
    if ((li = raw.match(/^[-*]\s+(.*)$/))) {
      flushParagraph(pbuf)
      if (listType !== 'ul') {
        flushList()
        listType = 'ul'
        out.push('<ul>')
      }
      out.push(`<li>${renderInline(escapeHtml(li[1]))}</li>`)
      i++
      if (i < lines.length && !/^([-*]|\d+\.)\s+/.test(lines[i])) {
        flushList()
      }
      continue
    }
    if ((li = raw.match(/^(\d+)\.\s+(.*)$/))) {
      flushParagraph(pbuf)
      if (listType !== 'ol') {
        flushList()
        listType = 'ol'
        out.push('<ol>')
      }
      out.push(`<li>${renderInline(escapeHtml(li[2]))}</li>`)
      i++
      if (i < lines.length && !/^([-*]|\d+\.)\s+/.test(lines[i])) {
        flushList()
      }
      continue
    }

    // blank line -> paragraph break
    if (/^\s*$/.test(raw)) {
      flushParagraph(pbuf)
      i++
      continue
    }

    // otherwise accumulate paragraph
    pbuf.push(raw)
    i++
  }

  closeAllBlocks()

  return out.join('')
}

