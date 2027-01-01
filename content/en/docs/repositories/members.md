---
title: "Add repository members"
description: "Give existing users an appropriate role in a repository."
---

## Before you start

Open the repository. Check that you can manage members and grant the intended role. For a space repository, the user must join the space first.

Consider **Reader** for browsing. If a teammate needs to push changes, check [roles and permissions](/docs/repositories/roles/) first.

## Add members

1. In **Members**, select **Add member**.
2. In **Add members**, enter a name in **Search by username or nickname**. Verify the account and select it.
3. Choose a **Repository role**. Everyone selected receives the same role. Add users in separate batches for different roles.
4. Check the accounts and role, then select **Add members**.

<figure>

![Choosing Reader under Repository role for Judy Hopps](../../../../src/assets/screenshots/repositories.add-member.png)

<figcaption>Check Judy Hopps and the selected role before adding her to the repository.</figcaption>
</figure>

## Verify access

The list refreshes after submission. Find the user in **Members** and check **Role** and **Joined at**. To change an existing role, select another in the **Role** column and confirm.

<figure>

![Member avatars, role filter, and sorting options](../../../../src/assets/screenshots/repositories.members-table.png)

<figcaption>If a new member is missing, select All roles and check the sort order.</figcaption>
</figure>

## Invite several teammates

Judy Hopps needs to inspect levels. Two developers need to push to ordinary branches. Add Judy separately as **Reader**. Reopen the dialog, select both developers, verify both account tags, and choose **Writer**.

Use **All roles** to filter by Reader and Writer in turn. Check usernames and avatars, especially when nicknames match.

Check inherited access for space managers. Changing their direct repository role to Reader leaves their space management privileges intact.

## Resolve problems

- **Add member is missing.** Ask the owner to check whether you can manage members and grant any available roles.
- **Must join the space first.** Ask a space manager to add the user, then search again.
- **Already a member.** Check the existing role in the list.
- **Role changed.** Review permissions, choose an available role, and submit again.

## When members receive alerts

When you add or remove members directly or change their roles, the people affected can receive alerts according to their [notification preferences](/docs/versions/notifications/). Role changes show the previous and new roles. Assigning the same role again or editing a role definition won't send an alert. Verify the change in the member list and check actual access.

## Review and remove members

Filter by role and verify the username. To revoke direct access, choose **Remove member** on that row and confirm. Clear filters to check that the entry is gone. If the person still has management access, check [inherited permissions](/docs/repositories/roles/).

To end your own direct membership, choose **Leave repository** on your row and confirm. You return to the repository list and remain in the space.

If someone needs to join the space first, [send a space invitation](/docs/spaces/invitations/).
