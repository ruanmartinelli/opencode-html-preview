# opencode-html-preview

Renders HTML/JS inline in the OpenCode Desktop chat timeline.

- ` ```preview ` (also `html-preview`, `html-live`) blocks render live once the closing fence arrives.
- ` ```html ` blocks are left alone and stay as code.
- A reload button re-runs the preview from scratch.
- Previews run in an `<iframe sandbox="allow-scripts allow-forms">` without same-origin access, sized to their content (up to 720px) and themed with `--bg`, `--bg-raised`, `--fg`, `--muted`, `--border`, `--accent`, `--font-sans`, `--font-mono`.
- The server part tells the model when to emit ` ```preview ` blocks. Turn that off with the `teachModel: false` plugin option.

## Develop

```sh
bun install
bun run dev   # vite build --watch; OpenCode Desktop reloads the GUI on each rebuild
```

Load it from the global `~/.config/opencode/opencode.json`:

```jsonc
{
  "plugins": ["/absolute/path/to/opencode-html-preview"]
}
```

The GUI plugin API (`./gui-experimental`) is experimental and may change between OpenCode releases.
