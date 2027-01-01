---
title: "Register and configure a Lore Server"
description: "Connect an existing server to LoreBox and configure separate addresses for the backend and clients."
---

These steps apply to both the standard Lore Server and MaxLoreServer. If you’re deciding which one to use, [compare the two servers](/docs/servers/choose/).

## First connection

As a site administrator, open **Admin Panel → Lore Servers**. If only **Generate signing key** appears, review the explanation and confirm generation to display the list. For an existing key, open **Manage signing key** to verify its identifier and public JWKS.

## Register a server

1. Select **Create server**. Names support English letters, digits, and underscores, as in `Studio_01`. Names differing only in case count as duplicates.
2. Enter the complete backend address in **Internal Lore URL**. Add at least one client clone base URL. Hosts can differ. Clients see endpoints in the order entered, with repository paths appended.
3. Optionally enter a description. Set login, repository, and refresh token lifetimes in minutes. Blank fields inherit defaults. Entering the current default explicitly pins it.
4. Select **This server runs MaxLoreServer** only for an actual MaxLoreServer instance. Save and open **View configuration** from the list.
5. Have the operator apply the TOML configuration to the target service and restart as required. Keep configurations containing tokens out of repositories and tickets.

## Separate internal and client addresses

|Field|Example|Purpose|
|---|---|---|
|**Server name**|`Studio_01`|Identifies the server during repository creation. Use 1–64 characters. The name is permanent.|
|**Internal Lore URL**|`lore://storage.example.org:41337`|Backend access via `lore` or `lores`|
|**Client clone endpoints**|`grpcs://projects.example.org:443`|Lore client access via `lore`, `lores`, `grpc`, or `grpcs`|

Replace example domains with reachable hosts. Include an explicit port from 1 to 65535. Omit credentials, repository paths, queries, and fragments. Enclose IPv6 addresses in brackets. Use **Add endpoint** for additional, distinct client endpoints.

For `studio/Horizon`, LoreBox appends the repository path to the base address. If every copied URL has the same extra directory, check the base for an accidental project path.

<figure>

![Studio_01 registration with separate internal and client addresses](../../../../src/assets/screenshots/servers.create.png)

<figcaption>Test each address from its intended environment, including a member's device.</figcaption>
</figure>

## View and apply the configuration

After saving the registration, return to **Admin Panel → Lore Servers** and select **View configuration** on the server card. Check the server name at the top of the panel so you apply the settings to the right instance.

<figure>

![Server configuration for Studio with the TOML settings and copy and download buttons](../../../../src/assets/screenshots/servers.configuration.png)

<figcaption>This MaxLoreServer example uses an invalid sample token. The standard Lore Server configuration omits the [hooks.maxloreserver] section.</figcaption>
</figure>

1. Select **Copy TOML** or **Download TOML**. Use the download option if the browser blocks clipboard access.
2. Back up the configuration file the instance reads. The MaxLoreServer package uses `local.toml`. For standard Lore Server, check the startup arguments. Merge settings section by section, keeping your storage paths and listener settings. On MaxLoreServer, [decide whether to accept managed scripts](/docs/maxloreserver/command-hooks/) first. Preserve any explicit local opt-out.
3. Apply the settings to every instance using this registration and restart each one. Return to **Lore Servers** and select **Refresh status**.

MaxLoreServer initiates the handshake at startup. If **Connection** shows a working connection but **Hook handshake** is incomplete, [check the server status](/docs/servers/status/). You can view and download the configuration without resetting the token. Use the file from your own registration and store real credentials securely.

## Check the server before enabling repository renames

Check the [server version](/docs/servers/choose/). Ask the operator to verify the effective `[server.grpc]` settings on each instance. Set `request_handler_timeout_seconds` to at most `300` seconds so a request can't outlast the period when LoreBox reserves both names. Changing token lifetimes won't change this timeout.

## Understand token lifetimes

|Setting|Typical default|On expiration|
|---|---|---|
|**Login token**|15 minutes|The client can renew automatically with a valid refresh token.|
|**Repository token**|5 minutes|Obtain new short-lived access to that repository.|
|**Refresh token**|43,200 minutes or 30 days|Sign in again to resume renewal.|

Check the current form placeholders for defaults. All values use minutes. Clear an override and save to inherit the site default again.

## Test both connections

Check [connection and handshake status](/docs/servers/status/), then ask a member to test **Files → Copy clone URL** from their usual network. If only cloning fails, verify that members can reach the advertised endpoint.
