---
title: "Open your first project from the dashboard"
description: "Sign up, find a team repository, or start a project of your own."
---

A LoreBox repository keeps code, scenes, textures, and their history together. If your team already sent you an invitation, [accept it](/docs/spaces/invitations/) with the account you plan to use. You can work in the existing repository.

## Choose a starting point

|What you have|Next step|How to check|
|---|---|---|
|A space invitation|Open it with your team account and join the space.|Find yourself under **Members**.|
|A repository link|Sign in, follow the link, and check the path.|**Files** shows branches and files or an empty repository message.|
|A local project without version control|Decide who should own it and create an empty repository.|Check your personal or space repository list.|
|An installed Lore client|Copy the clone URL and authorize the client.|Open the project and read its revision history.|

In `studio/Horizon`, `studio` is the namespace and `Horizon` is the short repository name. The space can display as LoreBox Studio while its path remains `studio`. Include the full path and your username when requesting access.

## Sign up and sign in

1. Open your team's LoreBox site. Enter your username and password under **Sign in**. To create an account, choose **Register** on the welcome page or **Sign up** on the sign-in page. The **Terms of Service** and **Privacy Policy** links at the bottom of the sign-in and registration pages open in new tabs.
2. Choose a username of 5–30 characters starting with a lowercase English letter. Use lowercase letters, digits, and underscores, as in `river_07`. Nicknames can repeat. Use your username to sign in.
3. Enter a case-sensitive password of 6–30 characters without whitespace. Enter it again to confirm. If the site requires email verification, request a code and enter it.
4. Check the account in the sidebar. If you already use a third-party provider, see [Link an existing account](/docs/account/security/) to avoid creating a duplicate.

## Pick up where you left off

Open **My recent repositories**. Select a commit in the activity feed to open that revision or a comment to return to the discussion. The feed reflects current permissions. Check your membership if older activity disappears.

<figure>

![Recent repositories and the dashboard activity feed](../../../../src/assets/screenshots/dashboard.overview.png)

<figcaption>Check the owner before opening a repository. Activity links take you straight to a change.</figcaption>
</figure>

Open **Inbox** in the dashboard sidebar to see replies and mentions. To follow a specific directory or discussion, see [Watch project changes and manage your inbox](/docs/versions/notifications/).

## Clone the project

1. [Create a personal repository](/docs/repositories/create/) if you need one. For a team project, open **Repositories** in the space.
2. In **Files**, check the path, such as `studio/Horizon`. Choose **Copy clone URL**. If several endpoints appear, choose one reachable from your network.
3. Paste the URL into the Lore client's clone dialog. Complete [device authorization](/docs/start/device/) if prompted. Compare your local branch and folders with the same branch on the site.

If the site opens but cloning fails, check the clone URL and ask an administrator to verify the [internal and client addresses](/docs/servers/register/).

## Check your copy before collaborating

Open **Files → Content** and ask a teammate to name a committed file. Compare the branch, revision number, and file path. If the file appears only online, check that both copies point to the same revision, then check the client's sync result.

A new account may have no recent projects or activity. Look under **Repositories** or **Spaces**. If the list stays empty after accepting an invitation, ask a manager to check your direct repository access.
