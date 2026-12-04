# opencode-html-preview

Renders ` ```preview ` code blocks as live, sandboxed HTML/JS inline in the OpenCode Desktop chat.

- Also accepts `html-preview` and `html-live`. Plain ` ```html ` stays as code.
- Runs in an `<iframe sandbox>` with no same-origin access, sized to its content (up to 720px), with a reload button.
- Follows the app theme through `--bg`, `--bg-raised`, `--fg`, `--muted`, `--border`, `--accent`, `--font-sans`, `--font-mono`.
- Tells the model when to emit previews. Disable with the `teachModel: false` plugin option.

## Install

```sh
git clone https://github.com/ruanmartinelli/opencode-html-preview
cd opencode-html-preview
bun install && bun run build
```

Add the directory to the global `~/.config/opencode/opencode.json`:

```jsonc
{
  "plugins": ["/absolute/path/to/opencode-html-preview"]
}
```

Use `bun run dev` to rebuild on change. The GUI plugin API is experimental and may change between OpenCode releases.
