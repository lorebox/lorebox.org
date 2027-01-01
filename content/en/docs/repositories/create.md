---
title: "Create a personal repository"
description: "Store code and creative assets under your username."
---

## Before you start

Sign in and check that a **Lore Server** is available. You own personal repositories. For team ownership, start in the space instead.

## Choose a home for the project

Use your own namespace for experiments. If the project needs to stay with the team through handoffs, review [space ownership](/docs/spaces/manage/). The creation dialogs look similar. Look for a space name in the title.

**Lore Server** determines where the data lives. Choose it independently of the namespace. If several servers appear, confirm the team's preferred server and make sure your client can reach its clone endpoint.

## Create the repository

1. From your dashboard, open **Repositories → Create repository**.
2. Select the **Lore Server**.
3. Enter a short **Repository name**, such as `MeridianLab`. Use 1–64 English letters or digits, starting with a letter.
4. Optionally enter a **Description** of up to 512 characters.
5. Verify the name and owner and select **Create**.

:::caution[Check the repository path]
The namespace is permanent. If the server supports renaming, a repository manager can change the short name in [repository settings](/docs/repositories/list/). If the title says **Create repository in** followed by a space name, close the dialog and start from your personal dashboard.
:::

<figure>

![Creation form for MeridianLab on Studio](../../../../src/assets/screenshots/repositories.create-form.png)

<figcaption>Check ownership and name before choosing Create. Use the description to explain the project, such as materials and lighting studies.</figcaption>
</figure>

## Verify the result

After **Repository created.**, the new repository opens. For username `parzival` and short name `MeridianLab`, the path is `parzival/MeridianLab`.

[Add members](/docs/repositories/members/) to let teammates browse or push changes.

## Check your first push

- **After creation**, verify the full path and **Ready** status. History and the graph can be empty before the first revision.
- **Before connecting**, copy the clone URL from **Files**. The browser URL opens the website. Complete [device verification](/docs/start/device/) if prompted.
- **After pushing**, switch to the target branch. Check the message, author, and number under **Revisions**. Verify the project file and asset folders in **Files**.

## Troubleshoot creation

- **No Lore Servers are configured.** Ask a site administrator to register one, then reopen the dialog.
- **Name taken.** Search **Repositories** first. Choose another short name for a separate project.
- **Creation could not be confirmed.** Close the dialog. Retry only after checking that the repository is missing from the list.
