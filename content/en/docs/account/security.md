---
title: "Verify your email, change your password, and link accounts"
description: "Keep a reliable way to sign in and understand how account changes affect active sessions."
---

## Verify or replace your email

1. In **Settings → Email**, choose to add or change your address. Confirm your current password.
2. Enter an address you can access and request a code. Enter the latest code in the same browser. Requesting another invalidates the previous code.
3. Check the verified address. Each account can have one email address, and each address can belong to one account. The old address stays active until verification succeeds.

Resend an expired code when prompted. If the verification session expired, start again in email settings. To get replies and mentions by email after verification, turn on **Email** under **Settings → Notifications** and [choose the notification types](/docs/versions/notifications/). Turning off collaboration emails doesn't affect verification codes. See [email troubleshooting](/docs/help/diagnose/) if nothing arrives.

## Link a third-party identity

1. Sign in to your existing local account and open **Connected accounts**. Only enabled providers appear.
2. Choose **Connect**, enter your current password, and check which provider account is active in the browser. Authorize access and verify the linked identity when you return.
3. If you first authorize from the sign-in page, choose to link your existing LoreBox account and verify its credentials. Create an account only if you need one.
4. Before disconnecting, check that you can still sign in another way. Choose **Unlink**, check the identity, and confirm with your current password. If the identity belongs to another account, verify which account you signed in to.

## Change your password or sign out

Under **Password**, enter your current password, new password, and confirmation. Sign in again after saving. Existing sessions on other devices expire at their next check.

On shared devices, sign out from the account menu and check that the sign-in page appears. Closing the tab leaves the session active.

<figure>

![Password change form in account settings](../../../../src/assets/screenshots/account.password.png)

<figcaption>Verify the active account first. Check the message under each field if the form reports an error.</figcaption>
</figure>

## Effects on other devices

|Action|Effect|How to verify|
|---|---|---|
|Choose **Sign out**|Ends this browser session. Other devices stay signed in.|Reopen a protected page here.|
|Change your password|This browser requires sign-in. Other web sessions expire at their next check.|Use the new password and check the username.|
|Change nickname or avatar|Updates your profile while retaining the same account.|Compare your username and new profile in the member list.|
|Update email|Replaces the previous address after verification.|Reopen **Email**.|

Web sessions default to seven days from issue. The site can set a different duration. Refreshing a page does not extend the original session. After too many failed attempts, wait for the interval shown before trying again.
