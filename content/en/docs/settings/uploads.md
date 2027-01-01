---
title: "Configure the local upload directory"
description: "Check a server directory, save the path, and plan a storage move."
---

Open **Admin Panel → Settings → Uploads** for uploads such as avatars. For project connections, see [Lore Server registration](/docs/servers/register/).

## Check the directory

1. Prepare an existing directory such as `/srv/lorebox/uploads` on the server. The service account needs write, read, and delete access. Use a path visible inside the container when applicable.
2. Set **Storage method** to **Local directory**, enter an absolute path under **Directory**, and select **Check directory**.
3. After **Directory is usable.**, verify the path and select **Save upload settings**. Review the location change prompt.
4. Reload to verify the saved path. Change a test user's avatar and refresh to check reads.

<figure>

![Local directory and Check directory in Uploads](../../../../src/assets/screenshots/admin.uploads.png)

<figcaption>Validate the path from the server's perspective before saving.</figcaption>
</figure>

## Diagnose permissions

|Result|Next step|
|---|---|
|Missing path|Check the server or container. The browser's local folders are irrelevant.|
|Not a directory|Check for a path to an individual image or configuration file.|
|Creation failed|Verify permissions to create user and space avatar subdirectories and temporary files.|
|Read failed|Check file access and traversal of parent directories.|
|Deletion failed|Allow test file removal. Append-only storage fails this check.|

**Check directory** validates input without switching storage. Editing the path clears the result. Check again.

## Change locations

Existing files need a separate migration. Record the old location, back it up, and arrange transfer. Switching methods and saving the new location can prompt separately. Missing avatars appear as default icons.

If validation fails, check directory visibility and temporary file removal. For object storage, see [S3-compatible storage](/docs/settings/s3/).

## Migration checklist

1. Record the current method and directory or bucket. Pick a user avatar, space avatar, and existing comment image for verification.
2. Confirm backups and transfer plans with the operator. **Switch method** only changes the form.
3. When **Change storage location?** appears, verify the destination. Cancel to retain current settings if unprepared.
4. Reopen settings and verify the values. Test new uploads and old images separately. Keep the originals until both checks pass.
