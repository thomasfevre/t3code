# Project shortcuts for T3 Code

This custom desktop frontend adds a row of project icons and two switches to the sidebar. It was built and tested against T3 Code **0.1.16**.

- Click a project icon to show or hide its chats. You can keep several projects open. The folder icon toggles all other chats, including those without a project.
- Click **Working** or **Waiting** to hide that status. Click again to bring it back. The counts stay visible.
- Click a green dot to open an unread result or an orange dot to open a chat that woke from snooze.

## Try it on macOS or Linux

Check your desktop version in **About T3 Code**. Other versions may need a [rebase onto the matching release](docs/user/custom-frontends.md#keep-your-fork-up-to-date). Review the [changes](https://github.com/thomasfevre/t3code/pull/1/files) before trusting a custom frontend. It can access your chats and run commands with your desktop permissions.

1. Pick a parent directory for the T3 projects you want as shortcuts. For example, if you already have projects at `~/work/api` and `~/work/web`, use `$HOME/work`. Only direct children get icons. T3 reads existing projects, so add them in T3 first.
2. Install [Vite+](https://viteplus.dev/guide/) and run these commands. Change the path on the build line to your directory, without a trailing slash. For remote projects, use the absolute path on the remote machine.

   ```sh
   git clone --depth 1 --branch custom/lane-sidebar https://github.com/thomasfevre/t3code.git t3-sidebar
   cd t3-sidebar
   vp i
   cd apps/web
   VITE_LANES_ROOT="$HOME/work" vp build
   echo "$PWD/dist"
   ```

3. Save unsent work. In T3 Code, open **View → Use Custom Frontend…**, paste the folder printed above and select **Trust and Use**. The folder must be on the desktop machine.

If no icons appear, check that the path matches the parent of at least one project. Rebuild after changing the path. The path is embedded in the build, so keep your local `dist` folder private.

To switch back, choose **View → Restore Bundled Frontend**.
