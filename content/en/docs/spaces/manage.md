---
title: "Create a space and transfer ownership"
description: "Set up a team namespace, create repositories, and plan for changes in membership."
---

## Create a team space

1. Sign in and choose **Create space** from **Spaces** or the space switcher. Enter a unique **Space path** such as `studio`. Use 5–30 lowercase English letters, digits, or underscores, starting with a letter.
2. Optionally enter a **Description**. Check for conflicts with usernames and spaces, then create the space. The name initially matches the path. You become the sole **Owner**.
3. Verify ownership in **Overview**. Edit **Space name** and **Description** under **Settings → Basic settings** to display a different name. The path is permanent.

With settings access, use **Upload avatar**, **Change avatar**, or **Remove avatar** to set, replace, or reset the space image. The avatar saves independently. Check it in the space switcher.

<figure>

![LoreBox Studio overview, owner, and recent repositories](../../../../src/assets/screenshots/spaces.overview.png)

<figcaption>Verify the space and owner before creating a team repository.</figcaption>
</figure>

## Create a team repository

With creation permission, open **Repositories → Create repository** in the space. Check the space in the dialog title, choose a Lore Server, and enter a short name and description. Confirm the path begins with the space namespace. Check [repository roles](/docs/repositories/roles/) for project access.

## Distinguish the two owners

Suppose Parzival owns the space and Art3mis is a member who owns a repository in it.

|Action|Space ownership|Repository ownership|
|---|---|---|
|Parzival chooses Art3mis in **Transfer ownership** and confirms|Art3mis becomes sole Owner. Parzival becomes Admin.|Existing repository owners stay the same.|
|Art3mis leaves while Parzival still owns the space|Parzival remains Owner.|Parzival takes over Art3mis's repositories in this space. Art3mis loses other direct repository roles there.|

Check the successor's username in **Members** and clear filters in **Repositories** to review every project. After transfer, ask the new owner to reopen **Settings** and check access before the former owner leaves.

<figure>

![Space name, path, and ownership transfer in settings](../../../../src/assets/screenshots/spaces.settings.png)

<figcaption>The path remains fixed when you edit the display name. Use Transfer ownership for a handoff.</figcaption>
</figure>

## When members receive alerts

Members you add or remove directly or assign a different role can receive alerts according to their [notification preferences](/docs/versions/notifications/). Joining through an invitation link or leaving voluntarily doesn't trigger these alerts. Removing someone from a space generates one removal alert covering the entire space.

When you transfer only the space, the new **Owner** is the sole recipient of the handoff alert. There's no separate role change alert.

## Transfer, leave, or delete

- **Transfer ownership.** Only the Owner can select another existing member in settings and confirm. The previous Owner becomes Admin. Repository ownership stays unchanged.
- **Leave or remove a member.** The Owner must transfer ownership first. When others leave, their repositories in the space pass to its current Owner. They lose repository roles and their invitations expire. Restore access separately if they rejoin.
- **Delete a space.** Only the Owner can delete an empty space with no other members. Clear filters and check all members and repositories first. Deletion invalidates invitation links.
