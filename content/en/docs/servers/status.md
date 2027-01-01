---
title: "Check server status and rotate credentials"
description: "Distinguish connectivity, Hook handshake, and repository status when changing configuration."
---

## Read a server card

In **Admin Panel → Lore Servers**, choose **Refresh status** and check the timestamp before acting.

- **Connection** shows whether LoreBox reaches the server. Verify the internal URL and running service if it fails.
- **Hook handshake** shows whether MaxLoreServer completed its handshake. Selecting a server type alone cannot prove connectivity. Check **Hook capabilities** for supported features.
- **Repositories** counts link to lists filtered by server and status. For pending creation, follow the [administrator steps](/docs/admin/resources/).

## Edit and rotate tokens

1. Choose **Edit** on the card. Changes to descriptions, clone endpoints, or lifetimes preserve the Hook token. Changing the MaxLoreServer internal target or switching to a standard server invalidates it.
2. To reset a token, open **View configuration**, verify the instance, and confirm the reset. Use the HTTPS administration page to protect credentials.
3. Retrieve the complete configuration again and update every instance using this registration. Refresh status to confirm the handshake. On a conflict or uncertain result, reload the registration before another reset.

<figure>

![Studio card showing Connected and Established](../../../../src/assets/screenshots/servers.status-view.png)

<figcaption>Check the connection and handshake separately. Verify the client endpoint for member access.</figcaption>
</figure>

## Diagnose status combinations

|Symptom|First check|
|---|---|
|All repositories fail|Check **Internal Lore URL**, the running host and port, then refresh.|
|**Connection** succeeds but cloning fails|Test the clone endpoint from the member's network. Confirm the URL and authorization use the same site.|
|No **Hook handshake** on a standard registration|Verify the actual server type. Only MaxLoreServer reports this status.|
|Connected without a handshake|Verify complete current configuration and recent target, token, or server type changes.|
|Incomplete configuration|Ask the operator to verify the site encryption key. Basic settings lack the full Hook configuration.|

**Service environment** shows parameters reported by the service. Each reported address or limit may still need verification. The list refreshes periodically. Record timestamps to compare observations accurately.

## When to retrieve new configuration

- **Viewing configuration** repeatedly leaves tokens in place.
- **Resetting a token or changing the MaxLoreServer internal target** invalidates old credentials immediately. Schedule maintenance and apply the full configuration everywhere.
- **Switching to a standard server** invalidates the Hook token. Standard configuration omits the dedicated Hook section. Verify integration again if switching back.
- **Recreating a registration under the same name** gives it a new identity. Clients may need to sign in again. Instances need new configuration.

## Why scripts might not run after a successful handshake

The handshake confirms communication. Check the operating system, version, assignment count, and latest sync result to see whether scripts have loaded. If there are no assignments, ask a site administrator to check the targets in [Command Hooks](/docs/admin/command-hooks/). Once scripts sync, trigger a matching operation to check the result. If the instance is offline, runs an unsupported version, or has disabled managed scripts locally, [troubleshoot the instance](/docs/maxloreserver/command-hooks/).

## Remove a registration

Review linked repositories and instances and complete the handoff. If you use managed scripts, remove all assignments and [confirm the instance received an empty rule set](/docs/maxloreserver/upgrade/). Removing the registration leaves offline caches intact. Use the delete action in the edit panel, check the target, and confirm. Resolve any reported dependencies. Removing a MaxLoreServer registration invalidates its token. Reusing the name cannot restore the old connection.
