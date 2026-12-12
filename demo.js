'use strict';

const lenses = Object.freeze({
  result: {
    label: 'OBSERVED DIFFERENCE',
    title: 'Three seconds faster in this sample.',
    summary: 'The median fell from 12 to 9 seconds. That is a difference between the two groups, not proof that the icons caused it.',
    source: 'results', line: '02',
  },
  design: {
    label: 'DESIGN LIMITATION',
    title: 'The groups and test days both changed.',
    summary: 'The study cannot separate the effect of the sign from differences between visitors or test days. A follow-up could randomly assign sign versions within the same days.',
    source: 'methods', line: '01',
  },
  gap: {
    label: 'OPEN QUESTION',
    title: 'Would the icons help in low light?',
    summary: 'The study never tested low light or another route. A follow-up could repeat the comparison at several junctions under both daylight and low-light conditions.',
    source: 'scope', line: '03',
  },
});
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const sourceParagraphs = Array.from(document.querySelectorAll('.source > p'));
const panel = document.getElementById('detail');
const evidenceLink = document.getElementById('evidence-link');

function activate(tab, { focus = false } = {}) {
  const lens = lenses[tab.dataset.lens];
  if (!lens) return;
  for (const item of tabs) {
    item.setAttribute('aria-selected', item === tab ? 'true' : 'false');
    item.tabIndex = item === tab ? 0 : -1;
  }
  panel.setAttribute('aria-labelledby', tab.id);
  document.getElementById('detail-label').textContent = lens.label;
  document.getElementById('detail-title').textContent = lens.title;
  document.getElementById('detail-summary').textContent = lens.summary;
  evidenceLink.firstChild.textContent = `See source excerpt ${lens.line} `;
  evidenceLink.hash = lens.source;
  for (const paragraph of sourceParagraphs) paragraph.classList.toggle('current-source', paragraph.id === lens.source);
  if (focus) tab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activate(tab));
  tab.addEventListener('keydown', (event) => {
    const keyTargets = {
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(keyTargets, event.key)) return;
    event.preventDefault();
    activate(tabs[keyTargets[event.key]], { focus: true });
  });
});
evidenceLink.addEventListener('click', () => {
  const target = document.getElementById(evidenceLink.hash.slice(1));
  if (target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
});
activate(tabs[0]);
