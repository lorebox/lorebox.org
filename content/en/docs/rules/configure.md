---
title: "Set up push rules and exemptions"
description: "Choose the repositories, branches, and members to check and test a rule on a small scope."
---

## Choose a scope

With settings access, open **Settings → Push Rules** in a space or repository. Use space rules for team requirements such as excluding build output. Use repository rules for a single project's map folder. Each page manages its own rules. Repository rules require a ready repository on MaxLoreServer.

Selecting all repositories in a space includes future eligible projects. Specific selections track repository identities. Reselect a repository recreated under the same name. Check both scopes when investigating a rejection.

<figure>

![Enabled path rule in Horizon's Push Rules list](../../../../src/assets/screenshots/rules.list.png)

<figcaption>Inspect the Prohibited paths label and verify the Enabled status.</figcaption>
</figure>

## Create your first rule

1. Select **New rule**. Give **Rule name** a clear purpose such as “Keep generated folders out.” In a space, select all or specific repositories. Start with a test repository.
2. Under **Branch patterns**, select all branches or limit the scope. For example, `release/*` includes `release/ios`. Any one matching pattern is enough. A branch wildcard can cross slashes.
3. Enter `Intermediate/**` under **Protected path rules**. Specify at least one [check](/docs/rules/checks/). Scope and exemptions alone are insufficient.
4. Review **Failure policy** and **Exempt members**. New rules default to immediate activation and denial on failure. Clear the activation option to defer enforcement. Verify the scope labels and switch in the list. Once enabled, try one valid change and one expected rejection on the test branch.

## Exempt members

Space exemptions apply only to current space members. Repository exemptions require direct membership. Verify the actual pusher's username since the author can differ. An exemption skips only this rule. Other rules and write permissions still apply. Rejoining does not restore an old exemption.

## Test the scope

Suppose every commit on `release/*` needs an art ticket while experimental branches stay unrestricted. Select only a test repository in the space. Enter `^ART-[0-9]+ ` under **Commit message rules → Must match**. Keep the trailing space between the ticket and description.

|Target|Commit message|Result|
|---|---|---|
|`release/demo`|`ART-42 Adjust light`|Matches the ticket format|
|`release/demo`|`Adjust light`|Rejected for missing prefix|
|`feature/light`|`Adjust light`|Outside this rule's scope|

Check that the tester is absent from **Exempt members**. After saving, verify the expression, branch, and repository labels. An enabled space rule showing `0 repositories` has no targets. Removing every selected repository never expands a specific selection to all repositories.

<figure>

![Release checks branch scope and commit message condition](../../../../src/assets/screenshots/rules.editor.png)

<figcaption>Limit the scope to release/* and use Must match to require an ART ticket prefix.</figcaption>
</figure>

## Change or disable a rule

Edit, copy, or delete from the row menu. A copy opens as a disabled draft. Verify the scope before creating it. Toggle a rule off to pause enforcement. On a version conflict, copy your changes, close the editor, refresh, and edit the latest version.
