# OpenClaw configuration

A starter [OpenClaw](https://github.com/openclaw/openclaw) Gateway config, locked
down by default. Nothing in here is enabled until you turn it on and add your own
IDs, so a fresh install won't accept messages from anyone you haven't allowlisted.

| File | Goes to | Purpose |
| --- | --- | --- |
| `openclaw.json` | `~/.openclaw/openclaw.json` | Gateway config (JSON5) |
| `.env.example` | `~/.openclaw/.env` | API keys and channel tokens |

On native Windows those paths are `%USERPROFILE%\.openclaw\`.

## Install

Requires Node.js 22.22.3+, 24.15+, or 25.9+ (26 recommended) and an API key from
a model provider.

```powershell
# Windows (PowerShell)
iwr -useb https://openclaw.ai/install.ps1 | iex
```

```bash
# macOS / Linux / WSL2
curl -fsSL https://openclaw.ai/install.sh | bash
```

The docs list three supported paths on Windows: the native Hub app (easiest), the
PowerShell installer, and running the Gateway under WSL2.

## Apply this config

1. Run onboarding once so the directory structure and daemon exist:

   ```bash
   openclaw onboard --install-daemon
   ```

2. Copy `openclaw.json` to `~/.openclaw/openclaw.json`. It must be a real file,
   not a symlink — OpenClaw rejects symlinked configs. To keep it somewhere else,
   point `OPENCLAW_CONFIG_PATH` at it instead.

3. Copy `.env.example` to `~/.openclaw/.env` and fill in your keys.

4. Edit `openclaw.json` and, for the one channel you use, set `enabled: true` and
   add your own ID to `allowFrom`. Leave the others disabled.

5. Validate and start:

   ```bash
   openclaw doctor          # add --fix to auto-repair common problems
   openclaw gateway status  # Gateway listens on port 18789
   openclaw dashboard       # opens the Control UI
   ```

An invalid config prevents startup, so run `doctor` before restarting. Config
edits hot-reload; you don't need to restart for most changes.

## What the defaults do

- **One agent**, `main`, named Clawd, working out of `~/.openclaw/workspace`.
- **Allowlist-only DMs** on every channel (`dmPolicy: "allowlist"` with empty
  `allowFrom`), so an enabled-but-unconfigured channel still talks to nobody.
- **Mention-gated groups** — in group chats the agent only responds when named.
- **Per-peer session scope**, so two people messaging the bot don't share a
  conversation context.
- **Elevated actions off** (`elevatedDefault: "off"`).
- **Sandbox off.** Not because sandboxing is unwanted, but because the Docker
  backend needs a running daemon and an unavailable backend blocks agent startup.
  Once Docker Desktop (or a WSL2 Docker daemon) is up, set
  `agents.defaults.sandbox.mode` to `"non-main"` or `"all"`.

## Editing from the CLI

```bash
openclaw config show
openclaw config get agents.defaults.model
openclaw config set channels.telegram.botToken "..."
```

## A note on Microsoft PC Manager's "Claw secure sandbox"

That's a separate Windows feature and not the same thing as
`agents.defaults.sandbox` above — this config does not drive it, and I haven't
verified how the two interact. Configure that one from the PC Manager UI.

## Sources

- [OpenClaw repository](https://github.com/openclaw/openclaw)
- [Configuration](https://github.com/openclaw/openclaw/blob/main/docs/gateway/configuration.md)
- [Configuration examples](https://github.com/openclaw/openclaw/blob/main/docs/gateway/configuration-examples.md)
- [Agents configuration](https://github.com/openclaw/openclaw/blob/main/docs/gateway/config-agents.md)
- [Getting started](https://github.com/openclaw/openclaw/blob/main/docs/start/getting-started.md)
