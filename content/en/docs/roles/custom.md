---
title: "Create and maintain custom roles"
description: "Choose a role scope, check permission dependencies, and review the impact of changes."
---

## Choose where to define a role

|Location|Definitions you can manage|
|---|---|
|**Admin Panel → Custom roles**|Site-wide repository and space roles, available from the main admin menu|
|Space **Settings → Custom roles**|Space roles and repository roles for this space. Site-wide definitions are read-only here.|
|Repository **Settings → Custom roles**|Local repository roles. Edit inherited definitions at their source.|

<figure>

![Repository roles and Space roles in the Admin Panel](../../../../src/assets/screenshots/admin.roles.png)

<figcaption>Choose both the correct scope and role type before editing permissions.</figcaption>
</figure>

## Create a read-only reviewer

1. Verify role management access. Choose **New custom role** in the intended scope. In the Admin Panel or a space, select the repository role type.
2. Enter a descriptive name such as `Art Reviewer`. Enable read access and review write, lock, membership, and webhook permissions individually. Reuse a suitable existing role if available.
3. If the combination duplicates a role, compare scopes before confirming separate maintenance. After saving, open repository **Members** and [assign the role](/docs/repositories/members/). Creating a definition alone grants no access.
4. Check both the member's space identity and direct role. A lower direct role leaves inherited management privileges intact. See [Roles and permissions](/docs/repositories/roles/).

## Combine space permissions

Start with **Read space**. You can add member management, repository creation, and webhook management separately. Reading a space grants no automatic access to all files. Review the scope carefully because webhook managers can access event data, configure secrets, and block operations.

Managing members and granting roles are separate actions. If Member already includes repository creation or webhook management, member management alone may be insufficient to invite or remove Members. Check the delegation notice. Ordinary roles cannot grant powers reserved for fixed identities.

## Let project leads create repositories

For leads who need to create projects without inviting users or accessing webhook secrets, define a local space role to limit the effect.

1. In **Custom roles**, choose **New custom space role**. Enter `Project lead` in **Role name**.
2. Keep **Read space** and enable **Create repositories**. Leave **Manage members** and **Manage webhooks** off.
3. Choose **Save role**. Have an authorized manager assign it in the space member list.
4. Ask the lead to check the creation option in **Repositories**. Creators own their new repositories. Existing projects retain their own access controls.

<figure>

![Project lead permissions in the site-wide role form](../../../../src/assets/screenshots/admin.role-form.png)

<figcaption>This example uses the Admin Panel. Start in space settings to limit the role to one space.</figcaption>
</figure>

### Repository permission dependencies

**Push protected branches** allows pushes to protected branches. **Manage branch protection** allows changing protection. Both automatically select the required write access. Grant protection management only when needed.

If a permission is locked, look for selected permissions that require it. Remove those dependencies before removing write access, then review what remains.

## Edit or delete roles

Review affected users, shared sources, and invitations that might expire. Regenerate invalid links. Reassign members before deleting a referenced role. Built-in space roles cannot be deleted. On a version conflict, reload the definition before editing.

### Check the impact first

A definition can serve many repositories. Renaming preserves its identity and assignments. Permission changes affect everyone using it. For one project's exception, create a local role and reassign members individually.

When editing the site-wide Member role, review affected management roles, sources, and invitation counts. Adding creation rights can prevent managers without those rights from inviting Members. Confirm who will take over before saving and replacing invalid links.
