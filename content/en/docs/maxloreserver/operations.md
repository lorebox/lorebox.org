---
title: Configure, start, and stop MaxLoreServer
description: Change listener addresses and storage paths in local.toml, restart the instance, and diagnose problems with server.log and app.log.
---

Open the application directory as the service account. If several instances share a host, check the directory before restarting anything.

## Before changing settings

Back up `local.toml`. Edit existing sections to avoid duplicate definitions. The package ships with these defaults.

| Section | Default | What to check |
| --- | --- | --- |
| `[server.grpc]` | `127.0.0.1:42337` | Point the internal LoreBox connection at the actual gRPC endpoint. |
| `[server.quic]` | `127.0.0.1:42337` | QUIC uses the same port number as gRPC over a different transport. |
| `[server.http]` | `127.0.0.1:42339` | Keep this port separate from the LoreBox callback address. |
| `[immutable_store.local]`, `[mutable_store.local]` | `data` | Check both paths. Changing a path leaves existing repositories in place. |

If old repositories disappear after a restart, pause writes and check the application directory, both storage paths, and service account permissions. Avoid recreating repositories with the same names in an empty directory.

## Manage the process

| Task | Linux and macOS | Windows PowerShell |
| --- | --- | --- |
| Start in the background | `./start.sh` | `.\start.ps1` |
| Apply local changes | `./restart.sh` | `.\restart.ps1` |
| Stop gracefully | `./stop.sh` | `.\stop.ps1` |
| Debug in the foreground after stopping the background process | `./start.sh -f` | `.\start.ps1 -Foreground` |

Check for unconfirmed notifications before restarting. A restart clears the in-memory retry queue. Afterward, check recent logs and read a known repository from your usual client. Changes to managed rules alone take effect without a restart.

## Find the right log

- **Startup fails.** Check `logs/server.log` for syntax errors, port conflicts, and directory permissions.
- **The instance runs but cannot connect to LoreBox.** Search `logs/app.log` for `discover`. Check [both connection addresses](/docs/maxloreserver/events/), certificates, and registration credentials.
- **A push fails.** Trace the operation by `correlation_id` to identify local scripts, [managed scripts](/docs/maxloreserver/command-hooks/), or platform checks.
- **A push succeeds but a notification is missing.** Check [delivery and retries](/docs/maxloreserver/http-hooks/) by `event_id` and `target` before attempting another push.
