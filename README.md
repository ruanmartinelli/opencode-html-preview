# opencode-html-preview

Live, sandboxed HTML/JS previews inline in the **OpenCode Desktop** chat.

Registers a `CodeBlock` renderer for ` ```preview ` fences through the GUI plugin API, and a `context` hook that tells the model when to emit them.

## Setup

1. Clone and build the plugin. Tested with OpenCode **2.4.4** and `@opencode/plugin` **2.4.4**.

```sh
git clone https://github.com/ruanmartinelli/opencode-html-preview.git
cd opencode-html-preview
bun install && bun run build
```

2. Add the directory to your global `~/.config/opencode/opencode.json`:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["/absolute/path/to/opencode-html-preview"],
}
```

**Note:** The GUI part uses the experimental `./gui-experimental` export, which may change between OpenCode releases.

## Options

```jsonc
{
  "plugins": [
    {
      "package": "/absolute/path/to/opencode-html-preview",
      "options": { "teachModel": false },
    },
  ],
}
```

| Option | Default | Behavior |
| --- | --- | --- |
| `teachModel` | `true` | Add instructions to each agent request describing when and how to write ` ```preview ` blocks. |

## Behavior

- **Trigger:** renders `preview`, `html-preview`, and `html-live` fences once the closing fence arrives. Plain ` ```html ` stays as code.
- **Sandbox:** runs in an `<iframe sandbox="allow-scripts allow-forms">` with no same-origin access, so previews cannot reach the app, its storage, or its IPC.
- **Sizing:** the frame follows its content's height, from 48px up to 720px, then scrolls inside.
- **Theme:** exposes `--bg`, `--bg-raised`, `--fg`, `--muted`, `--border`, `--accent`, `--font-sans`, and `--font-mono`, and updates them live when the app theme changes.
- **Reload:** a button re-runs the preview from scratch. Blocks scrolled far out of view are unmounted by the timeline and restart when they return.

## Development

```sh
bun install
bun run dev        # rebuild the GUI bundle on change; the app reloads it
bun run typecheck
```
