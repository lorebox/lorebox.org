---
title: "Find and release file locks"
description: "Check who is editing an asset on a branch and release locks after a handoff."
---

Locks coordinate editing. Others can still write to the file. If two people edited the same map, agree on which changes to keep before releasing the lock.

## Lock a file before editing

Open the file on an active branch. Choose **Lock** if available and verify that you hold the lock. The website and Lore client share locks. Check the branch when switching devices.

You may see **Watch** or **Unwatch** between the lock button and **Copy link**. Use these buttons to [start or stop watching the file](/docs/versions/notifications/). They don't change the lock status.

|Control|Next step|
|---|---|
|**Lock**|Verify the file, lock it, then start editing.|
|**Unlock**|You hold this lock. Deliver your changes before releasing it.|
|**Locked**|Hover or focus to see **Locked by** and contact the holder.|

Return to an active branch if you opened a historical snapshot. Even managers who can force an unlock should check for uncommitted edits first.

## Find the lock holder

1. Open **Locks**. Switch from the default branch to your working branch.
2. Choose a username in **All members** or search by filename or relative path. Adjust the order with **Newest first**.
3. Check the parent directory under **Name**, **Locked by**, and **Locked at**. Compare full paths when names match.

<figure>

![Lock holder for MyMap.umap on main](../../../../src/assets/screenshots/assets.locks.png)

<figcaption>Check the parent folder and holder before releasing a map for the next editor.</figcaption>
</figure>

## Release one or more locks

Choose **Unlock** on your own row. For a batch, select files across pages on one branch. Check the branch and total in the confirmation dialog. Switching branches clears the selection. If you have permission and include another person's lock, the button reads **Force unlock**. Confirm that they have stopped editing.

Check each result. If a lock, permission, or branch changed, refresh and select only the remaining targets. If the branch disappeared, avoid unlocking a namesake on the default branch.

## Why the selected count can drop

Selections persist across pages on the same branch. When you revisit a page, a change in holder, lock time, or eligibility can deselect a file. New locks stay unselected.

The batch dialog shows only the branch and count. If three selections become two, cancel, clear the path filter, and verify each holder before trying again.
