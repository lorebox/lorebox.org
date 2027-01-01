---
title: "Browse files and preview game assets"
description: "Explore code, images, and Unreal Engine assets on a branch or in a historical snapshot."
---

## Find files on a branch

Open **Files** in a repository you can read. The default branch opens first. Check the branch selector before opening folders. Select a parent in the path to go back while keeping the same branch or pinned revision.

<figure>

![Config, Content, Plugins, and Source in the Horizon root](../../../../src/assets/screenshots/assets.root.png)

<figcaption>Start in Content for assets or Source for project code. Copy the clone URL from your own repository.</figcaption>
</figure>

<figure>

![File list with lock badges](../../../../src/assets/screenshots/homepage.asset-list.png)

<figcaption>The Locked badge marks a locked file. These badges stay visible when you switch to the grid.</figcaption>
</figure>

In `Horizon`, open `Content/Lookdev` and choose the grid button at the upper right. Switch to the list to check individual names and types. Both views show the same files.

<figure>

![Image, map, and asset thumbnails in Horizon's Lookdev folder](../../../../src/assets/screenshots/homepage.asset-grid.png)

<figcaption>Use the grid to recognize assets by sight. You can also open files that show a generic icon.</figcaption>
</figure>

To follow changes to a directory or file, open it on an active branch, select **Watch**, and confirm. If you are viewing a fixed revision, switch back to a branch first. See [what you can watch and which updates you receive](/docs/versions/notifications/).

## Choose a list or grid

Use the list to find names. `Asset2` comes before `Asset10`, and folders precede files and links. The list shows type icons. The grid fetches thumbnails as needed.

The switch appears only in folders. Changing views preserves the branch, path, and pinned revision. The browser usually remembers your choice across folders. When viewing a file, return to its parent folder to switch.

## Read project notes and share links

Markdown opens in **Preview**. Switch to **Source** to check image paths or copy markup. Relative links use the current branch or pinned revision. To review older documentation with its original images and links, open it from that snapshot.

Before using **Copy link**, decide whether to share a moving branch or a specific version. Recipients still need repository access.

## Interpret previews

File lists and previews use the same units. For example, 1536 bytes appears as `1.5 KiB`. When the size is unknown, the list shows `—` and the preview omits the size. An empty file shows `0 B`.

- Open text files and supported images to inspect their contents or the original image.
- Maps and other assets may contain only an embedded thumbnail. **Thumbnail preview** cannot tell you the original resolution.
- Two `.uasset` or `.umap` files can display differently. Check the revision and file size. A file with only an icon may simply lack a usable thumbnail.

## See an earlier version

Follow the revision link at the root or open **History**. Open the snapshot and follow the same path. [Compare two versions](/docs/versions/compare/) to share a fixed link showing when a file changed.
