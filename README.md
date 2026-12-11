# Azure DevOps userscripts

Small [Tampermonkey](https://www.tampermonkey.net/) userscripts that make reviewing pull requests in Azure DevOps more comfortable.

| Script | What it does | Source | Install |
|---|---|---|---|
| [PR diff word wrap](#pr-diff-word-wrap) | Wraps long lines in PR diffs, so you don't have to scroll horizontally. | [ado-pr-word-wrap.user.js](ado-pr-word-wrap.user.js) | [Install](https://raw.githubusercontent.com/ywolff/azure-devops-userscripts/main/ado-pr-word-wrap.user.js) |
| [PR diff syntax highlighting](#pr-diff-syntax-highlighting) | Adds syntax highlighting to the "All Changes" view of PRs. | [ado-pr-syntax-highlight.user.js](ado-pr-syntax-highlight.user.js) | [Install](https://raw.githubusercontent.com/ywolff/azure-devops-userscripts/main/ado-pr-syntax-highlight.user.js) |
| [PR commit navigation](#pr-commit-navigation) | Goes through a PR's commits one by one with **n** and **p**. | [ado-pr-commit-navigation.user.js](ado-pr-commit-navigation.user.js) | [Install](https://raw.githubusercontent.com/ywolff/azure-devops-userscripts/main/ado-pr-commit-navigation.user.js) |

## Installation

1. Install the Tampermonkey extension for [Chrome](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo), [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) or [Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/). In recent Chrome and Edge versions, you may also need to enable **Allow User Scripts** in the extension's details page. Tampermonkey shows instructions if needed.
2. Click an **Install** link above. Tampermonkey shows the script's code and the sites it runs on. Click **Install**.
3. If you already have pull requests open, reload them.

### Updates

Tampermonkey checks for new versions once a day. You can choose how they're installed:

- **Automatically (default).** Tampermonkey installs new versions on its own.
- **After your approval (recommended).** In the Tampermonkey dashboard, open **Settings**, then in **Userscript Update**, uncheck **Automatic installation**. Tampermonkey then notifies you of each new version and installs it only when you click the notification. It doesn't show the details of the changes before installing: to review them first, check the script's history in this repository (click the script's **Source** link, then **History**). This setting applies to all your scripts.
- **Never.** This can be set for each script separately: in the Tampermonkey dashboard, open the script, then in its **Settings** tab, under **Updates**, uncheck **Check for updates**. You won't get fixes, for example when an Azure DevOps update breaks a script, unless you reinstall it.

If you edit a script directly in Tampermonkey, it stops being updated automatically, and updating it manually replaces your changes. To keep getting updates, contribute your change here instead.

## PR diff word wrap

Wraps long lines in PR diffs. This is especially useful for Markdown, where a whole paragraph is often on a single line.

- Works in the "All Changes" view, inline or side-by-side (both sides stay aligned), in the single-file view, and when viewing a file in the repository.
- **Alt+Z** turns wrapping on or off, like in VS Code. The shortcut is ignored while you're typing in a text field, such as a comment box.

## PR diff syntax highlighting

Adds syntax highlighting to the "All Changes" view of pull requests, following the light or dark Azure DevOps theme. (The single-file view is already highlighted by Azure DevOps.)

This script is a port of the [Syntax Highlighter for Azure DevOps](https://chromewebstore.google.com/detail/syntax-highlighter-for-az/lclohacjbfchomeeopaffkedfnbjicdn) extension by [ckob](https://github.com/ckob) ([source code](https://github.com/ckob/ado-syntax-highlighter)). Thanks to its author! What this script changes:

- **Runs in Tampermonkey.** Tampermonkey is widely used and you may already have it, so there's no need to add a separate extension with few users and access to your Azure DevOps pages. Tampermonkey also lets you decide when each update is installed (see [Confidentiality and security](#confidentiality-and-security)), which Chrome and Edge don't allow for regular extensions.
- **Lighter.** The extension always loads all of Prism's ~300 languages, on every Azure DevOps page. This script loads a selection of about 70 common languages: about 3.5× less code and an 8× faster startup.

### Supported languages

The loaded languages are the [`@require` lines](ado-pr-syntax-highlight.user.js#L16-L93) at the top of the script. Files are matched by extension ([`EXT_MAP`](ado-pr-syntax-highlight.user.js#L152-L182)) or by full name ([`NAME_MAP`](ado-pr-syntax-highlight.user.js#L135-L149), for example `Dockerfile`).

### Adding a language

Open an issue or a pull request, so everyone benefits. To add one yourself:

1. Find the language's id in [Prism's list](https://prismjs.com/#supported-languages), and check its dependencies in [`components.json`](https://github.com/PrismJS/prism/blob/v1.30.0/components.json) (the `require` field).
2. Compute the SHA-256 of its file:
   ```bash
   curl -sL https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-apex.min.js | sha256sum
   ```
   On Windows (PowerShell):
   ```powershell
   $f = "$env:TEMP\prism-apex.min.js"
   Invoke-WebRequest https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-apex.min.js -OutFile $f
   (Get-FileHash $f -Algorithm SHA256).Hash.ToLower()
   ```
3. Add a `@require` line **after** the languages it depends on and **before** the `keep-markup` line:
   ```js
   // @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-apex.min.js#sha256=<hash>
   ```
4. Map its file extensions in `EXT_MAP` (for example `cls: 'apex'`).
5. Increase `@version`.

To highlight a file type with a language that's already loaded (for example `*.conf` files as INI), add it to `CONFIG.customPatterns` at the top of the script.

## PR commit navigation

Lets you go through a pull request's commits one by one with the keyboard.

- Open a commit of the pull request, for example from its **Commits** tab. Press **n** for the next (newer) commit and **p** for the previous (older) one.
- On these commit pages, **p** replaces the Azure DevOps "Projects and teams" default shortcut. It keeps working everywhere else, and **c** then **p** (Create pull request) still works. The new **n** and **p** shortcuts are also listed in the Azure DevOps keyboard shortcuts panel (**?**).
- The script asks Azure DevOps which pull request the commit belongs to, based on the branch in the commit's URL, then reads the pull request's commits. It works from any commit link that includes its branch, which Azure DevOps links do.

## Confidentiality and security

- **No network access outside Azure DevOps.** The scripts send nothing anywhere. The only requests come from the PR commit navigation script, when you press **n** or **p** on a commit page: it reads the pull request's commits from the Azure DevOps API, read-only, with your browser session.
- **Reviewable code.** Each script is a single readable file. You can review it before installing it, and review each change in this repository's history before installing an update (see [Updates](#updates)).
- **Pinned dependencies.** The only code that isn't in the scripts is [Prism](https://prismjs.com) 1.30.0, which the syntax highlighting script loads from the official npm package, through jsDelivr. Each file is checked against a SHA-256 hash written in the script. Tampermonkey downloads them once, at install or update time, and refuses to run the script if their content doesn't match.

## Limitations

These scripts rely on the internal structure of Azure DevOps pages. A future Azure DevOps update may break them. In that case, they simply stop doing anything and the page works as usual. Please open an issue.

## License

[MIT](LICENSE)
