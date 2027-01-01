---
title: Configure a standalone HTTP hook
description: Send push notifications directly to your HTTP service, check writes before they happen, and display messages after a push.
---

MaxLoreServer can call an HTTP service that accepts JSON. This guide uses `static` mode without a LoreBox account. If LoreBox already manages the instance, use a [LoreBox webhook](/docs/hooks/configure/) for additional notifications and keep the existing `discovery` configuration.

## Receive a successful push notification

Prepare a test repository and an HTTP POST endpoint. Have the receiver save each event before returning HTTP 2xx. A temporary receiver outage during `post` delivery leaves the write intact.

1. Back up `local.toml`. Replace the URL below with your endpoint. Edit existing sections in place. Use static routes and platform discovery separately.

   ```toml
   [hooks.maxloreserver]
   enabled = true
   mode = "static"

   [[hooks.maxloreserver.routes]]
   hook_point = "BranchPush"
   phase = "post"
   url = "https://receiver.example/hooks/push"
   ```

2. For authentication, set `token` before the first route. All targets share this token and must use HTTPS. Initial requests and retries carry the Bearer token. If authentication is unnecessary, omit the field entirely. An empty string is invalid.
3. [Restart the instance](/docs/maxloreserver/operations/). In a test working copy that points to it, commit a change and run `lore push`.
4. Check the saved event and look for `confirmed` in `logs/app.log` with the same `event_id` and target. One push can include multiple writes. Deduplicate by event source and `event_id`.

## Decide whether to block writes

Each route covers one operation and one phase. Keep the notification route and add another with the same structure. Set `phase` to `pre` and point it at your check service. Test both allow and deny decisions in a test repository.

| Phase | HTTP 2xx response body | Result |
| --- | --- | --- |
| `pre` | `{"decision":"allow"}` or `{"decision":"deny","message":"Protected branch"}` | An explicit denial from any matching check blocks the write. |
| `post` | May be empty | The write has completed. Delivery failure cannot undo it. |
| `response` | `{"message":"Checks are pending"}` | The user sees the message after a successful push. A timeout leaves the push result unchanged. |

`BranchPush` supports all three phases. `BranchCreate`, `BranchDelete` (archive a branch), `RepositoryCreate`, and `Obliterate` support only `pre` and `post`.

The default `timeout_ms` is 1000 milliseconds. The `pre` and `response` phases have separate timers. Targets in the same phase share a deadline. The default `pre_failure_policy` is `deny`. Setting it to `allow` skips certain temporary failures such as network timeouts. Explicit denials, authentication failures, and invalid decisions still block writes.

## Troubleshoot missing notifications

`queued` means the event is waiting for delivery. `retry` means retries are in progress. Automatic retries stop at `full`, `oversize`, or `permanent`. Check queue capacity, event size, or the reason the receiver rejected the event, respectively. Restarting clears the in-memory queue. Check the receiver’s records before resending manually to avoid triggering duplicate builds.
