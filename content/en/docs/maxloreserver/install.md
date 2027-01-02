---
title: Install MaxLoreServer
description: Choose a package for your operating system and processor, start your first local instance, and decide whether to connect it to LoreBox.
---

MaxLoreServer is a repository service based on Lore Server. You can run it independently or connect it to LoreBox. Start it locally before opening access to your team.

## Choose a package

Open **Download package** on the [MaxLoreServer page](/maxloreserver/). Choose the platform of the server that will run the service. Linux x64, Linux ARM64, and macOS (Apple silicon) use `.tar.gz`. Windows x64 uses `.zip`. For an existing instance, [plan your upgrade and backup](/docs/maxloreserver/upgrade/) before replacing any files.

Find the exact package filename in [GitHub Releases](https://github.com/lorebox/maxloreserver/releases) and download `SHA256SUMS` from that release. Run `sha256sum filename` on Linux, `shasum -a 256 filename` on macOS, or `Get-FileHash filename -Algorithm SHA256` in Windows PowerShell. Replace `filename` with the package name. Stop if the result differs from the checksum listed for that file.

Use a dedicated service account and extract the archive into an empty directory. Replace `package` with the actual filename stem.

### Linux and macOS

```sh
tar -xzf package.tar.gz
cd maxloreserver
./bin/loreserver --version
```

### Windows PowerShell

```powershell
Expand-Archive .\package.zip -DestinationPath .
Set-Location .\maxloreserver
.\bin\loreserver.exe -V
```

## Start the instance

1. Check that the application version matches the package name. The underlying Lore version has its own number.
2. Open `local.toml`. Keep `127.0.0.1` for local testing. Check that the service account can read and write the data directory and that the ports are available.
3. From the application directory, run `./start.sh` or, on Windows, `.\start.ps1`. Check `logs/server.log` for configuration, permission, or listener errors. Once the service runs in the background, you can close the terminal.

If only local connections work, check whether the service listens only on loopback. Configure authentication and restrict network access before opening the service to other hosts. A loopback address will point teammates to their own machines.

## Next steps

- [Configure and manage the service](/docs/maxloreserver/operations/) to change ports, read logs, or stop the instance.
- [Set up a standalone HTTP hook](/docs/maxloreserver/http-hooks/) to notify your build system.
- [Connect to LoreBox](/docs/maxloreserver/events/) to manage repositories and enforce rules, then test a push.
