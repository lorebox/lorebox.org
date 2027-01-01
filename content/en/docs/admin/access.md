---
title: "Open the Admin Panel and manage users"
description: "Check administrative access, edit profiles, reset passwords, and hand over site management."
---

## Who can open the Admin Panel

Registration grants no administrative access, even to the first account. For initial setup, ask the instance operator to verify the administrator flag and site role. The entry flag alone grants no operational permissions. Ask another administrator to check both if you can see **Admin Panel** but cannot open a section.

From the account menu, open **Admin Panel → Overview**. Separate directories cover users, spaces, and repositories. Site administration has a wider scope than a project **Admin** role. Choose **Back to dashboard** to return.

<figure>

![Searching for hagrid in the user directory](../../../../src/assets/screenshots/admin.users.png)

<figcaption>Verify the username before editing accounts with similar display names.</figcaption>
</figure>

## Edit an account

1. Find the username in **Users**. Nicknames can repeat. Verify identity before resetting a password.
2. Open the editing drawer and save profile changes. A username can change only when the personal namespace has no repository records. You can update the nickname separately.
3. Use the separate password form. Enter the new password twice. Saving invalidates all previous sessions and requires a fresh sign-in.
4. Each section saves independently. Close and reopen the account to verify the changes.

## Save just the intended change

For example, to restore sign-in, submit only the password section. Each section has its own button.

|Section|Before saving|After saving|
|---|---|---|
|**Basic information**|**Username** is unique. **Nickname** can repeat.|After **Save**, check the list and drawer. The internal identity stays the same.|
|**Reset password**|Enter matching passwords of 6–30 characters without whitespace.|No old password is required. Old web sessions expire. Ask the user to sign in again.|
|**Administrator access**|Check the account and **Administrator** switch.|After **Save access**, subsequent requests use the updated permissions.|

**Linked accounts** shows connected identities. If provider sign-in fails, check [registration and sign-in settings](/docs/settings/registration/). Resetting a local password cannot repair a callback URL.

<figure>

![Basic information, password reset, and administrator access for Hagrid](../../../../src/assets/screenshots/admin.edit-user.png)

<figcaption>Leave the password fields alone when editing profile information.</figcaption>
</figure>

## Grant or revoke administrator access

Save administrator access separately at the bottom of the drawer. Granting it here enables the panel and assigns the site super administrator role. Revocation removes panel access and the site role. Changes apply on the next request.

Have your successor open the panel and verify the required sections before revoking your own access. Revoking your own access returns you to the dashboard.
