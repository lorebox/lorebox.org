---
title: "Connect MaxLoreServer and verify push events"
description: "Use a test push to trace built-in rules, external checks, and success notifications."
---

You need MaxLoreServer to enforce branch rules before a push or send branch events to an external service. If you only need notifications when someone posts, replies to, edits, or deletes a comment, you can [configure a comment webhook](/docs/hooks/configure/) on a standard Lore Server and skip the setup below.

## Start with an existing instance

To send events directly to your service, use a [standalone HTTP hook](/docs/maxloreserver/http-hooks/) without registering. To connect to LoreBox, a site administrator and the instance operator should complete these steps together.

1. [Register the server](/docs/servers/register/) with its addresses and enable **This server runs MaxLoreServer**.
2. Get the TOML from **View configuration** and back up `local.toml` in the application directory. Merge the user directory, authentication, and `[hooks.maxloreserver]` settings section by section. When switching to `discovery`, remove the old static `routes` and keep your listener and storage settings. [Decide whether to accept remote scripts](/docs/maxloreserver/command-hooks/) before starting the instance.
3. Start or restart the service. Verify **Connection** and **Hook handshake** in the Admin Panel. If the handshake is incomplete, [check the configuration](/docs/servers/status/).

**The two addresses serve opposite directions.** LoreBox uses **Internal Lore URL** to reach the instance. The instance uses `endpoint` to call LoreBox over gRPC. Across hosts, use HTTPS and verify certificate and HTTP/2 proxy support. Use plaintext only on an allowed loopback address on the same host. In `logs/app.log`, look for `discover` and `ready` in the same entry, then check that `selected` includes the operations and stages you need.

## Why server type matters

Selecting **This server runs MaxLoreServer** tells LoreBox to maintain dedicated Hook credentials for this registration. The operator still needs to install and start the software, apply configuration, and verify the handshake.

<figure>

![MaxLoreServer option and timeout information in server registration](../../../../src/assets/screenshots/servers.max.png)

<figcaption>Verify the actual server type before enabling this option and checking the timeout.</figcaption>
</figure>

### Three separate waiting periods

|Connection|When it matters|What to check|
|---|---|---|
|MaxLoreServer Hook to LoreBox|A push requires a decision.|LoreBox generates a five-second timeout and a failure policy of `deny`. A standalone instance uses a different timeout if you omit the setting.|
|LoreBox to an external Pre webhook|Built-in rules passed and a subscription matches.|Check **Timeout (ms)** and **Failure policy**. The remaining upstream deadline can shorten the wait.|
|Post webhook retries|The operation finished but a receiver is temporarily unavailable.|Check each attempt in delivery history. Resending a notification leaves the repository unchanged.|

For timeouts across teams, check the connection and handshake first. For a rejection on one branch, review its matching rules and Pre subscriptions.

## Trace a test push

Before pushing a texture to a test branch, confirm with the project administrator that the test cannot trigger a production release.

1. **Before writing**, LoreBox runs [push rules](/docs/rules/configure/) for the space and then the repository. A prohibited texture path blocks the push.
2. **External checks** run after built-in checks pass. Matching Pre webhooks can allow or deny the operation. Check the source in the push result.
3. **After writing**, a successful operation can trigger a Post webhook. Verify the revision in **Revisions**, then check [delivery history](/docs/hooks/deliveries/) where the subscription was created.

If the revision exists but a build never started, inspect the Post scope and response before pushing anything again.
