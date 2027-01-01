---
title: "Manage reserved namespaces"
description: "Group reserved paths for system routes, brands, and upcoming projects."
---

## Create and maintain groups

1. Open **Admin Panel → Settings → Reserved namespace**. Review existing groups to avoid splitting related names.
2. Enter a single-line **Group name** such as `Studio brands`. Choose **Create group** to create an empty group.
3. Enter one path per line, such as `northstudio`. Save, change groups, and return to verify.
4. Edit names and paths as needed. Clear entries and save to keep an empty group. To remove it, choose **Delete group**, verify the name, and confirm.

<figure>

![Base and Brands groups in reserved namespaces](../../../../src/assets/screenshots/admin.reserved.png)

<figcaption>Group brand names together for easier review.</figcaption>
</figure>

## Reserve upcoming names

Choose **New group**, create a group, and enter these two lines in **Reserved paths**.

```text
northstudio
skyarchive
```

Select **Save changes** before switching groups. Returning loads the last saved values and loses unsaved edits.

When the team needs `northstudio`, remove that line and save, keeping `skyarchive` reserved. Use **Delete group** only when the entire group is obsolete. On a conflict, copy your draft and reload to compare recent edits.

## Why existing addresses still work

Reservations leave existing accounts, spaces, and repositories unchanged. A successful save does not guarantee availability. Check the admin user and space directories first. Restarting cannot restore a deleted preset group.
