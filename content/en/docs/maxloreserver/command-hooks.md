---
title: Receive and troubleshoot managed Command Hooks
description: Control whether LoreBox can distribute scripts, check sync status, and handle outages, load failures, and local opt-outs.
---

This guide is for instance operators. Site administrators [create and assign rules](/docs/admin/command-hooks/). To send events directly to your own service, use a [standalone HTTP hook](/docs/maxloreserver/http-hooks/).

## Decide whether to accept scripts before starting or upgrading

On versions that support managed scripts, enabling `[hooks.maxloreserver]` in `discovery` mode defaults `managed_command_hooks` to `true`. Administrators of the connected site can then assign scripts. Scripts can access files, environment variables, and network resources available to the service account. Connect only to trusted sites and limit service account permissions.

To decline scripts, add this line to the existing `[hooks.maxloreserver]` section in `local.toml`. Keep the existing connection settings.

```toml
managed_command_hooks = false
```

Use an unquoted boolean. [Restart the instance](/docs/maxloreserver/operations/) and verify that the Admin Panel shows managed scripts as disabled locally. Platform checks and local `[hooks.command]` scripts still run. If pushes still fail, check both before removing any platform rules.

## Verify that rules work

1. [Complete the handshake](/docs/maxloreserver/events/). Ask an administrator to confirm the registration name, operating system, and version in **Lore Servers**.
2. Check the assignment count. New registrations inherit no scripts from other instances. If there are no assignments, ask the administrator to check rule targets and whether the rules are enabled.
3. Wait for `synced`. This status only confirms that the rules loaded. Trigger a matching event. For example, push a change that should fail on a test branch. Verify that the client receives the reason and the repository has no new revision.

<figure>

![MaxLoreServer Command Hooks showing synced with 4 assigned and 4 active](../../../../src/assets/screenshots/commands.status.png)

<figcaption>The demo instance has loaded four Shell rules. Last report shows the latest sync report. It does not track script execution.</figcaption>
</figure>

Rule edits take effect after sync without restarting. Changing the local setting requires a restart. After you reenable managed scripts, the instance must fetch current rules even if an old cache exists. Protected writes may fail until sync completes.

## Troubleshoot sync issues

| Symptom | Next step |
| --- | --- |
| `unsupported_version` | Check the running version and [plan an upgrade](/docs/maxloreserver/upgrade/). Changing the registration type alone cannot add support. |
| `disabled_locally` | Check the local setting. Switch it to `true` and restart only if the operator agrees to accept scripts. |
| Instance unavailable for selection | Check `/bin/sh` on Linux and macOS. Windows PowerShell support is experimental. Check for PowerShell 7 or 5.1. |
| Old checks still run after an update | Check connectivity, the last sync time, and script syntax. If download or validation fails, the last valid rules remain active. |
| Writes fail on first startup or after an identity change | Check registration credentials and cache permissions. Restore connectivity and wait for valid rules or an explicitly empty rule set. Keep the cache intact. |

A trusted cache may remain active after an offline restart. Removing the registration alone cannot revoke offline scripts. [Retire the instance safely](/docs/maxloreserver/upgrade/) before taking it out of service.
