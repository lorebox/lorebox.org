---
title: "Test webhooks, inspect delivery history, and resend"
description: "Use the receiver's response to diagnose delivery without triggering duplicate builds."
---

## Send a simulated event

Open a saved subscription, choose the test action and a subscribed event. Verify the destination first. Tests send simulated data to the actual URL even for disabled subscriptions. Confirm and check the result drawer. Tests leave the repository unchanged, never decide a real push, and never retry automatically.

## Read the request

Compare the payload to the example. Pre describes the proposed revision and Post describes the written revision. The pusher, author, and committer can differ. Where provided, the event ID links deliveries of the same event.

The path list describes changes relative to a parent, including node types but excluding file contents. Only a complete list can establish that an absent path did not change.

## Check fields against a sample

Copy JSON from the [webhook appendix](/docs/hooks/examples/). For unexpected revisions after a merge, compare commit signatures in [Pre](/docs/hooks/examples/#pre-branchpush) and [Post](/docs/hooks/examples/#post-branchpush).

Open **Request example** beside an event to inspect a simulated payload without making a request. The test action contacts the actual receiver.

|Question|Field or header|
|---|---|
|Is this a test?|`isTest` is `true` for tests. Skip production builds.|
|Which delivery?|`X-LoreBox-Delivery` stays the same across automatic retries.|
|Who pushed?|`actor` identifies the pusher. See `commit.author` and `commit.committer` for revision identities.|
|Which project and branch?|Check `repository` and `branchId`. Space repositories include `spaceId`. Branch names can be absent.|
|What was requested and written?|`requestedRevision` identifies the requested version. Check Post for the written number and any final revision supplied.|
|Can we skip a build based on paths?|Check `changesSummary.status` before reading `changes`.|

<figure>

![Simulated HTTP request headers and JSON body](../../../../src/assets/screenshots/hooks.example.png)

<figcaption>The sample has isTest set to true. The masked token is a placeholder.</figcaption>
</figure>

### Handle incomplete path lists

- `complete` indicates a full list. Check both `oldPath` and `newPath` on renames to catch moves out of a watched folder.
- `truncated` provides a prefix of at most 200 entries or 32 KiB. Changes under `Content/` may fall outside it.
- `unavailable` means no list could be obtained. Older deliveries may omit the status. Keep the build scheduled or check the full revision to avoid missing changes.

Branch creation, archiving, and space repository creation and deletion omit push commits and paths. Handle them separately.

## Investigate failures

1. Open **Webhooks → Delivery history** in the space or repository that owns the subscription. Filter by subscription, phase, and event.
2. Check request time, status, duration, and redacted body. An individual Pre decision can differ from the overall outcome.
3. A 2xx response acknowledges Post delivery. Eligible transient failures retry after 3, 10, and 30 seconds, for up to four attempts in total. Check whether the receiver already processed the request before resending.

<figure>

![Phase, Event, and Webhook filters beside Refresh in an empty delivery history](../../../../src/assets/screenshots/hooks.history.png)

<figcaption>Check for events in the last seven days, adjust filters, and refresh the list.</figcaption>
</figure>

If three consecutive live events for the same Post subscription all end in failure, the creator can receive one alert if they still have permission to manage that subscription. Automatic retries count toward a single outcome. Tests and manual resends don't count. Further failures stay silent until a successful delivery resets the counter. Check **Repeated delivery failures** in [notification settings](/docs/versions/notifications/).

## When you can resend

History lasts up to seven days. Only real Post deliveries that succeeded or reached final failure qualify. The original subscription must remain enabled with valid version and ownership. Pre, test, ongoing, and canceled deliveries are ineligible.

Resending an earlier delivery after someone edits or deletes a comment still sends the original text. Check the destination and snapshot before resending.

A manual resend preserves the event and snapshot with a new delivery ID. Check the new record. Automatic retries reuse the original delivery ID.

## Choose the next step

|Observation|What to do|
|---|---|
|No record|Return to the subscription's scope, clear filters one at a time, and check the seven-day window.|
|Not sent|A missing branch name with a branch filter causes Pre to deny and Post to skip.|
|Post timeout, disconnect, 408, 429, or 5xx|Inspect retries and receiver logs. The task may have completed despite a lost response.|
|401 or 403|Check the URL and both copies of the Secret. Test again.|
|2xx without a build|Check the delivery ID, test flag, and build conditions at the receiver. Acknowledgment alone cannot confirm a build.|
