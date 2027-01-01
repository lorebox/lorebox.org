---
title: "Appendix \u00b7 Webhook request and response examples"
description: "Copy complete JSON by event and handle Pre decisions, Post acknowledgments, and missing path data."
---

All webhooks use HTTP **POST**. Verify the token header first. Then use `phase` and `event` in the body to choose a handler. Pre checks and Post notifications require different responses even when their fields overlap.

|Operation|Before writing|After success|
|---|---|---|
|Push commits|[Pre push](#pre-branchpush)|[Post push](#post-branchpush)|
|Create a branch|[Pre creation](#pre-branchcreated)|[Post creation](#post-branchcreated)|
|Archive a branch|[Pre archive](#pre-brancharchived)|[Post archive](#post-brancharchived)|
|Space repository ready|Unsupported|[Post creation](#post-repositorycreated)|
|Space repository deleted|Unsupported|[Post deletion](#post-repositorydeleted)|
|Start a discussion|Unsupported|[Post commentCreated](#post-commentcreated)|
|Reply directly|Unsupported|[Post commentReplied](#post-commentreplied)|
|Edit a comment|Unsupported|[Post commentUpdated](#post-commentupdated)|
|Delete a comment|Unsupported|[Post commentDeleted](#post-commentdeleted)|

Follow a link to copy the complete request body. The first twelve requests use `isTest: true` like **Request example**. Two [live event examples](#live-events) near the end are for offline checks only.

## Shared request headers

For a **Payload URL** of `https://build.example.org/hooks`, the receiver sees a request line and headers like these.

```http
POST /hooks HTTP/1.1
Host: build.example.org
Content-Type: application/json
X-LoreBox-Delivery: dddddddddddddddddddddddddddddddd
X-LoreBox-Token: [REDACTED]
```

- **X-LoreBox-Token** carries the subscription's **Secret**. Examples and history redact it. Compare it with the receiver's stored secret. Keep tokens out of logs. The `actor` field cannot authenticate the sender.
- **X-LoreBox-Delivery** identifies a delivery. Automatic retries reuse it. Manual resends receive a new ID. Check the ID for an existing job before processing retries.
- **isTest** appears in the JSON body. Tests reach real endpoints. Verify, parse, and respond normally while skipping releases, deletions, and other external effects.

<figure>

![Push request example showing headers and a simulated payload](../../../../src/assets/screenshots/hooks.example.png)

<figcaption>Select Request example beside an event to inspect the current phase and repository ownership without sending a request.</figcaption>
</figure>

## Respond to requests

### Pre response

For either decision, send HTTP `200 OK` with `application/json`. Other 2xx statuses also work with a valid JSON body.

**Allow the operation.** This receiver approves. Other checks can still reject the operation.

```json
{
  "decision": "allow"
}
```

**Deny the operation.** If review is required, explain the next step in `message`. Users see this text. Omit credentials and internal logs.

```json
{
  "decision": "deny",
  "message": "A review is required before pushing to this branch."
}
```

Return one JSON object. Required `decision` accepts only lowercase `allow` or `deny`. Optional `message` must be a string. Duplicate or extra fields, an empty body, or more than 8192 bytes invalidate the response. HTTP 403 signals authentication failure. To explain a policy rejection, use 2xx with `deny`.

### Post response

Once the job is recorded, return any HTTP 2xx status. This example needs no body.

```http
HTTP/1.1 204 No Content
```

The operation has finished. Returning `deny` cannot undo it. Queue builds asynchronously to reduce duplicate deliveries caused by slow responses. See [retries and manual resends](/docs/hooks/deliveries/).

## Push commits

The examples use personal repository `alice/demo`. For a space repository, `repository.namespace` contains the space path and the top level includes `spaceId`. Keep `branchId` because names can be missing. Read identifiers from each request. Sample IDs are illustrative.

### Pre branchPush

Before a **Push**, check the incoming `requestedRevision`. Alice pushes, Bob authored the change, and Carol committed it. Check `actor` for the pusher. A copy can omit `oldPath`, as in the final entry.

```json
{
  "version": 1,
  "phase": "pre",
  "event": "branchPush",
  "isTest": true,
  "actor": {
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "alice",
    "name": "demo"
  },
  "loreRepositoryId": "ffffffffffffffffffffffffffffffff",
  "correlationId": "example-operation",
  "branchId": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "branchName": "release/v1",
  "requestedRevision": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "commit": {
    "signature": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "message": "dev: update the guide",
    "author": {
      "id": "11111111111111111111111111111111",
      "username": "bob",
      "nickname": "Bob"
    },
    "committer": {
      "id": "22222222222222222222222222222222",
      "username": "carol"
    },
    "timestamp": 1767225599000,
    "firstParent": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  },
  "changesSummary": {
    "status": "complete",
    "revision": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "base": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    "total": 5,
    "added": 1,
    "modified": 1,
    "deleted": 1,
    "renamed": 1,
    "copied": 1
  },
  "changes": [
    {
      "action": "added",
      "kind": "directory",
      "newPath": "docs"
    },
    {
      "action": "modified",
      "kind": "file",
      "oldPath": "README.md",
      "newPath": "README.md"
    },
    {
      "action": "deleted",
      "kind": "link",
      "oldPath": "vendor/lib"
    },
    {
      "action": "renamed",
      "kind": "file",
      "oldPath": "guide.md",
      "newPath": "docs/guide.md"
    },
    {
      "action": "copied",
      "kind": "file",
      "newPath": "docs/template.md"
    }
  ]
}
```

### Post branchPush

After **Push**, `revisionNumber` is a decimal string. Here the server wrote revision 42. The merge changed `commit.signature` and the requested revision appears in `mergeParent`. Build the written revision. `finalRevision` appears only when provided upstream and is absent in this test.

The `commit` object can also be absent. For path comparisons use `changesSummary.revision` and `base`. They can differ from the request and previous branch tip.

```json
{
  "version": 1,
  "phase": "post",
  "event": "branchPush",
  "isTest": true,
  "actor": {
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "alice",
    "name": "demo"
  },
  "loreRepositoryId": "ffffffffffffffffffffffffffffffff",
  "correlationId": "example-operation",
  "branchId": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "branchName": "release/v1",
  "requestedRevision": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "revisionNumber": "42",
  "eventId": "12345678-1234-4234-8234-123456789abc",
  "occurredAtMs": 1767225600000,
  "commit": {
    "signature": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    "message": "dev: merge the guide",
    "author": {
      "id": "11111111111111111111111111111111",
      "username": "bob",
      "nickname": "Bob"
    },
    "committer": {
      "id": "22222222222222222222222222222222",
      "username": "carol"
    },
    "timestamp": 1767225599999,
    "firstParent": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
    "mergeParent": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
  },
  "changesSummary": {
    "status": "complete",
    "revision": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    "base": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
    "total": 5,
    "added": 1,
    "modified": 1,
    "deleted": 1,
    "renamed": 1,
    "copied": 1
  },
  "changes": [
    {
      "action": "added",
      "kind": "directory",
      "newPath": "docs"
    },
    {
      "action": "modified",
      "kind": "file",
      "oldPath": "README.md",
      "newPath": "README.md"
    },
    {
      "action": "deleted",
      "kind": "link",
      "oldPath": "vendor/lib"
    },
    {
      "action": "renamed",
      "kind": "file",
      "oldPath": "guide.md",
      "newPath": "docs/guide.md"
    },
    {
      "action": "copied",
      "kind": "file",
      "oldPath": "template.md",
      "newPath": "docs/template.md"
    }
  ]
}
```

## Create and archive branches

These events omit push commit details and path lists. Use `correlationId` to relate a branch operation. Post examples also include `eventId` and the millisecond timestamp `occurredAtMs`.

### Pre branchCreated

Before **Branch created**, check the proposed name against team conventions. Decide how to handle missing names if your policy requires one.

```json
{
  "version": 1,
  "phase": "pre",
  "event": "branchCreated",
  "isTest": true,
  "actor": {
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "alice",
    "name": "demo"
  },
  "loreRepositoryId": "ffffffffffffffffffffffffffffffff",
  "correlationId": "example-operation",
  "branchId": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "branchName": "release/v1"
}
```

### Post branchCreated

After creation, register a build target using repository and branch IDs.

```json
{
  "version": 1,
  "phase": "post",
  "event": "branchCreated",
  "isTest": true,
  "actor": {
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "alice",
    "name": "demo"
  },
  "loreRepositoryId": "ffffffffffffffffffffffffffffffff",
  "correlationId": "example-operation",
  "branchId": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "branchName": "release/v1",
  "eventId": "12345678-1234-4234-8234-123456789abc",
  "occurredAtMs": 1767225600000
}
```

### Pre branchArchived

Before **Branch archived**, check for dependent release jobs. Return a denial with instructions for resolving outstanding jobs if the branch must remain active.

```json
{
  "version": 1,
  "phase": "pre",
  "event": "branchArchived",
  "isTest": true,
  "actor": {
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "alice",
    "name": "demo"
  },
  "loreRepositoryId": "ffffffffffffffffffffffffffffffff",
  "correlationId": "example-operation",
  "branchId": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "branchName": "release/v1"
}
```

### Post branchArchived

After archiving, stop scheduled builds for this branch only. Preserve jobs for other branches.

```json
{
  "version": 1,
  "phase": "post",
  "event": "branchArchived",
  "isTest": true,
  "actor": {
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "alice",
    "name": "demo"
  },
  "loreRepositoryId": "ffffffffffffffffffffffffffffffff",
  "correlationId": "example-operation",
  "branchId": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "branchName": "release/v1",
  "eventId": "12345678-1234-4234-8234-123456789abc",
  "occurredAtMs": 1767225600000
}
```

## Create and delete space repositories

These events are available only through **Space Webhook** in the Post phase. The platform repository snapshot omits branch, commit, and revision number fields. Use `repository.id` to distinguish repositories created at the same path over time.

### Post repositoryCreated

**Repository created** means the space repository is ready. The space path is `atlas` and the repository name is `demo`.

```json
{
  "version": 1,
  "phase": "post",
  "event": "repositoryCreated",
  "isTest": true,
  "actor": {
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "spaceId": "cccccccccccccccccccccccccccccccc",
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "atlas",
    "name": "demo"
  }
}
```

### Post repositoryDeleted

**Repository deleted** confirms successful deletion. Use the snapshot to clean up external associations because the original page may be gone.

```json
{
  "version": 1,
  "phase": "post",
  "event": "repositoryDeleted",
  "isTest": true,
  "actor": {
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "spaceId": "cccccccccccccccccccccccccccccccc",
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "atlas",
    "name": "demo"
  }
}
```

## Comment events

All four events use Post. Group messages by `comment.threadId` and update individual messages by `comment.id`. Opening `comment.url` still requires read access to the repository. These examples cover a whole commit, a file, and a diff line.

### Post commentCreated

This comment applies to the entire commit, so it has no separate `position`.

```json
{
  "version": 1,
  "event": "commentCreated",
  "phase": "post",
  "isTest": true,
  "actor": {
    "nickname": "Alice",
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "alice",
    "name": "demo"
  },
  "eventId": "11111111111111111111111111111111",
  "occurredAtMs": 1767225600000,
  "comment": {
    "id": "22222222222222222222222222222222",
    "threadId": "33333333333333333333333333333333",
    "revision": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
    "author": {
      "userId": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      "username": "alice",
      "nickname": "Alice"
    },
    "createdAt": "2026-01-01T00:00:00Z",
    "updatedAt": "2026-01-01T00:00:00Z",
    "url": "https://example.com/alice/demo/revisions/dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd#note-22222222222222222222222222222222",
    "body": "Review this change",
    "mentions": []
  }
}
```

### Post commentReplied

This reply appears on line 1 on the new side of a diff. `replyTo` includes only the message being answered. It doesn't expand the whole thread.

```json
{
  "version": 1,
  "event": "commentReplied",
  "phase": "post",
  "isTest": true,
  "actor": {
    "nickname": "Alice",
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "alice",
    "name": "demo"
  },
  "eventId": "11111111111111111111111111111111",
  "occurredAtMs": 1767225600000,
  "comment": {
    "id": "22222222222222222222222222222222",
    "threadId": "33333333333333333333333333333333",
    "revision": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
    "author": {
      "userId": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      "username": "alice",
      "nickname": "Alice"
    },
    "createdAt": "2026-01-01T00:00:00Z",
    "updatedAt": "2026-01-01T00:00:00Z",
    "url": "https://example.com/alice/demo/revisions/dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd#note-22222222222222222222222222222222",
    "position": {
      "type": "diff_line",
      "revision": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
      "baseRevision": null,
      "newPath": "README.md",
      "side": "new",
      "line": 1
    },
    "body": "Review this change",
    "mentions": [],
    "replyTo": {
      "id": "44444444444444444444444444444444",
      "author": {
        "userId": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
        "username": "alice",
        "nickname": "Alice"
      },
      "body": "Please review"
    }
  }
}
```

### Post commentUpdated

This file comment includes the path and the updated text. Editing a reply triggers the same event without sending another reply notification.

```json
{
  "version": 1,
  "event": "commentUpdated",
  "phase": "post",
  "isTest": true,
  "actor": {
    "nickname": "Alice",
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "alice",
    "name": "demo"
  },
  "eventId": "11111111111111111111111111111111",
  "occurredAtMs": 1767225600000,
  "comment": {
    "id": "22222222222222222222222222222222",
    "threadId": "33333333333333333333333333333333",
    "revision": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
    "author": {
      "userId": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      "username": "alice",
      "nickname": "Alice"
    },
    "createdAt": "2026-01-01T00:00:00Z",
    "updatedAt": "2026-01-01T00:00:00Z",
    "url": "https://example.com/alice/demo/file?revision=dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd&path=README.md#note-22222222222222222222222222222222",
    "position": {
      "type": "file",
      "path": "README.md"
    },
    "body": "Review this change",
    "mentions": []
  }
}
```

### Post commentDeleted

Use `deletedAt` to record the deletion time. The event omits the body, mentions, and quoted text.

```json
{
  "version": 1,
  "event": "commentDeleted",
  "phase": "post",
  "isTest": true,
  "actor": {
    "nickname": "Alice",
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "alice",
    "name": "demo"
  },
  "eventId": "11111111111111111111111111111111",
  "occurredAtMs": 1767225600000,
  "comment": {
    "id": "22222222222222222222222222222222",
    "threadId": "33333333333333333333333333333333",
    "revision": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
    "author": {
      "userId": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      "username": "alice",
      "nickname": "Alice"
    },
    "createdAt": "2026-01-01T00:00:00Z",
    "updatedAt": "2026-01-01T00:00:00Z",
    "url": "https://example.com/alice/demo/revisions/dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd#note-22222222222222222222222222222222",
    "deletedAt": "2026-01-01T00:00:00Z"
  }
}
```

## Live events

These examples use `isTest: false`. Keep them away from production receivers to avoid triggering real actions.

### Unknown pusher and unavailable paths

When `actor.kind` is `unknown`, the username is absent. Here the commit message exists but `changesSummary.status` is `unavailable` and `changes` is absent. If every path must pass validation, deny the push and ask the user to retry later.

```json
{
  "version": 1,
  "phase": "pre",
  "event": "branchPush",
  "isTest": false,
  "actor": {
    "kind": "unknown"
  },
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "atlas",
    "name": "demo"
  },
  "spaceId": "cccccccccccccccccccccccccccccccc",
  "loreRepositoryId": "ffffffffffffffffffffffffffffffff",
  "correlationId": "example-unavailable",
  "branchId": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "branchName": "main",
  "requestedRevision": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "commit": {
    "signature": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "message": "dev: update the guide",
    "timestamp": 1767225599000,
    "firstParent": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  },
  "changesSummary": {
    "status": "unavailable",
    "revision": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "base": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  }
}
```

### Space repository deletion

This notification lacks the branch event's `eventId`. To prevent duplicate cleanup, record the cleanup result for the repository ID alongside the delivery ID.

```json
{
  "version": 1,
  "phase": "post",
  "event": "repositoryDeleted",
  "isTest": false,
  "actor": {
    "kind": "user",
    "id": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
    "username": "alice",
    "name": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee"
  },
  "spaceId": "cccccccccccccccccccccccccccccccc",
  "repository": {
    "id": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "namespace": "atlas",
    "name": "demo"
  }
}
```

## Three path list states

These fragments include only path-related fields for testing edge cases.

**Complete with no changes.** Only `complete` provides exact counts. The empty array confirms that the comparison finished.

```json
{
  "changesSummary": {
    "status": "complete",
    "revision": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "total": 0,
    "added": 0,
    "modified": 0,
    "deleted": 0,
    "renamed": 0,
    "copied": 0
  },
  "changes": []
}
```

**Truncated.** This fragment shows only the summary. The actual `changes` list contains a prefix of up to 200 entries or 32 KiB. Its length cannot establish the total.

```json
{
  "changesSummary": {
    "status": "truncated",
    "revision": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "base": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  }
}
```

**Unavailable.** The request omits `changes`. Older records can omit status, too. Neither case proves that no files changed.

```json
{
  "changesSummary": {
    "status": "unavailable"
  }
}
```

Next, [create a subscription](/docs/hooks/configure/) and [send a simulated event and inspect the result](/docs/hooks/deliveries/).
