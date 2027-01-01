---
title: "Add space members and manage invitation links"
description: "Add specific accounts or share a revocable invitation with an expiration date."
---

## Add users by account

With member management access, open **Members → Add user**. Search by username or nickname. Verify each avatar and username before selecting it. Choose a space role and submit. Check the role, join time, and result for each person in the list.

Admins and Owners can change ordinary members' roles. Only the Owner can appoint, demote, or remove Admins. Use [ownership transfer](/docs/spaces/manage/) to replace the Owner.

<figure>

![Space members and Add user](../../../../src/assets/screenshots/spaces.members.png)

<figcaption>Add existing site accounts directly and verify their roles in the list.</figcaption>
</figure>

## Invite by link

1. In **Members**, choose **Invite by link**.
2. Choose one day, seven days, one month, or a specific date. Select **Generate link**. Check the expiration time and send the link privately.
3. The recipient checks the inviter, space, and deadline, signs in with the intended account, and accepts. Opening the link alone leaves membership unchanged.
4. Verify membership, then [add repository access](/docs/repositories/members/) if needed.

Each inviter has one current link per space. **Revoke link** stops future use and keeps existing members. If the link expires, is revoked, or the inviter loses permission, an eligible member must generate a new link. Restoring permission leaves the old link invalid.

<figure>

![Invitation expiration options and the Generate link button](../../../../src/assets/screenshots/spaces.invite.png)

<figcaption>This example uses 7 days. Check the expiration before generating the link. Recipients join with the Member role.</figcaption>
</figure>

## Choose an expiration

|**Expires in**|Deadline|
|---|---|
|**1 day**|24 hours from creation|
|**7 days**|168 hours from creation|
|**1 month**|One UTC calendar month later, using the last day if the date is missing|
|**Choose a date**|End of that day in the creating browser's time zone|

For a Friday deadline, select the date. The invitation shows the precise deadline in the viewer's local time. Use it when coordinating across time zones.

## Troubleshoot invitation links

- **Still outside the space.** Check the account and accept explicitly. Managers can change the default Member role after joining.
- **Replacement link.** Regeneration invalidates the old link. Request the newest one.
- **Role changes.** If the inviter lost permission, ask an eligible member to generate a link.
- **Already a member.** For missing project access, ask a manager to check the repository's **Members** page.
