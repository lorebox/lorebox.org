---
title: "Roles and permissions"
description: "Check what a member can read, change, or manage in a space or repository."
---

## Choose the scope

- **Space roles** govern collaboration in a space. Ordinary members can see its overview and members. Each repository has its own effective read permissions.
- **Repository roles** apply to one repository. A user can have one direct role there and a different one elsewhere.

For example, an artist reviewing assets in `Horizon` may only need a read-only role there. Check space membership first for a space repository.

## Choose a repository role

These are the initial defaults. Administrators can change policies, so check the current permissions before granting access.

|Task|Role to check|
|---|---|
|Browse files and clone|**Reader**|
|Push to ordinary branches|**Writer**|
|Manage ordinary members and settings|**Admin**|

The repository **Owner** can appoint and remove **Admins**. An **Admin** cannot appoint or remove another **Admin** or change the **Owner** from the members page. With role management access, see **Settings → Custom roles**.

<figure>

![System role marked as read-only in repository settings](../../../../src/assets/screenshots/repositories.access.png)

<figcaption>When you see Not editable, check whether this is a system role. Create a custom role for a different set of permissions.</figcaption>
</figure>

## Match permissions to tasks

|Problem|Check first|Also check|
|---|---|---|
|Need to [rename a repository](/docs/repositories/list/)|A direct **Owner** or **Admin** role in the repository, or **Owner** or **Admin** in its space|Site administrators can resolve failed renames. Site administrator access alone doesn't let you initiate a rename.|
|Can read but cannot push|Write permission|Branch protection, push rules, and external checks|
|Can create but cannot archive a branch|Repository management access|Default and protected branch restrictions|
|Can lock for others but cannot unlock for them|Management access for forced unlocking|The two operations have separate checks|
|Needs to manage repository webhooks|**Manage webhooks** on the repository role|Space subscriptions require separate space permissions|
|Can see the space but a project is missing|Effective repository read access|Account, owner, and membership|

Check permission labels under **Settings → Custom roles**. For **Not editable**, find the scope where the role was defined. Check who else would be affected before changing a site-wide role.

## Why a Reader can still manage a repository

Space **Owners** and **Admins** inherit management access to repositories in the space. A direct **Reader** role cannot cancel that access. Check both roles.

Leaving a space removes its repository roles. Grant them again if the person rejoins.

## Next steps

Return to [Add repository members](/docs/repositories/members/) and choose a role you can grant that covers the task.

To define new permissions, review [custom roles](/docs/roles/custom/) and decide whether they belong at site, space, or repository level.
