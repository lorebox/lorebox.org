---
title: "Read revision history, explore the graph, and compare versions"
description: "Trace a change and share a comparison that stays fixed as branches advance."
---

## Find a change

Open **Revisions** and choose a branch. Locate a commit by message, author, time, and number. Open it to inspect affected files. History can include commits before the fork. Use **Graph** to trace parents across branches, then return to the revision for details.

<figure>

![Adjacent commits by Kira Underwood and Aech in Revisions](../../../../src/assets/screenshots/versions.history.png)

<figcaption>Record the branch and numbers. Use revision 119 as the baseline for changes in 120.</figcaption>
</figure>

## Read graph lines and gaps

Find the branch label in **Graph** and follow the lines backward. Shared history appears once. A merge connects to two parents. Unmerged work has separate tips.

An ellipsis before a node indicates unloaded history. Choose **Load more history**. An apparently isolated node may have earlier commits outside the loaded range.

<figure>

![Branch labels, revision nodes, and connecting lines in Graph](../../../../src/assets/screenshots/versions.graph.png)

<figcaption>Follow the lines to a common ancestor. Load more history to see earlier commits.</figcaption>
</figure>

## Compare snapshots

1. In **Compare**, set **From** to the earlier version and **To** to the version under review.
2. Search for a branch or pin each revision using `branch@number`. Each number must exist on its branch.
3. Select **Compare**. Open changed files, expand text context, and compare supported images side by side.
4. After a successful comparison, copy the browser URL. It pins both revisions so teammates with read access can reproduce the result.

<figure>

![Files changed between main@119 and main@120](../../../../src/assets/screenshots/versions.compare-view.png)

<figcaption>Check the direction, then look for both the field guide and radio configuration.</figcaption>
</figure>

## Check a level guide against its configuration

In `studio/Horizon`, set **From** to `main@119` and **To** to `main@120`. Verify both endpoints and inspect **Changed files**.

1. Expand `Docs/FieldGuide.md`. Find the altitude at which pilots should return. The target is 143 meters.
2. Expand `Content/Expedition/EmberDunes/Radio.json`. Check both the altitude and its units in the radio prompt.
3. Use the arrows beside line numbers to reveal up to 20 more lines at a time. Choose **View file** for the entire file.
4. To ask a question, open revision 120 and [comment on the line](/docs/versions/comments/). Include the comparison link so others see the same snapshots.

<figure>

![Line changes in Docs/FieldGuide.md](../../../../src/assets/screenshots/versions.diff.png)

<figcaption>Compare the removed and added lines, then verify the value and units in Radio.json.</figcaption>
</figure>

### Interpret change labels

Files on the right alone are additions. Files on the left alone are deletions. Content or attribute changes at the same path can appear as modifications. A rename may appear as a deletion and an addition if the match is uncertain.

Expand a copied file to compare the source file in the original snapshot with the new file in the target snapshot. If you see **Source path unavailable**, LoreBox couldn't find the original path. You can still choose **View file** to open the new file in the target revision or expand other changes.

Across branches, the list shows existing differences between snapshots. It cannot predict a merge. Open an individual revision to isolate its changes.

## If results look reversed

Check the order. Reversing a comparison can turn an addition into a deletion. Select the branch again to include recent commits. For [line comments](/docs/versions/comments/), open the revision diff. The standalone comparison is read-only.
