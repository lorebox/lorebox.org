---
title: "Watch project changes and manage your inbox"
description: "Follow branches, files, and discussions and choose which updates reach your inbox or email."
---

Suppose you maintain the field guide in `studio/Horizon`. Watch the file to find out when someone changes it. Subscribe to the discussion on line 4 to follow the conversation about altitude. You can do both.

## Watch a repository, branch, or path

Sign in and open a repository you can read. Select **Watch** in one of the locations below, check the target in the dialog, and confirm. The button changes to **Unwatch**. You can stop watching there at any time. You don't need permission to manage branches or lock files.

| Scope | Where to select Watch | Updates in addition to new discussions |
| --- | --- | --- |
| Entire repository | To the right of the path at the top of the repository home page | Pushes, branch creation, and branch archival |
| One branch | The active branch's row in **Branches** | Pushes to that branch and its archival |
| Directory or file | Select a branch in **Files** and open the directory or file | Pushes that affect the file, the directory, or anything inside it |

Push and branch notifications require MaxLoreServer. You can still watch for new discussions on a standard Lore Server. To watch a path while viewing a fixed revision, switch back to an active branch first. If a file is renamed, watch its new path.

## Follow a discussion

Find the original [comment](/docs/versions/comments/), select **Subscribe**, and confirm. A single line can have several independent threads. Watching a file alerts you to new discussions. Subscribe to each thread you want to follow for replies.

By default, starting or replying to a discussion subscribes you to it. Once you confirm **Unsubscribe**, replying again won't resubscribe you. You can still receive notifications for direct replies and mentions.

## Work through your inbox

1. Return to your dashboard and open **Inbox** in the sidebar. By default, you see unread items you haven't marked done. Filter by **Type**, **Space**, or **Repository**.
2. Open a discussion notification to see the first unread reply in a new tab. Replies in the same thread can share a row. To find a message you just read, change **Unread** to **All**.
3. When you're finished, hover over the end of the row and select **Mark done**. This marks the item as read and moves it to **Done**. To bring it back, select **Undo done** in **Done**. A new reply in the same thread also brings it back to your inbox.

<figure>

![New discussions and pushes for Horizon in the inbox](../../../../src/assets/screenshots/versions.inbox.png)

<figcaption>These notifications come from watching the main branch. To find a message you just read, keep Inbox selected and change Unread to All.</figcaption>
</figure>

While the list is open, LoreBox checks for updates once a minute. Select **New notifications** to load them. LoreBox may group pushes by the same person to the same branch in one repository into a single row. The three-minute window starts with the first matching push.

Open items stay available for 180 days after the last activity. Completed items stay available for 90 days after completion. Record review decisions in the project if you need to keep them longer.

To act on a few items, select their checkboxes first. **Mark all as read** applies to your entire inbox, even when you've filtered it to one repository.

## Get email only for important updates

Open **Settings → Notifications** from the account menu at the bottom of the sidebar. Inbox notifications are on by default and email is off. To get email only when a teammate mentions you, follow these steps.

1. Turn on **Email** under **Delivery channels**. If it's unavailable, [verify your email address](/docs/account/security/) and ask an administrator to check the site's SMTP settings.
2. Under **Notification preferences**, select only **Comment mentions** and **Commit mentions** in the **Email** column. Leave your **Inbox** choices unchanged.
3. Scroll down and select **Save**. Ask a teammate to mention you in a new comment. When the unread item appears in **Inbox**, leave it unread and don't mark it done. Wait three minutes before checking your email. Your own actions won't trigger notifications for you.

When both channels are enabled for a message, LoreBox waits three minutes from the time the inbox item becomes visible. If you read it or mark it done before the email goes out, LoreBox skips that email. With email alone, there's no wait for you to read the item. Push emails still wait for the grouping period to end. If nothing arrives, [troubleshoot notifications](/docs/help/diagnose/).

<figure>

![Delivery channels, automatic subscriptions, and notification preferences in Notifications](../../../../src/assets/screenshots/versions.preferences.png)

<figcaption>The Email column is disabled because this site can't send email and the account has no verified address. Automatically subscribe to discussions only affects discussions you participate in from now on.</figcaption>
</figure>

## Why am I still getting notifications after I stop watching?

Select the question mark at the end of a row to see why you received the notification. If you watch both a repository and a directory in it, removing the directory watch still leaves the repository watch in place. You can remove individual subscriptions from the source card. To reduce email alone, clear **Email** for the relevant notification type in your settings.
