// ==UserScript==
// @name         Azure DevOps – PR commit navigation
// @namespace    https://github.com/ywolff/azure-devops-userscripts
// @version      1.0
// @description  Go through a pull request's commits one by one: n for the next (newer) commit, p for the previous (older) one.
// @author       ywolff
// @license      MIT
// @homepageURL  https://github.com/ywolff/azure-devops-userscripts
// @supportURL   https://github.com/ywolff/azure-devops-userscripts/issues
// @updateURL    https://raw.githubusercontent.com/ywolff/azure-devops-userscripts/main/ado-pr-commit-navigation.user.js
// @downloadURL  https://raw.githubusercontent.com/ywolff/azure-devops-userscripts/main/ado-pr-commit-navigation.user.js
// @match        https://dev.azure.com/*
// @match        https://*.visualstudio.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

/*
 * How it works: on a commit page, n and p ask Azure DevOps which pull request has the
 * commit's branch (refName in the URL) as source branch, read that pull request's commits,
 * then open the next or previous one. See fetchJson below: these are the only network
 * requests, read-only GET requests to the Azure DevOps API of the current site, sent with
 * your browser session. On other pages, p keeps its Azure DevOps meaning ("Projects and
 * teams").
 */

(function () {
  'use strict';

  // ".../_git/<repo>/commit/<sha>"
  const COMMIT_PATH = /^(.*\/_git\/[^/]+)\/commit\/([0-9a-f]{40})\/?$/i;

  /* ---------- Azure DevOps API ---------- */

  // Read-only GET request to the current site, with the browser session. Only relative
  // paths are accepted, so requests can't go anywhere else than Azure DevOps.
  const fetchJson = async (path) => {
    if (!path.startsWith('/') || path.startsWith('//')) throw new Error('Unexpected URL');
    const response = await fetch(path, { method: 'GET', credentials: 'same-origin', headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Azure DevOps returned ' + response.status);
    return { body: await response.json(), next: response.headers.get('x-ms-continuationtoken') };
  };

  // Commits of a pull request, from oldest to newest.
  const getCommits = async (api, prId) => {
    const shas = [];
    const seenTokens = new Set();
    let token = '';
    do {
      const page = await fetchJson(api + '/pullRequests/' + prId + '/commits?api-version=7.1&$top=100'
        + (token ? '&continuationToken=' + encodeURIComponent(token) : ''));
      (Array.isArray(page.body.value) ? page.body.value : []).forEach((c) => {
        if (/^[0-9a-f]{40}$/i.test(c.commitId)) shas.push(c.commitId.toLowerCase());
      });
      token = page.next || '';
      if (seenTokens.has(token)) break;
      seenTokens.add(token);
    } while (token);
    // The API lists commits from newest to oldest, like the Commits tab.
    return shas.reverse();
  };

  // Commits of the pull request that contains this commit and whose source branch is
  // refName, preferring active pull requests, then the most recent ones.
  const findPrCommits = async (repoPath, refName, sha) => {
    const api = repoPath.replace(/\/_git\//, '/_apis/git/repositories/');
    const { body } = await fetchJson(api + '/pullrequests?api-version=7.1&searchCriteria.status=all'
      + '&searchCriteria.sourceRefName=' + encodeURIComponent(refName));
    const prs = (Array.isArray(body.value) ? body.value : [])
      .filter((pr) => /^\d+$/.test(String(pr.pullRequestId)))
      .sort((a, b) => (b.status === 'active') - (a.status === 'active') || b.pullRequestId - a.pullRequestId);
    for (const pr of prs) {
      const commits = await getCommits(api, pr.pullRequestId);
      if (commits.includes(sha)) return commits;
    }
    return null;
  };

  /* ---------- Keyboard shortcuts ---------- */

  const isTyping = (t) => !!(t && t.nodeType === 1 && (t.isContentEditable || t.closest(
    'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], .monaco-editor')));

  let toast = null, toastTimer = null;
  const showToast = (text) => {
    if (!toast) {
      toast = document.createElement('div');
      toast.setAttribute('role', 'status');
      toast.style.cssText = 'position:fixed;left:50%;bottom:32px;transform:translateX(-50%);z-index:2147483647;'
        + 'padding:6px 14px;border-radius:4px;background:rgba(0,0,0,0.8);color:#fff;font:13px/1.4 "Segoe UI",sans-serif;'
        + 'pointer-events:none;transition:opacity 0.2s;opacity:0;';
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.style.opacity = '1';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.style.opacity = '0'; }, 2500);
  };

  // Azure DevOps uses "c then p" for "Create pull request": a p typed right after a c is
  // left to Azure DevOps.
  let lastC = 0;
  let busy = false;

  // Listening on window during the capture phase lets the script handle n and p before
  // Azure DevOps, which uses p for "Projects and teams".
  window.addEventListener('keydown', (e) => {
    const afterC = Date.now() - lastC < 1500;
    lastC = e.key === 'c' ? Date.now() : 0;
    if ((e.key !== 'n' && e.key !== 'p') || (e.key === 'p' && afterC) || e.repeat || e.isComposing
      || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || isTyping(e.target)) return;
    const m = location.pathname.match(COMMIT_PATH);
    const refName = new URLSearchParams(location.search).get('refName');
    // Only on commit pages that tell which branch they come from.
    if (!m || !refName || !/^refs\/heads\//.test(refName)) return;

    e.preventDefault();
    e.stopImmediatePropagation();
    if (busy) return;
    busy = true;
    const repoPath = m[1];
    const sha = m[2].toLowerCase();
    const key = e.key;
    const startUrl = location.href;
    findPrCommits(repoPath, refName, sha)
      .then((commits) => {
        if (location.href !== startUrl) return;
        if (!commits) {
          showToast('No pull request found for this commit.');
          return;
        }
        const target = commits[commits.indexOf(sha) + (key === 'n' ? 1 : -1)];
        if (!target) {
          showToast(key === 'n' ? 'This is the newest commit of the pull request.' : 'This is the oldest commit of the pull request.');
          return;
        }
        location.assign(repoPath + '/commit/' + target + '?refName=' + encodeURIComponent(refName));
      })
      .catch((err) => showToast('PR commit navigation: ' + err.message))
      .finally(() => { busy = false; });
  }, true);

  /* ---------- Listing the shortcuts in Azure DevOps's "?" panel ---------- */

  const addShortcutsToHelp = () => {
    document.querySelectorAll('ul.keyboard-shortcuts-grouping').forEach((list) => {
      const panel = list.parentElement && list.parentElement.parentElement;
      if (!panel || panel.querySelector('[data-ado-commit-nav]')) return;
      const reference = panel.querySelector(':scope > div.flex-column');
      if (!reference) return;

      // Mention the exception on Azure DevOps's own "p" entry.
      panel.querySelectorAll('li.keyboard-shortcut-entry > span.flex-grow').forEach((label) => {
        if (label.textContent.trim() === 'Projects and teams') label.textContent += ' (except on pull request commits)';
      });

      const group = reference.cloneNode(false);
      group.setAttribute('data-ado-commit-nav', '');
      const title = document.createElement('div');
      title.className = 'title-s';
      title.textContent = 'Pull request commits (userscript)';
      const ul = document.createElement('ul');
      ul.className = list.className;
      [['Next (newer) commit', 'n'], ['Previous (older) commit', 'p']].forEach(([text, key]) => {
        const li = document.createElement('li');
        li.className = 'keyboard-shortcut-entry flex-row flex-center';
        const span = document.createElement('span');
        span.className = 'flex-grow';
        span.textContent = text;
        const combos = document.createElement('span');
        combos.className = 'keyboard-shortcut-combos flex-row flex-center rhythm-horizontal-8';
        const kbd = document.createElement('kbd');
        kbd.className = 'body-l';
        kbd.textContent = key;
        combos.appendChild(kbd);
        li.append(span, combos);
        ul.appendChild(li);
      });
      group.append(title, ul);
      panel.appendChild(group);
    });
  };

  let pending = false;
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    setTimeout(() => { pending = false; addShortcutsToHelp(); }, 300);
  }).observe(document.body, { childList: true, subtree: true });
})();
