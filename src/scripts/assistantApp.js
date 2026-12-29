import { assistantFlow } from '../data/assistantFlow.js';

const flow = assistantFlow;
const baseTitle = document.title;

const els = {
  trail: document.getElementById('flow-trail'),
  back: document.getElementById('flow-back'),
  reset: document.getElementById('flow-reset'),
  icon: document.querySelector('.stage-icon i'),
  title: document.getElementById('flow-title'),
  lead: document.getElementById('flow-lead'),
  options: document.getElementById('flow-options'),
  result: document.getElementById('flow-result'),
  memo: document.getElementById('flow-memo'),
  status: document.getElementById('flow-status'),
};

let path = ['start'];
let copyTimer = 0;

const hasNode = (id) => Object.prototype.hasOwnProperty.call(flow, id);

function normalizePath(candidate) {
  if (!Array.isArray(candidate)) return ['start'];
  const ids = candidate
    .slice(1)
    .filter((id) => typeof id === 'string' && id !== 'start' && hasNode(id));
  return ['start', ...ids.slice(0, 30)];
}

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return ['start'];
  const ids = raw
    .split('/')
    .map((id) => {
      try {
        return decodeURIComponent(id);
      } catch {
        return id;
      }
    })
    .filter((id) => id !== 'start' && hasNode(id));
  return ['start', ...ids.slice(0, 30)];
}

function samePath(a, b) {
  return a.length === b.length && a.every((id, index) => id === b[index]);
}

function hashFor(targetPath) {
  if (targetPath.length <= 1) return '';
  return `#/${targetPath.slice(1).join('/')}`;
}

function urlFor(targetPath) {
  return `${window.location.pathname}${window.location.search}${hashFor(targetPath)}`;
}

function currentPathFromLocation(state) {
  if (state && Array.isArray(state.path)) return normalizePath(state.path);
  return parseHash();
}

function announce(message) {
  if (els.status) els.status.textContent = message;
}

function iconElement(icon, className) {
  const iconEl = document.createElement('i');
  iconEl.className = `bx ${icon}${className ? ` ${className}` : ''}`;
  iconEl.setAttribute('aria-hidden', 'true');
  return iconEl;
}

function buildTrail() {
  els.trail.replaceChildren();
  path.forEach((id, index) => {
    const node = flow[id];
    const item = document.createElement('li');
    const isCurrent = index === path.length - 1;
    const chip = document.createElement(isCurrent ? 'span' : 'button');

    chip.className = `trail-chip${isCurrent ? ' is-current' : ''}`;
    if (isCurrent) {
      chip.setAttribute('aria-current', 'step');
    } else {
      chip.type = 'button';
      chip.dataset.index = String(index);
      chip.setAttribute('aria-label', `返回步驟 ${index + 1}：${node.trail}`);
    }

    const dot = document.createElement('span');
    dot.className = 'trail-chip__dot';
    dot.setAttribute('aria-hidden', 'true');
    dot.textContent = String(index + 1);

    const label = document.createElement('span');
    label.className = 'trail-chip__label';
    label.textContent = node.trail;

    chip.append(dot, label);
    item.append(chip);
    els.trail.append(item);
  });
}

function buildOptions(node) {
  els.options.replaceChildren();

  if (node.terminal || !Array.isArray(node.options)) {
    els.options.hidden = true;
    return;
  }

  els.options.hidden = false;
  els.options.classList.toggle('flow-options--root', path.length === 1);

  for (const option of node.options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'flow-option';
    button.dataset.next = option.next;

    const iconWrap = document.createElement('span');
    iconWrap.className = 'flow-option__icon';
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.append(iconElement(option.icon));

    const text = document.createElement('span');
    text.className = 'flow-option__text';

    const label = document.createElement('span');
    label.className = 'flow-option__label';
    label.textContent = option.label;
    text.append(label);

    if (option.hint) {
      const hint = document.createElement('span');
      hint.className = 'flow-option__hint';
      hint.textContent = option.hint;
      text.append(hint);
    }

    const arrow = document.createElement('i');
    arrow.className = 'bx bx-chevron-right flow-option__arrow';
    arrow.setAttribute('aria-hidden', 'true');

    button.append(iconWrap, text, arrow);
    els.options.append(button);
  }
}

function externalAction(options) {
  const { href, label, icon, className, newTab = true } = options;
  const link = document.createElement('a');
  link.className = className;
  link.href = href;

  if (newTab) {
    link.target = '_blank';
    link.rel = 'noopener';
  }

  if (icon) link.append(iconElement(icon));

  const text = document.createElement('span');
  text.textContent = label;
  link.append(text);

  if (newTab) {
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = '（另開新視窗）';
    link.append(sr);
  }

  return link;
}

function buildResult(node) {
  els.result.replaceChildren();

  if (!node.terminal) {
    els.result.hidden = true;
    return;
  }

  els.result.hidden = false;

  const card = document.createElement('div');
  card.className = `result-card result-card--${node.terminal}`;

  const message = document.createElement('p');
  message.className = 'result-message';
  message.textContent = node.message;
  card.append(message);

  if (node.highlight) {
    const highlight = document.createElement('p');
    highlight.className = 'result-highlight';
    highlight.textContent = node.highlight;
    card.append(highlight);
  }

  const actions = document.createElement('div');
  actions.className = 'result-actions';

  if (node.terminal === 'solved') {
    actions.append(
      externalAction({
        href: './index.html',
        label: '回到技術支援首頁',
        icon: 'bx-home',
        className: 'btn btn--primary',
        newTab: false,
      }),
      externalAction({
        href: './category_Study123.html',
        label: '再看一次完整設定流程',
        icon: 'bx-cog',
        className: 'btn btn--glass',
        newTab: false,
      })
    );
  } else {
    actions.append(
      externalAction({
        href: node.lineUrl,
        label: '加入官方 LINE@',
        icon: 'bx-message-dots',
        className: 'btn btn--primary',
        newTab: true,
      })
    );

    const copyButton = document.createElement('button');
    copyButton.id = 'copy-summary';
    copyButton.type = 'button';
    copyButton.className = 'btn btn--glass';
    copyButton.append(iconElement('bx-copy'));

    const copyLabel = document.createElement('span');
    copyLabel.textContent = '複製問題摘要';
    copyButton.append(copyLabel);

    copyButton.addEventListener('click', () => copySummary(copyButton, copyLabel));
    actions.append(copyButton);

    actions.append(
      externalAction({
        href: './index.html',
        label: '回到技術支援首頁',
        icon: 'bx-home',
        className: 'btn btn--ghost',
        newTab: false,
      })
    );
  }

  card.append(actions);
  els.result.append(card);
}

function buildMemo(node) {
  els.memo.replaceChildren();
  const note = node.note;

  if (!note) return;

  els.memo.append(iconElement('bx-info-circle'));

  if (note.text) {
    const text = document.createElement('span');
    text.className = 'flow-memo__text';
    text.textContent = note.text;
    els.memo.append(text);
  }

  for (const link of note.links || []) {
    const anchor = document.createElement('a');
    anchor.className = 'memo-link';
    anchor.href = link.href;

    if (link.newTab !== false) {
      anchor.target = '_blank';
      anchor.rel = 'noopener';
    }

    const label = document.createElement('span');
    label.textContent = link.label;
    anchor.append(label);

    if (link.newTab !== false) {
      anchor.append(iconElement('bx-link-external'));
      const sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = '（另開新視窗）';
      anchor.append(sr);
    } else {
      anchor.append(iconElement('bx-right-arrow-alt'));
    }

    els.memo.append(anchor);
  }
}

function render({ focus = false } = {}) {
  const node = flow[path[path.length - 1]] || flow.start;

  buildTrail();

  if (els.back) els.back.hidden = path.length <= 1;

  if (els.icon) els.icon.className = `bx ${node.icon}`;
  els.title.textContent = node.title;

  if (node.lead) {
    els.lead.textContent = node.lead;
    els.lead.hidden = false;
  } else {
    els.lead.textContent = '';
    els.lead.hidden = true;
  }

  buildOptions(node);
  buildResult(node);
  buildMemo(node);

  document.title = path.length > 1 ? `${node.title}｜愛學館資訊助手` : baseTitle;

  if (focus) {
    els.title.focus();
  }
}

function goNext(nextId) {
  if (!hasNode(nextId)) return;
  path = normalizePath([...path, nextId]);
  window.history.pushState({ path }, '', urlFor(path));
  render({ focus: true });
  announce(`已進入：${flow[nextId].title}`);
}

function goBack() {
  if (path.length <= 1) return;

  if (window.history.state && window.history.state.base) {
    path = path.slice(0, -1);
    window.history.replaceState({ path, base: true }, '', urlFor(path));
    render({ focus: true });
    announce(`已返回：${flow[path[path.length - 1]].title}`);
    return;
  }

  window.history.back();
}

function goToTrail(index) {
  if (!Number.isInteger(index) || index < 0 || index >= path.length - 1) return;
  path = path.slice(0, index + 1);
  window.history.pushState({ path }, '', urlFor(path));
  render({ focus: true });
  announce(`已返回：${flow[path[path.length - 1]].title}`);
}

function reset() {
  path = ['start'];
  window.history.pushState({ path }, '', urlFor(path));
  render({ focus: true });
  announce('已重新開始');
}

function buildSummary() {
  const lines = ['愛學館資訊助手 — 問題摘要'];

  for (let index = 0; index < path.length - 1; index += 1) {
    const node = flow[path[index]];
    const nextId = path[index + 1];
    const option = (node.options || []).find((item) => item.next === nextId);
    if (option) {
      const answer = option.hint ? `${option.label}（${option.hint}）` : option.label;
      lines.push(`・${node.title}：${answer}`);
    }
  }

  const last = flow[path[path.length - 1]];
  lines.push(`目前結果：${last.title}${last.message ? `（${last.message}）` : ''}`);
  lines.push(`頁面：${window.location.href}`);

  return lines.join('\n');
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // 繼續嘗試備援方式
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '0';
    textarea.style.opacity = '0';
    document.body.append(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

async function copySummary(button, label) {
  const ok = await copyToClipboard(buildSummary());
  window.clearTimeout(copyTimer);

  if (!ok) {
    announce('複製失敗，請手動選取文字');
    return;
  }

  const icon = button.querySelector('i');
  if (icon) icon.className = 'bx bx-check';
  label.textContent = '已複製問題摘要';
  announce('已複製問題摘要');

  copyTimer = window.setTimeout(() => {
    if (!button.isConnected) return;
    if (icon) icon.className = 'bx bx-copy';
    label.textContent = '複製問題摘要';
  }, 2000);
}

function syncFromLocation(state) {
  const next = currentPathFromLocation(state);
  if (samePath(next, path)) return;
  path = next;
  render({ focus: true });
}

if (els.trail && els.title && els.options && els.result && els.memo) {
  path = parseHash();
  window.history.replaceState({ path, base: true }, '', window.location.href);

  els.options.addEventListener('click', (event) => {
    const button = event.target.closest('.flow-option');
    if (!button || !els.options.contains(button)) return;
    goNext(button.dataset.next);
  });

  els.trail.addEventListener('click', (event) => {
    const chip = event.target.closest('button.trail-chip');
    if (!chip || !els.trail.contains(chip)) return;
    goToTrail(Number(chip.dataset.index));
  });

  if (els.back) els.back.addEventListener('click', goBack);
  if (els.reset) els.reset.addEventListener('click', reset);

  window.addEventListener('popstate', (event) => syncFromLocation(event.state));
  window.addEventListener('hashchange', () => syncFromLocation(window.history.state));

  render({ focus: false });
}
