---
title: "Find project owners and troubleshoot repository creation, renaming, and deletion"
description: "Locate projects by owner and server and distinguish remote repositories from LoreBox records."
---

## Find projects by owner or server

Search **Admin Panel → Spaces**, filter by current **Owner**, and check the path and owner. Selecting the name opens the space in a new tab. Select the repository count on a **Lore Servers** card to open **Repositories** filtered by server and status. Clear filters if a project is missing.

<figure>

![Space directory with the All owners filter](../../../../src/assets/screenshots/admin.spaces.png)

<figcaption>After a transfer, return to All owners if the space is missing.</figcaption>
</figure>

## Trace a problem to the right owner

If someone cannot clone `Horizon`, ask for the full path including the namespace.

1. Narrow **Spaces → All owners** by owner. Verify **Path** and **Owner**. Display names can repeat.
2. In **Repositories**, select the namespace and keep **All statuses**. Review **Server**, **Owner**, **Status**, and **Lore repository ID**.
3. If several projects on the same server fail, check **Lore Servers**. If one member cannot open a Ready repository, check their permissions and client endpoint.
4. Give the operator the path, server, repository ID, and time of the check. Recreating a repository at the same path can change its ID.

<figure>

![Repository directory with ownership and server details](../../../../src/assets/screenshots/admin.repositories.png)

<figcaption>Record the full path and server to distinguish repositories with the same name.</figcaption>
</figure>

## Create or retry a repository

1. In **Repositories**, start creation. Choose the namespace and Lore Server, then enter the short name and description.
2. After submission, find the full path in the list. If creation stalls, check the [server connection](/docs/servers/status/) and original request result.
3. Use **Retry creation** on the original row. Wait for **Ready** before browsing files. Avoid creating duplicates under new names.

## Resolve a pending or failed rename

1. In **Admin Panel → Repositories**, open **All rename states**. Select **Renaming** to see pending requests or **Rename failed** to find requests that need attention. A repository can still show **Ready** while a rename is pending.
2. Check the repository ID, both paths, and the reason for the failure. If confirmation timed out, check the server connection. If the IDs don't match, ask the server operator to verify the remote ID before taking action. Another repository may have the same name.
3. Select **Retry rename** to try the requested name again. Select **Cancel rename** to abandon a change that hasn't taken effect. If the server has already renamed the repository, canceling confirms the new path and leaves the new name in place.
4. Refresh the list and check that the rename status has cleared. Open the repository at its final path and verify the clone address. To start a new rename, ask a repository manager to use [repository settings](/docs/repositories/list/).

## Check the impact of deletion

Confirm backups and handoff with the project owner. Verify namespace, short name, and server before choosing delete on the row. You can't delete a repository during creation or while a rename is pending or unresolved. Normal deletion removes the remote repository and cleans up the platform record.

If remote deletion fails, read the message and verify storage directly. A final option to remove from LoreBox only clears the platform record without retrying remote deletion. When remote status is uncertain, cancel and keep the record for investigation.
