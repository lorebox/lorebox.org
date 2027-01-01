---
title: "Find, switch, and manage repositories"
description: "Check which project you have open before editing its details or changing access."
---

## Find the right copy

Search by name in **Repositories** on your dashboard. Results can include both personal and space projects. Check the namespace before the slash to distinguish `studio/Horizon` from a personal copy with the same name.

<figure>

![Repository paths and owners in the dashboard list](../../../../src/assets/screenshots/repositories.personal-list.png)

<figcaption>To narrow the list to one team, open Repositories in its space.</figcaption>
</figure>

Use the repository switcher in the top path to search for another project. After switching, check the breadcrumb and branch. For a new project, choose a [personal repository](/docs/repositories/create/) or a [space repository](/docs/spaces/manage/) based on who should own it.

## Watch an entire repository

On the repository home page, select **Watch** to the right of the path at the top. Check the repository name and confirm. The button changes to **Unwatch**. To follow just one file or discussion, [watch a path or subscribe to a thread](/docs/versions/notifications/).

<figure>

![Confirmation dialog for watching the entire Horizon repository](../../../../src/assets/screenshots/repositories.watch.png)

<figcaption>Watching a repository alerts you to new discussions. To follow replies, select Subscribe on the original comment.</figcaption>
</figure>

## Find a missing repository

Reset one filter at a time to see which one hid the project.

1. Clear the search box. Check the username or space path selected under **All namespaces**.
2. Restore **All statuses**. A new repository may still be waiting to become **Ready**.
3. Select **All servers** and search by short name. **Newest first** changes only the order.
4. Ask a member for a direct link. If it works for them alone, have them check your account and membership. An inaccessible repository may look like a missing page.

## Edit settings

1. With management access, open **Settings → Basic settings** and verify the path.
2. Save the editable details and check the description in **Files**. Editing it leaves the short name and namespace unchanged.
3. Use [Members](/docs/repositories/members/) to grant access and [Custom roles](/docs/roles/custom/) to define permissions.

## Rename a repository

You can change the short name within the same user or space. Check your [rename permissions](/docs/repositories/roles/) and let teammates know they'll need to update bookmarks and automation scripts.

1. Open **Settings → Basic settings** and select **Rename** next to **Repository name**.
2. Enter a short name such as `HorizonAtlas` in **New name** and select **Continue**. The [repository naming rules](/docs/repositories/create/) apply. You can change just the capitalization. If another repository already uses the name, choose a different one.
3. Compare the full old and new paths, then select **Confirm rename**. If you see **Renaming**, wait for server confirmation. If you see **Rename failed**, send both paths to a [site administrator](/docs/admin/resources/).

<figure>

![Confirmation to rename studio/Horizon to studio/HorizonAtlas](../../../../src/assets/screenshots/repositories.rename.png)

<figcaption>Check both parts of the path before confirming. The old address won't redirect. Another repository can reuse the old name immediately if it's available.</figcaption>
</figure>

After the rename, reopen the repository from **Repositories**, verify the new path, and copy the new clone address. Existing clones can still sync and push. Members, file locks, and subscriptions stay with the repository. The rename appears in **Activity** without triggering an inbox notification or webhook.

## Retire a repository

To revoke access, change membership. Deletion affects everyone. Verify ownership and preserve any versions you need before confirming the target under **Settings → Basic settings → Delete repository**. Only the personal repository owner or the owning space's owner can delete it here. You can't delete a repository during creation or while a rename is pending or unresolved. Site administrators can also use the [admin repository directory](/docs/admin/resources/). Contact the appropriate owner if the option is missing.
