---
title: Choose a Lore Server
description: Compare the standard Lore Server with MaxLoreServer before connecting an existing server or deploying a new one.
---

**We recommend [MaxLoreServer](/maxloreserver/) for new deployments.** It supports everyday collaboration and lets you check changes before a push, record activity after it succeeds, and notify external services.

Already running a standard Lore Server? [Connect your existing server](/docs/servers/register/) to manage repositories, browse files, assign permissions, and review code in LoreBox.

## Compare the two servers

| What you can do in LoreBox | Standard Lore Server | MaxLoreServer |
| --- | --- | --- |
| Manage repositories, space members, and roles | Yes | Yes |
| Browse files and thumbnails, compare revisions, and comment on changes | Yes | Yes |
| See comment activity, subscribe to discussions, receive [comment webhooks](/docs/hooks/configure/), and get notified when a space repository is created or deleted | Yes | Yes |
| Enforce [push rules](/docs/rules/configure/) | No | Yes |
| See activity for pushes, branch creation, and branch archiving | No | Yes |
| Use [branch webhooks](/docs/hooks/configure/) to run external checks or trigger builds | No | Yes |

If you need to [rename repositories](/docs/repositories/list/), check the running server version. Renaming has been verified on standard Lore Server 0.16.0 and a development build of MaxLoreServer based on Lore 0.16.1. Standard Lore Server 0.15.0 doesn't support renaming. Upgrading LoreBox alone won't add support to an older server.

For example, a standard server works if you want to notify an administrator when someone creates a repository in a space. Choose MaxLoreServer to check file paths before each push or start a build after a successful push.

## Get connected

Register either server in **Admin Panel → Lore Servers**. Check which version is running, then [configure the addresses and apply the TOML settings](/docs/servers/register/). Selecting **This server runs MaxLoreServer** declares the server type. It does not replace the installed software.

<figure>

![Connection, Hook handshake, and repository count on the Lore Servers page](../../../../src/assets/screenshots/servers.status-view.png)

<figcaption>Check Connection for both server types. For MaxLoreServer, also check Hook handshake and Hook capabilities.</figcaption>
</figure>

You can [install MaxLoreServer](/docs/maxloreserver/install/) without LoreBox and connect it directly to [your HTTP service](/docs/maxloreserver/http-hooks/). If you connect it to LoreBox, [check the connection and handshake](/docs/servers/status/), then [verify events with a test push](/docs/maxloreserver/events/).

To run the same check on multiple servers, use compatible MaxLoreServer instances to sync [scripts assigned by an administrator](/docs/admin/command-hooks/) automatically. On standard Lore Server 0.16 or later, install the script package manually and redeploy it after each change.
