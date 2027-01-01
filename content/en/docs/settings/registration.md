---
title: "Configure registration, email verification, and provider sign-in"
description: "Verify delivery and callbacks before opening sign-in to users."
---

Open **Admin Panel → Settings → Registration and sign-in**. Registration policy and provider settings save separately.

## Require verified email

1. [Configure and test SMTP](/docs/settings/smtp/) and verify the administrator's own address under **Settings → Email**.
2. Enable **Require verified email**. Choose **Save registration settings** and refresh to verify.
3. New users must verify at registration. Existing unverified users must verify at next sign-in. Notify the team in advance.

Disabling this option allows registration and sign-in without email. If enabling fails, check your verified administrator email and mail service.

<figure>

![Email verification and GitHub and Epic Games switches](../../../../src/assets/screenshots/admin.registration.png)

<figcaption>Test mail delivery before requiring verification. Configure providers independently.</figcaption>
</figure>

## Enable GitHub or Epic Games

1. Expand and enable the provider. Use **Copy** beside **Callback URL** and register the exact URL in the provider's application settings.
2. Enter its **Client ID** and **Client secret**. Both providers share **Save changes**. Review both switches and pending values first.
3. Keep your administrator session open. Verify the sign-in option and callback in a separate browser window. Existing users should read [account linking instructions](/docs/account/security/).

Match the scheme, domain, and path exactly. If settings changed, reload before editing to preserve another administrator's work.

## Test sign-in

|Scenario|Expected result|If it differs|
|---|---|---|
|Link from **Connected accounts**|The connection appears after password confirmation and authorization.|Verify the provider identity and check if another account uses it.|
|Sign in with a linked provider|Your username and nickname remain unchanged.|If asked to create an account, stop and verify the active identity.|
|Disable a provider|Sign-in and linking options disappear. Local passwords still work.|Existing sessions may persist. Test in a signed-out window.|

## Troubleshoot callbacks

Reopen settings, check the switch, and copy **Callback URL** again. Verify the external scheme, domain, and port behind any reverse proxy. Both credentials must come from the same app. Start a fresh sign-in after rotating the secret.

During a provider outage, keep existing connections and sign in locally to check provider status. Avoid duplicate registration.
