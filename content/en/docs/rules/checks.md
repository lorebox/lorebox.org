---
title: "Write branch, commit message, and file checks"
description: "Predict what a rule will block using concrete branch names and paths."
---

## Branch scope and naming

Suppose new branches should look like `feature/clouds`. Scope controls which operations reach the check. A filter of `feature/*` could skip invalid names entirely. To constrain all new names, set **Branch name** across all relevant branches.

**Must match** requires a match. **Must not match** rejects one. RE2-compatible expressions search for case-sensitive substrings by default. Anchor both ends for a complete name, as in `^feature/[a-z0-9-]+$`. Use field help and the tester to compare `feature/clouds` with `clouds`.

## Five checks

|Control|Behavior|
|---|---|
|**Branch name**|Checks new branch names at creation. Pushing to an existing branch skips this check.|
|**Commit message**|`^ART-[0-9]+ ` requires a ticket followed by a space, as in `ART-42 Update clouds`.|
|**Prohibited file names**|Use one pattern per entry. `*.exe` matches `Game.exe` and `Game.EXE`. Editing only the contents of an existing offending file skips the new-name check.|
|**Prohibited paths**|Matches case-sensitive repository-relative paths on additions, edits, deletions, and moves.|
|**Prohibit cross-repository Lore links**|Blocks introducing a cross-repository Lore link or redirecting one to another repository. URLs in ordinary text are unaffected.|

## Match paths

- `Assets/*.json` matches direct children. `Assets/**/*.json` also covers nested JSON. A double asterisk must occupy an entire segment.
- `Assets/**` protects the directory and its descendants. Moves check both ends. A copy out of a protected location checks the destination.
- A trailing slash matches directories only. Check pasted lines for unintended leading or trailing spaces.

<figure>

![File name and protected path rules](../../../../src/assets/screenshots/rules.paths.png)

<figcaption>Use *.exe for executable names and Intermediate/** for the generated directory tree.</figcaption>
</figure>

## Understand wildcards

Under **Branch patterns**, an asterisk can cross slashes. Under **Protected path rules**, a single asterisk stays within one segment.

|Pattern|Matches|Does not match|
|---|---|---|
|`Assets/*.json`|`Assets/light.json`|`Assets/Day/light.json`|
|`Assets/**/*.json`|`Assets/light.json` and `Assets/Day/light.json`|`assets/Day/light.json`|
|`Intermediate/**`|`Intermediate` and its contents|`Source/Intermediate/out.log`|

Press Enter to create tags in **Prohibited file name rules**. Use separate lines in **Protected path rules**. Remove tags or clear fields to remove checks. At least one of the five checks must remain to save.

## Investigate a rejection

Space rules run first, then repository rules. Within a scope, creation order applies. Only the first rejection appears. Another can surface after you fix it. A deny policy blocks incomplete checks. An allow policy skips only incomplete checks. Confirmed violations still block the operation. [External Pre webhooks](/docs/hooks/configure/) run after built-in checks pass.

## When a push fails halfway through

If commit three of five fails the message rule, the first two successful writes remain. Check **Revisions** for the last accepted version, then address the third and later commits. Editing the final message alone leaves the earlier violation.

For a confirmed violation, change the content or configuration. For a timeout or incomplete check, verify connectivity and read access. Changing the failure policy cannot override a confirmed violation.
