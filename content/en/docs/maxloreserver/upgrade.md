---
title: Upgrade, roll back, or retire an instance
description: Preserve repositories, settings, and cached scripts, verify an upgrade, and safely retire a server.
---

## Check two things before upgrading

- **Outstanding notifications.** Look for unconfirmed `post` events in `logs/app.log`. A restart clears the in-memory retry queue. Compare records with the receiver to avoid missing or processing events twice.
- **Remote scripts.** Instances using `discovery` accept managed scripts by default after upgrading to a version that supports them. To opt out, [disable managed scripts locally](/docs/maxloreserver/command-hooks/) before the new program starts for the first time. Older versions do not recognize this setting.

Choose the target version from [GitHub Releases](https://github.com/lorebox/maxloreserver/releases). Follow the [installation guide](/docs/maxloreserver/install/) to select and verify the package.

## Upgrade in the existing application directory

1. Schedule maintenance and pause writes. Record the current version, repositories, branches, and a historical file you can verify. [Stop the service gracefully](/docs/maxloreserver/operations/).
2. Back up the old executable and scripts, `local.toml`, the actual storage directories (default `data/`), and any existing `managed-hooks/` directory. The cache contains scripts. Restrict access to the service account.
3. Extract the new package into an empty directory. Replace only the executable and service control scripts in the original directory. Preserve settings, data, and cache permissions. Review listeners, authentication, and hook settings, especially any local opt-out.
4. Run `./bin/loreserver --version` or, on Windows, `.\bin\loreserver.exe -V`. Verify the new package version, start the service, and check the logs.
5. Verify repositories, branches, and the historical file. For LoreBox, check connectivity, the handshake, and rule sync. Test a push in a test repository before resuming team writes.

## Roll back

Stop the new service. If anyone has written data since the upgrade, save it separately and decide how to preserve those changes before restoring anything. Restore the previous executable, scripts, configuration, and matching data from the backup. Remove `managed_command_hooks` from configurations for versions that do not recognize it. Older versions may be unable to read newer data. Repeat the upgrade checks in order.

## Retire an instance permanently

Complete the repository handoff. Keep the instance online while an administrator removes all managed rule assignments. Verify that the instance has synced an empty rule set before stopping it and [removing the registration](/docs/servers/status/). An assignment count of zero alone cannot confirm that the instance has cleared its rules. Treat local caches and backups as sensitive configuration and inventory manually installed scripts separately.
