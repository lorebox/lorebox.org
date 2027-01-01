---
title: "Authorize a CLI or desktop client"
description: "Review a device request in your browser and sign the client in with your account."
---

## Start sign-in

Start sign-in from the CLI or client that needs access. Leave the code visible and open the verification URL it provides. Only continue with a request you initiated. Keep the code out of chats and support tickets.

## Review the request

1. Verify the LoreBox domain. If prompted, sign in with an account that can access the project.
2. Under **Code from your terminal**, enter and submit the user code. If the link includes it, review the request directly.
3. Check the account and device. Choose **Approve** for your own request or **Deny** for an unfamiliar one.
4. When you see **Device authorized**, return to the original window. Wait for sign-in to finish and retry the operation.

<figure>

![Code field and Review request button on Verify your device code](../../../../src/assets/screenshots/account.device.png)

<figcaption>Use the code on your own device and review the details before approving. Keep the code private.</figcaption>
</figure>

## Follow the prompts in both windows

|What you see|What to do|
|---|---|
|A URL and eight-letter code in the terminal|Keep the command running. Open the matching URL. The page shows a 10-minute validity period.|
|**Sign in to continue**|Sign in and return to device verification. You still need to approve the device.|
|**Review request**|Check the registered server name, description, and account. Different sites can share the same username.|
|**Approve** or **Deny**|Approve only your own client. After denying a request, start a new one from the terminal to try again.|

Each sign-in command creates its own request. Keep only the window you are using and match the codes exactly. Only the originating client can redeem the approval, once.

## If you still cannot clone

- **Device code unavailable** means you need a new request. Use the most recent URL and code.
- If the account changed, check the new username. Sign out and back in if it belongs to someone else.
- Device approval grants access under that identity. If only some projects open, check the [repository role](/docs/repositories/roles/) for read access.

## If the client cannot find a teammate

In an authorized repository, the Lore client looks up exact usernames such as `parzival`. Partial names and nicknames may return nothing. The website's [member picker](/docs/repositories/members/) supports nickname search and can help you find the username.

When the client resolves older commits again, it can show an updated nickname. The commits still reference the original account. If all lookups fail, check the client session and authorized repository.
