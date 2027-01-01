---
title: Manage and distribute Command Hooks
description: Create server scripts in the Admin Panel, select stages and targets, resolve conflicts, or download a manual deployment package.
---

Site administrators configure **Command Hooks** in LoreBox. The repository server runs the scripts. For branch or path restrictions, start with [push rules](/docs/rules/configure/). To send events to an external URL, use a [webhook](/docs/hooks/configure/).

<figure>

![Command Hooks list with assigned, manual-only, and disabled rules](../../../../src/assets/screenshots/commands.list.png)

<figcaption>Filter rules by target server, hook point, stage, and runtime.</figcaption>
</figure>

## Assign a check to a test server

This example checks a push before the server writes changes. Confirm that the operator accepts managed scripts and choose a test server without production repositories. Scripts run with the service account’s permissions and affect matching operations across the selected instance, including other projects.

1. Open **Admin Panel → Command Hooks → Create hook**. Enter a title unique to the site. Include the purpose and owner in the description.
2. Under **Hook point**, select **BranchPush** and choose **Pre** for the stage. Use **Shell** on Linux and macOS. On Windows, **PowerShell** is **Experimental** and still awaits validation on Windows Server hardware.
3. Select **Load example** for the current combination. Check before overwriting an existing script. Click a variable to insert a reference at the cursor. Check variable availability again after changing the hook point. Changing the runtime leaves the script in its original language.
4. Check **Timeout**. New rules default to 5000 milliseconds and accept 1–30000. **Refusal status** defaults to `PERMISSION_DENIED`. Avoid temporary error codes for routine policy denials. Clients may retry for a long time or repeat the operation. Select **Retry risk** to review the warning.
5. Expand **MaxLoreServers** and select the test instance by name. If unavailable, check its version, operating system, interpreter, and [local setting](/docs/maxloreserver/command-hooks/). Bulk selection covers only the instances you select at that time. Later registrations stay unassigned.
6. Verify the affected count, save, and confirm that the rule is enabled in the list. Open **Lore Servers** and wait for the target to sync. Test one push that should pass and another that should fail.

<figure>

![Editing a Pre Shell script for BranchPush with a MaxLoreServers target](../../../../src/assets/screenshots/commands.editor.png)

<figcaption>The example script prints a message and lets the push proceed.</figcaption>
</figure>

A **Pre** script that exits with code 0 passes only that check. A nonzero exit blocks the operation. The first 1 KiB of standard output can explain why. **Post** runs after success. The server logs failures and keeps the write. Verify the expected external effect as well as terminal output.

## Resolve a conflict

Search by title or description. Use **All servers**, **All hook points**, and **All stages** to narrow the results. Each server can have only one enabled managed rule per hook point and stage. Different stages can coexist.

Compare the old and new rules for each server. Confirm that replacement transfers only the listed assignments. You can leave the old rule enabled. Canceling keeps the configuration unchanged. If another administrator has edited a rule, refresh and compare again. The old rule becomes **Manual only** when it loses its last assignment.

## Deploy manually to standard Lore Server

You can save a rule without selecting a server. **Manual only** means there are no automatic deployment targets. It tells you nothing about installation status.

1. Enable the rules you need. Select **Configure manually**, then **Linux / macOS** or **Windows**. Switching platforms clears your selection. The dialog lists enabled rules for the selected runtime independently of the main list filters.
2. Select at most one rule per hook point and stage. Download the ZIP and give it to the operator of a Lore Server 0.16 or later instance.
3. Follow the included README to extract the package. Replace the script directory and interpreter placeholders in the TOML snippet with absolute paths. Check service account permissions, merge the settings, restart, and test the operation.

<figure>

![Manual setup with a platform selector, a selected rule, and the download button](../../../../src/assets/screenshots/commands.manual.png)

<figcaption>Choose a platform and rules, then download the package for that selection.</figcaption>
</figure>

LoreBox does not track manual installations. Editing or disabling a rule in LoreBox leaves installed copies untouched. Avoid deploying the same check twice on one instance.
