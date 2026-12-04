import { createEffect, createSignal, on, onCleanup, untrack } from "solid-js"
import { usePlugin } from "@opencode/plugin/gui"
import type { definition } from "./definition"
import { FRAME_SOURCE, HOST_SOURCE, wrapHtml, type Theme } from "./wrapHtml"

const MIN_HEIGHT = 48
const MAX_HEIGHT = 720
const INITIAL_HEIGHT = 160

// The timeline unmounts blocks that scroll away; this keeps the height each block had.
const remembered = new Map<string, number>()

const THEME_VARS: Record<string, [token: string, light: string, dark: string]> = {
  "--bg": ["--v2-background-bg-base", "#ffffff", "#161616"],
  "--bg-raised": ["--v2-background-bg-layer-01", "#f5f5f5", "#202020"],
  "--fg": ["--v2-text-text-base", "#1a1a1a", "#ededed"],
  "--muted": ["--v2-text-text-muted", "#6b6b6b", "#a0a0a0"],
  "--border": ["--v2-border-border-base", "#dddddd", "#333333"],
  "--accent": ["--v2-text-text-accent", "#2563eb", "#7aa2f7"],
  "--font-sans": ["--v2-font-family-sans", "system-ui, sans-serif", "system-ui, sans-serif"],
  "--font-mono": ["--v2-font-family-mono", "ui-monospace, monospace", "ui-monospace, monospace"],
}

function readTheme(mode: "light" | "dark"): Theme {
  const style = getComputedStyle(document.documentElement)
  const vars: Record<string, string> = {}
  for (const [name, [token, light, dark]] of Object.entries(THEME_VARS)) {
    vars[name] = style.getPropertyValue(token).trim() || (mode === "dark" ? dark : light)
  }
  return { mode, vars }
}

export function HtmlBlock(props: { code: string }) {
  const ctx = usePlugin<typeof definition>()
  const id = crypto.randomUUID()
  const [height, setHeight] = createSignal(remembered.get(props.code) ?? INITIAL_HEIGHT)
  let frame: HTMLIFrameElement | undefined

  const onMessage = (event: MessageEvent) => {
    const data = event.data
    if (!frame || event.source !== frame.contentWindow) return
    if (!data || data.source !== FRAME_SOURCE || data.id !== id || typeof data.height !== "number") return
    setHeight(Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, data.height)))
    remembered.set(props.code, height())
  }
  window.addEventListener("message", onMessage)
  onCleanup(() => window.removeEventListener("message", onMessage))

  createEffect(
    on(
      () => ctx.appearance.mode(),
      (appearance) => {
        // Theme tokens settle a frame after the mode flips.
        requestAnimationFrame(() =>
          frame?.contentWindow?.postMessage({ source: HOST_SOURCE, theme: readTheme(appearance) }, "*"),
        )
      },
      { defer: true },
    ),
  )

  const srcdoc = () => wrapHtml(props.code, id, readTheme(untrack(() => ctx.appearance.mode())))

  const reload = () => {
    if (frame) frame.srcdoc = srcdoc()
  }

  return (
    <div class="ohp-root">
      <div class="ohp-bar">
        <ctx.ui.Tooltip value={ctx.t("reload")}>
          <ctx.ui.IconButton icon="refresh" label={ctx.t("reload")} variant="ghost-muted" size="small" onClick={reload} />
        </ctx.ui.Tooltip>
      </div>
      <iframe
        ref={frame}
        class="ohp-frame"
        title={ctx.t("frame")}
        sandbox="allow-scripts allow-forms"
        referrerpolicy="no-referrer"
        srcdoc={srcdoc()}
        style={{ height: `${height()}px` }}
      />
    </div>
  )
}
