---
title: "Comment on a commit, file, or line"
description: "Leave feedback at the exact revision and location your teammates need."
---

## Choose where to comment

Sign in and open a project you can read. For the entire commit, open it under **Revisions** and scroll past the changed files. For an asset, open the file at a fixed revision. For a line, open the revision's text diff and use the comment control beside the line number on the appropriate side.

If line 42 moved to line 50, ask about the deletion on the old side and discuss the new wording on the new side. The threads are independent.

## Start a discussion

1. Format your comment in the editor or switch to **Markdown** source. Each post in the new comment box starts a separate thread.
2. Select, paste, or drag in images. Wait for uploads and check placement. Remove credentials from screenshots. Uploaded images can be accessible by direct link.
3. Preview the formatting. On wide screens, compare panes side by side. Return to the original location after posting.
4. While you retain read access, use your comment's menu to edit or delete it.

## Reply, mention a teammate, or add a reaction

Hover over the comment or reply you want to answer. Select **Reply** and check the name after **Replying to** before you write. All replies appear one level below the original comment. Select the name after **Reply to** to see the message someone answered.

- **Get a teammate's attention.** Type `@` and part of a username in regular text, then choose a teammate who can read the repository. Nicknames, code blocks, quotations, and email addresses don't trigger mentions. When you first post, up to 20 distinct eligible users can receive a mention notification, excluding you. Adding a mention in an edit won't notify anyone. Post a new reply instead.
- **Acknowledge a message.** Select **Add reaction** at the bottom left of the message and choose an emoji such as 👀. Select it again to remove your reaction. Each comment and reply has its own counts.
- **Finish later.** After refreshing, return to the same location in the same browser and account to recover the draft and editing mode. Canceling or posting clears only that draft. If the original changed while you were editing, compare the latest text before confirming your changes.

If you delete an original comment that has replies, a placeholder remains. You can still read and respond to the remaining replies. To follow a thread, select **Subscribe** on the original comment. See [notification settings](/docs/versions/notifications/).

## Mention a teammate in a commit message

To ask a teammate to check the guide, write `@art3mis Please check the altitude units` in the commit title or body. Push to a MaxLoreServer instance configured to send push events to LoreBox. Use the person's username. The same recipient limit applies as for comments. Pushing the same revision to multiple branches triggers only one commit mention per recipient. Recipients can adjust **Commit mentions** separately in [notification preferences](/docs/versions/notifications/).

## Expand a discussion in a diff

Open the commit in **Revisions** and expand a file under **Changed files**. A comment icon and count beside a line indicate a discussion. Select the count to read the discussion or reply directly. Select it again to collapse. Unpublished line drafts persist when reopening the discussion on the same page.

At `main@120`, discuss the altitude on line 4 of the guide there. Leave delivery feedback about the whole task at the bottom of the commit. Line discussions appear only at their lines.

:::caution[Check images before uploading]
Anyone with the image URL can read it without signing in. Deleting a comment, removing the Markdown link, or revoking membership does not immediately delete the image. Crop out tokens, personal information, and unreleased assets before uploading.
:::

An image URL can work even before you post. For restricted material, store the file in a protected repository and share its repository page.

<figure>

![Jessie's discussion under line 4 of FieldGuide.md](../../../../src/assets/screenshots/versions.discussion.png)

<figcaption>To answer Jessie, select Reply at the top right. Use the “Write a comment” box below the thread to start a separate discussion on the same line.</figcaption>
</figure>

## Return from activity

Follow a comment link in **Activity**. If missing, check the repository, revision, path, and diff side. Line comments stay attached to the original revision as the branch moves forward.

## Why activity differs between teammates

Your dashboard combines activity you can currently see. Space **Overview** and repository **Activity** narrow the scope. For a missing push, check **Revisions**, then **Activity** in the repository. Rejected pushes produce no success entry.

Access changes with membership. An archived branch's name remains in activity but no longer opens an active branch. Follow the revision link for history.

<figure>

![Pushes and revision comments in Activity](../../../../src/assets/screenshots/versions.activity.png)

<figcaption>Open the revision from the activity feed to return to the version under discussion.</figcaption>
</figure>
