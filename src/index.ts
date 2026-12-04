import { Plugin } from "@opencode/plugin"

const INSTRUCTIONS = `<html-preview>
This client renders fenced code blocks tagged \`preview\` as live, sandboxed HTML right in the conversation.

Use a \`\`\`preview block when showing something rendered helps more than describing it: UI mockups, charts, diagrams, calculators, small interactive demos. Do not use it for ordinary code examples; keep those in \`\`\`html, which stays as code.

Rules for \`\`\`preview blocks:
- Self-contained: inline <style> and <script> only. External scripts, stylesheets, fonts and network requests may be blocked.
- A fragment is enough (no <html>/<head>/<body> needed). The frame is as wide as the chat column and grows with the content up to about 720px, so lay out responsively and do not size to 100vh.
- Follow the app theme with these CSS variables: --bg, --bg-raised, --fg, --muted, --border, --accent, --font-sans, --font-mono. The default text color, font and color-scheme are already set; the background is transparent.
- No localStorage, cookies, alert/prompt, popups or navigation: the frame is sandboxed. State is lost when the block scrolls far out of view.
</html-preview>`

export default Plugin.define({
  id: "html-preview",
  async setup(ctx) {
    if (ctx.options.teachModel === false) return
    await ctx.session.hook("context", (event) => {
      event.system.push({ type: "text", text: INSTRUCTIONS })
    })
  },
})
