// ==UserScript==
// @name         Azure DevOps – PR diff word wrap
// @namespace    https://github.com/ywolff/azure-devops-userscripts
// @version      2.4.1
// @description  Soft-wraps long lines in Azure DevOps pull request diffs (“All Changes” view and single-file view). Toggle with Alt+Z (ignored while typing in a field). Only active on pages that show diffs (pull requests, commits, branch comparisons).
// @author       ywolff
// @license      MIT
// @homepageURL  https://github.com/ywolff/azure-devops-userscripts
// @supportURL   https://github.com/ywolff/azure-devops-userscripts/issues
// @updateURL    https://raw.githubusercontent.com/ywolff/azure-devops-userscripts/main/ado-pr-word-wrap.user.js
// @downloadURL  https://raw.githubusercontent.com/ywolff/azure-devops-userscripts/main/ado-pr-word-wrap.user.js
// @match        https://dev.azure.com/*
// @match        https://*.visualstudio.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const KEY = 'adoWordWrap';
  const CLS = 'ado-wrap-on';
  let enabled = localStorage.getItem(KEY) !== 'off';

  // Pages that show diffs: pull requests, commits and branch comparisons (same diff
  // component). Azure DevOps is a single-page app: the URL changes without a page load,
  // so this is checked each time rather than once.
  const isDiffPage = () => /\/(pullrequest\/\d+|commit\/[0-9a-f]{7,40}|branchcompare)/i.test(location.pathname);

  /* ---------- 1. "All Changes" view (HTML diff): CSS + row alignment ---------- */

  const css = `
    html.${CLS} .repos-summary-diff-container { overflow-x: hidden !important; }
    /* modified files: .repos-summary-diff-blocks; added files: an unnamed div */
    html.${CLS} .repos-summary-diff-container > div { display: table; width: 100% !important; }
    html.${CLS} .repos-summary-diff-container .repos-diff-contents-row > span:not(.repos-line-content) { white-space: nowrap; }
    html.${CLS} .repos-summary-diff-container .repos-line-content {
      white-space: pre-wrap !important;
      overflow-wrap: anywhere;
      width: 100%;
    }
  `;

  const addStyle = () => {
    if (document.getElementById('ado-wrap-style')) return;
    const s = document.createElement('style');
    s.id = 'ado-wrap-style';
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  };

  // In side-by-side mode each side is a separate table: give matching rows the
  // same height so left and right stay aligned once lines wrap.
  const align = () => {
    if (!isDiffPage()) return;
    document.querySelectorAll('.repos-summary-diff-splitter').forEach((sp) => {
      const b = sp.querySelectorAll('.repos-summary-diff-blocks');
      if (b.length !== 2) return;
      const L = [...b[0].children], R = [...b[1].children];
      L.concat(R).forEach((r) => { r.style.height = ''; });
      if (!enabled || L.length !== R.length) return;
      const hs = L.map((r, i) => Math.max(r.getBoundingClientRect().height, R[i].getBoundingClientRect().height));
      L.forEach((r, i) => {
        r.style.height = hs[i] + 'px';
        R[i].style.height = hs[i] + 'px';
      });
    });
  };

  let pending = null;
  const scheduleAlign = () => {
    if (pending || !isDiffPage()) return;
    pending = requestAnimationFrame(() => { pending = null; align(); });
  };

  const applyClass = () => document.documentElement.classList.toggle(CLS, enabled);

  /* ---------- 2. Single-file view (Monaco editor) ---------- */

  const editors = new Set();
  const applyEditor = (ed) => {
    try { ed.updateOptions({ wordWrap: enabled ? 'on' : 'off', wrappingIndent: 'same' }); } catch (e) {}
  };
  let hooked = false;
  const hookMonaco = () => {
    if (hooked) return true;
    const m = window.monaco;
    if (!m || !m.editor || !m.editor.onDidCreateEditor) return false;
    hooked = true;
    m.editor.onDidCreateEditor((ed) => {
      editors.add(ed);
      if (ed.onDidDispose) ed.onDidDispose(() => editors.delete(ed));
      // Leave Monaco editors elsewhere in Azure DevOps (file browser, pipeline YAML…) alone.
      setTimeout(() => { if (isDiffPage()) applyEditor(ed); }, 0);
    });
    return true;
  };
  // Monaco is loaded on demand. Hook it the moment Azure DevOps defines window.monaco:
  // the first editor can be created right after, and polling alone could miss it.
  if (!hookMonaco()) {
    try {
      let value;
      Object.defineProperty(window, 'monaco', {
        configurable: true,
        enumerable: true,
        get: () => value,
        set: (v) => {
          value = v;
          // Turn back into a plain property, then hook.
          Object.defineProperty(window, 'monaco', { configurable: true, enumerable: true, writable: true, value: v });
          hookMonaco();
        },
      });
    } catch (err) {}
    // Fallback, if the property could not be intercepted.
    const monacoTimer = setInterval(() => { if (hookMonaco()) clearInterval(monacoTimer); }, 200);
  }

  /* ---------- Start ---------- */

  const start = () => {
    addStyle();
    applyClass();
    new MutationObserver(scheduleAlign).observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', scheduleAlign);
    // The splitter between the file tree and the diff changes the width without a resize event.
    new ResizeObserver(scheduleAlign).observe(document.body);
    setInterval(scheduleAlign, 1500); // safety net
    scheduleAlign();
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);

  // Is the user typing somewhere? Then Alt+Z must reach the field: on macOS,
  // Option+Z types a character (e.g. "Ω").
  const NON_TEXT_INPUTS = ['checkbox', 'radio', 'button', 'submit', 'reset', 'range', 'color', 'file', 'image'];
  const isReadOnlyEditor = (ed) => {
    try {
      const RO = window.monaco && window.monaco.editor && window.monaco.editor.EditorOption
        && window.monaco.editor.EditorOption.readOnly;
      if (RO !== undefined && ed.getOption) return !!ed.getOption(RO);
      if (ed.getRawOptions) return !!ed.getRawOptions().readOnly;
    } catch (err) {}
    return false;
  };
  const isTyping = (t) => {
    if (!t || t.nodeType !== 1) return false;
    // Monaco always focuses a hidden textarea, even in the read-only diff view:
    // ask the editor itself whether it is read-only.
    if (t.closest('.monaco-editor')) {
      for (const ed of editors) {
        const dom = ed.getDomNode && ed.getDomNode();
        if (dom && dom.contains(t)) return !isReadOnlyEditor(ed);
      }
      return true; // unknown editor: assume it is editable
    }
    if (t.isContentEditable) return true;
    if (t.tagName === 'TEXTAREA' || t.tagName === 'SELECT') return !t.readOnly && !t.disabled;
    if (t.tagName === 'INPUT') return !NON_TEXT_INPUTS.includes((t.type || '').toLowerCase()) && !t.readOnly && !t.disabled;
    return false;
  };

  // Short message confirming the new state after Alt+Z.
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
    toastTimer = setTimeout(() => { toast.style.opacity = '0'; }, 1200);
  };

  // Alt+Z: toggle (same shortcut as VS Code), except while typing in a field.
  window.addEventListener('keydown', (e) => {
    if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyZ' && isDiffPage() && !isTyping(e.target)) {
      enabled = !enabled;
      localStorage.setItem(KEY, enabled ? 'on' : 'off');
      applyClass();
      align();
      editors.forEach(applyEditor);
      showToast('Word wrap: ' + (enabled ? 'on' : 'off'));
      e.preventDefault();
    }
  }, true);
})();
