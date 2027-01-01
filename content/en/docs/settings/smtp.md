---
title: "Set up SMTP and send a test message"
description: "Configure a relay and check delivery all the way to the inbox."
---

Open **Admin Panel → Settings → SMTP settings**. Obtain outgoing server details and an authorized sender from your provider.

## Enter delivery settings

|Field|Value|
|---|---|
|**Host**, **Port**|Provider hostname and port. STARTTLS often uses 587 and TLS often uses 465.|
|**Connection security**|Match the provider. Plaintext requires an unauthenticated connection with no credentials.|
|**Username**, **SMTP password**|Relay login and password or app password. Leave a saved password blank to keep it.|
|**From address**, **From name**|Allowed sender address and optional name. The address may differ from the login.|

<figure>

![Example SMTP host with port 587 and STARTTLS](../../../../src/assets/screenshots/admin.smtp.png)

<figcaption>Use your provider's host, port, and matching security mode.</figcaption>
</figure>

## Confirm receipt

Choose **Save SMTP settings**. Open the test dialog, enter a mailbox you can access in **Test recipient**, and send. Tests use saved settings. After relay acceptance, check the inbox and spam folder. Check login and app password for authentication errors or host, port, and security mode for connection errors.

## Troubleshoot missing collaboration email after a successful test

Ask the recipient to check their verified address. Under **Settings → Notifications**, they need to turn on **Email** and select the relevant notification types. These switches don't affect verification codes. Verifying an address doesn't turn on collaboration email.

LoreBox skips the email if the recipient reads the corresponding inbox item or marks it done before the email goes out. Follow the [email test steps](/docs/versions/notifications/) with a new message.

## Replace credentials or remove SMTP

Enter and save a replacement password or choose **Clear saved password** to remove just the password. Disable [mandatory email verification](/docs/settings/registration/) first or **Clear SMTP configuration** will be blocked.

## Why a blank password can still fail

A blank **SMTP password** retains a saved value. For **Plaintext without authentication**, clear the username, select **Clear saved password**, and confirm your relay permits anonymous access. Avoid entering a new password while clearing the old one.

|Test result|First check|
|---|---|
|Unconfigured|Save the host, port, and sender first. A recipient alone is insufficient.|
|Connection or TLS failure|Verify hostname and match port to security mode.|
|Authentication refused|Check whether the provider requires a full email login or app password.|
|Sender rejected|Verify the relay allows the **From address**.|
|Accepted but missing|Check spam, quarantine, and relay logs. Verify delivery before resending after a disconnect.|

Removing SMTP stops tests and verification emails. Verified addresses remain on file.
