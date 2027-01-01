---
title: "Find and create branches"
description: "Start work at a specific revision and verify the new branch's starting point."
---

## Find a starting point

Open **Branches** in the repository sidebar. Search by name, adjust sorting, and check the message and author under **Latest revision**. **Number** shows the revision number and **ID** shows a short identifier. Check branch names when comparing revisions.

<figure>

![Branches with latest revisions, numbers, and short IDs](../../../../src/assets/screenshots/versions.branches.png)

<figcaption>Match the branch name and revision before starting new work.</figcaption>
</figure>

Hover over an active branch or focus its row with the keyboard. Select **Watch** at the end of the row, check the branch name, and confirm. On a touchscreen, tap the icon directly. Anyone with read access can [watch a branch](/docs/versions/notifications/), even without permission to protect or archive it.

## Create a branch

1. Check that the repository is ready and you have write access. Choose **Create branch**.
2. Choose an active branch in this repository. Without a number, the server uses its tip when processing your request. To pin an older version, find its number in **Revisions**.
3. Enter a name, check the project's [naming rules](/docs/rules/checks/), and confirm.
4. Search for the new name in **Branches**. Switch to it in **Files** and verify the initial files.

If the name is taken or the request was interrupted, check the list before retrying. For a rejection, check the message for a permission issue, naming rule, or external webhook decision.

## Start from the reviewed revision

Suppose the team approved `main@119` and the branch has advanced to `main@120`. You want to experiment with lighting on the approved version.

1. In **Branches → Create branch**, enter `lighting-study` under **Branch name**. Check the team's naming policy.
2. Type `main@` in **Source revision** and choose 119. Using `main` alone could include unreviewed work.
3. Verify `main@119` and select **Create branch**. Check the fork point and initial files on the new branch.

The default branch stays the same. If the revision is missing, verify the repository and branch history. Load older entries in the picker if needed.

<figure>

![Creating lighting-study from revision 119 of main](../../../../src/assets/screenshots/versions.create.png)

<figcaption>Check the source number to start from the reviewed version.</figcaption>
</figure>

## Protect or archive a branch

Look for the protection indicator in **Branches**. With permission, use the shield at the end of the row to toggle protection. Managing protection and pushing to protected branches require separate permissions. Check both after changes.

Only repository managers can archive branches on the website. Confirm the team has finished, choose **Archive branch**, verify the name, and confirm. Archiving removes the branch from the active list and preserves history. The name becomes available again. Keep a fixed revision link for long-term reference.

Default and protected branches cannot be archived directly. If you see **Cannot archive branch**, check its status and consult the team before changing protections.
