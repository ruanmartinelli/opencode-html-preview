export const FRAME_SOURCE = "opencode-html-preview"
export const HOST_SOURCE = "opencode-html-preview-host"

export interface Theme {
  mode: "light" | "dark"
  vars: Record<string, string>
}

const BASE_CSS = `
:root { color: var(--fg); font-family: var(--font-sans); font-size: 14px; line-height: 1.5; }
html, body { background: transparent; }
body { margin: 0; padding: 12px; }
*, *::before, *::after { box-sizing: border-box; }
`

function bridge(id: string, theme: Theme) {
  const config = JSON.stringify({ id, theme }).replace(/</g, "\\u003c")
  return `<script>(() => {
  const { id, theme } = ${config}
  const root = document.documentElement
  const apply = (theme) => {
    root.style.colorScheme = theme.mode
    root.dataset.theme = theme.mode
    for (const [name, value] of Object.entries(theme.vars)) root.style.setProperty(name, value)
  }
  apply(theme)
  const post = () => parent.postMessage({ source: "${FRAME_SOURCE}", id, height: Math.ceil(root.getBoundingClientRect().height) }, "*")
  addEventListener("message", (event) => {
    if (event.source === parent && event.data && event.data.source === "${HOST_SOURCE}") apply(event.data.theme)
  })
  addEventListener("DOMContentLoaded", () => {
    const observer = new ResizeObserver(post)
    observer.observe(root)
    observer.observe(document.body)
    post()
  })
  addEventListener("load", post)
})()</script>`
}

export function wrapHtml(code: string, id: string, theme: Theme) {
  const head = `<meta charset="utf-8"><style>${BASE_CSS}</style>${bridge(id, theme)}`

  if (!/<html[\s>]|<!doctype/i.test(code)) {
    return `<!doctype html><html><head>${head}</head><body>${code}</body></html>`
  }
  if (/<head[\s>]/i.test(code)) return code.replace(/<head(\s[^>]*)?>/i, (tag) => tag + head)
  if (/<html[\s>]/i.test(code)) return code.replace(/<html(\s[^>]*)?>/i, (tag) => `${tag}<head>${head}</head>`)
  return code.replace(/<!doctype[^>]*>/i, (tag) => tag + head)
}
