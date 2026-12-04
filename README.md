# opencode-html-preview

Live, sandboxed HTML/JS previews inline in the **OpenCode Desktop** chat.

![A bar chart rendered inline in the OpenCode Desktop chat](https://raw.githubusercontent.com/ruanmartinelli/opencode-html-preview/main/assets/screenshot.png)

Registers a `CodeBlock` renderer for ` ```preview ` fences through the GUI plugin API, and a `context` hook that tells the model when to emit them.

## Setup

Install the plugin from npm. Tested with OpenCode **2.4.4** and `@opencode/plugin` **2.4.4**.

```sh
opencode plugin add opencode-html-preview@latest
```

OpenCode downloads the plugin and adds it to your global `opencode.json`. With `@latest`, it checks for new versions on startup and every 24 hours, and installs them on its own.

**Note:** The GUI part uses the experimental `./gui-experimental` export, which may change between OpenCode releases.

## Options

```jsonc
{
  "plugins": [
    {
      "package": "opencode-html-preview@latest",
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

To try a local checkout, put its absolute path in `plugins` instead of the package name.

Pushing to `main` with a new `version` in `package.json` publishes that version to npm.
