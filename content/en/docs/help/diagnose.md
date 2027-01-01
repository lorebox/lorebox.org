---
title: "Troubleshoot common problems"
description: "Find the next check for sign-in, repository creation, pushes, and file access."
---

## Sign-in and permissions

|Symptom|Check first|
|---|---|
|Signed in but the terminal is waiting|Verify the site, username, and browser approval. [Start authorization again](/docs/start/device/) if the code expired.|
|Missing verification code|Check the address, spam folder, and newest email. Ask an administrator to [send a test message](/docs/settings/smtp/) to distinguish relay rejection from a delay.|
|Space member cannot open a repository|Verify the path and [effective repository permissions](/docs/repositories/roles/). Panel access also has separate site permissions.|

## Troubleshoot missing collaboration notifications

1. **Your inbox is empty.** Open **Inbox** and select **New notifications** if it appears. Clear the type, space, and repository filters. Set both the folder and read status to **All**. Your own actions don't notify you. To test delivery, ask a teammate to mention you in a new comment.
2. **You see new discussions but no replies.** Watching a repository, branch, or path alerts you to new discussions. Check your subscription on the original comment. In [notification preferences](/docs/versions/notifications/), check both the **Inbox** switch and the relevant notification type.
3. **You get an inbox notification but no email.** When both channels are on for the same message, LoreBox waits three minutes and skips the email if you read or finish the item before it sends. Test with a new message and leave it unread. Check your verified address, the **Email** switch, the notification type, and your spam folder. If the email still doesn't arrive, ask an administrator to [send a test email](/docs/settings/smtp/).

## Find a repository after a rename

Search **Repositories** for the current name and verify the owner. The old address may no longer work or may belong to another repository. Clone addresses are temporarily hidden while a rename is pending or unresolved. If you see **Renaming**, refresh after a short wait. For **Rename failed**, send the old and new paths to a [site administrator](/docs/admin/resources/). If the dialog says the server doesn't support renaming, ask the operator to check the [server version](/docs/servers/choose/).

## Repositories and automation

- **Creation stalls.** Record the full path and ask an administrator to check [server status](/docs/servers/status/) and the [original retry action](/docs/admin/resources/).
- **Push rejected.** Read the first reason in the client. For built-in checks, review [branch and file conditions](/docs/rules/checks/). For a Pre webhook, find the external decision at that time.
- **Push succeeds but the external service receives no webhook.** Verify Post status, event, and repository scope, then check [delivery history](/docs/hooks/deliveries/). Look in the space for space subscriptions.
- **Missing avatars or failed uploads.** Check migration of existing files after a storage change. For new upload failures, verify [local storage](/docs/settings/uploads/) or [S3 permissions](/docs/settings/s3/).

## Check site availability

Open `/health` on the LoreBox domain. `System status: ok` confirms this backend query succeeded. Check the database, mail, and repository services separately. `System status: unavailable` means the check could not confirm availability. Refresh manually to retry.

Give the operator the time, page, repository, branch, steps, and sanitized error. Omit passwords, verification codes, connection settings, and secrets.

<figure>

![System status on the health page](../../../../src/assets/screenshots/help.health.png)

<figcaption>If the status is ok but one repository fails, check permissions and its server.</figcaption>
</figure>

## Isolate a missing build

If a teammate pushed assets and no build started, trace the request before repeating it.

1. **Check the write.** Verify the number and message under **Revisions** on the same branch and repository. For multiple commits, identify the last accepted one.
2. **Check the subscription.** Verify Push versus branch creation, branch patterns, repository scope, and enabled state.
3. **Check delivery.** Open **Delivery history** where the subscription was created. Clear filters and locate the time. Distinguish missing records, unsent requests, and failed attempts.
4. **Check receipt.** For a 2xx response, find the delivery ID in the build service. If no job exists, check the test flag and receiver filters.

## Example report for an administrator

```text
Project  studio/Horizon
Branch and revision  main@120
Time  14:20 UTC+8
Expected  One build after the push
Observed  Revision 120 is visible but there is no new job
Checked  Repository Post subscription enabled, Push returned 2xx
Request  Look up the job using the delivery ID
```

Replace the details with your own observations. Redact headers, email addresses, and internal URLs in screenshots.
