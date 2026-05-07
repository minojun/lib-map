const TAG_COLORS = {
  Vision:       { bg: '#1e3a5f', text: '#60a5fa' },
  Camera:       { bg: '#1e3a5f', text: '#60a5fa' },
  Image:        { bg: '#1e3a5f', text: '#60a5fa' },
  Face:         { bg: '#1e3a5f', text: '#60a5fa' },
  AI:           { bg: '#3b1f4e', text: '#c084fc' },
  ML:           { bg: '#3b1f4e', text: '#c084fc' },
  'Deep Learning': { bg: '#3b1f4e', text: '#c084fc' },
  Gesture:      { bg: '#3b1f4e', text: '#c084fc' },
  Audio:        { bg: '#2d1f4e', text: '#a78bfa' },
  Music:        { bg: '#2d1f4e', text: '#a78bfa' },
  Game:         { bg: '#3d2a00', text: '#fbbf24' },
  '2D':         { bg: '#3d2a00', text: '#fbbf24' },
  Physics:      { bg: '#3d2a00', text: '#fbbf24' },
  '3D':         { bg: '#0d3322', text: '#34d399' },
  Graphics:     { bg: '#0d3322', text: '#34d399' },
  WebGL:        { bg: '#0d3322', text: '#34d399' },
  Creative:     { bg: '#3d0f2d', text: '#f472b6' },
  Drawing:      { bg: '#3d0f2d', text: '#f472b6' },
  Animation:    { bg: '#3d0f2d', text: '#f472b6' },
  UI:           { bg: '#3d0f2d', text: '#f472b6' },
  Data:         { bg: '#0d2e3d', text: '#22d3ee' },
  Visualization:{ bg: '#0d2e3d', text: '#22d3ee' },
  Chart:        { bg: '#0d2e3d', text: '#22d3ee' },
  Realtime:     { bg: '#1a3020', text: '#4ade80' },
  Multiplayer:  { bg: '#1a3020', text: '#4ade80' },
  Network:      { bg: '#1a3020', text: '#4ade80' },
  Desktop:      { bg: '#2e2a1e', text: '#fcd34d' },
  App:          { bg: '#2e2a1e', text: '#fcd34d' },
  Utility:      { bg: '#2e2a1e', text: '#fcd34d' },
};

const DEFAULT_COLOR = { bg: '#1f2233', text: '#94a3b8' };

function getTagColor(tag) {
  return TAG_COLORS[tag] || DEFAULT_COLOR;
}

function getAccentColor(tags) {
  const c = getTagColor(tags[0]);
  return c.text;
}

let allLibraries = [];
let activeTag = null;
let searchQuery = '';

function init() {
  allLibraries = LIBRARIES;
  buildTagFilter();
  renderCards();
}

function buildTagFilter() {
  const tagSet = new Set();
  allLibraries.forEach(lib => lib.tags.forEach(t => tagSet.add(t)));
  const tags = [...tagSet].sort();

  const container = document.getElementById('tag-filter');
  container.innerHTML = '';

  const allBtn = document.createElement('button');
  allBtn.className = 'tag-btn active';
  allBtn.textContent = 'すべて';
  allBtn.dataset.tag = '';
  allBtn.addEventListener('click', () => setTag(null, allBtn));
  container.appendChild(allBtn);

  tags.forEach(tag => {
    const btn = document.createElement('button');
    btn.className = 'tag-btn';
    btn.textContent = tag;
    btn.dataset.tag = tag;
    const c = getTagColor(tag);
    btn.style.setProperty('--tag-color', c.text);
    btn.addEventListener('click', () => setTag(tag, btn));
    container.appendChild(btn);
  });
}

function setTag(tag, btn) {
  activeTag = tag;
  document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCards();
}

function renderCards() {
  const grid = document.getElementById('card-grid');
  const empty = document.getElementById('empty-state');
  const countEl = document.getElementById('count');

  const filtered = allLibraries.filter(lib => {
    const matchTag = !activeTag || lib.tags.includes(activeTag);
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      lib.name.toLowerCase().includes(q) ||
      lib.tagline.toLowerCase().includes(q) ||
      lib.tags.some(t => t.toLowerCase().includes(q)) ||
      lib.can_build.some(c => c.toLowerCase().includes(q));
    return matchTag && matchSearch;
  });

  grid.innerHTML = '';

  filtered.forEach(lib => {
    grid.appendChild(createCard(lib));
  });

  countEl.textContent = `${filtered.length} 件`;
  empty.classList.toggle('visible', filtered.length === 0);
}

function createCard(lib) {
  const accent = getAccentColor(lib.tags);
  const card = document.createElement('div');
  card.className = 'card';

  const accentBar = document.createElement('div');
  accentBar.className = 'card-accent';
  accentBar.style.background = `linear-gradient(90deg, ${accent}, transparent)`;

  const body = document.createElement('div');
  body.className = 'card-body';

  const name = document.createElement('div');
  name.className = 'card-name';
  name.textContent = lib.name;

  const tagline = document.createElement('div');
  tagline.className = 'card-tagline';
  tagline.textContent = lib.tagline;

  const langs = document.createElement('div');
  langs.className = 'card-langs';
  lib.languages.forEach(l => {
    const badge = document.createElement('span');
    badge.className = 'lang-badge';
    badge.textContent = l;
    langs.appendChild(badge);
  });

  const tags = document.createElement('div');
  tags.className = 'card-tags';
  lib.tags.forEach(t => {
    const pill = document.createElement('span');
    pill.className = 'card-tag';
    const c = getTagColor(t);
    pill.style.background = c.bg;
    pill.style.color = c.text;
    pill.textContent = t;
    pill.title = `「${t}」で絞り込む`;
    pill.addEventListener('click', () => {
      const btn = document.querySelector(`.tag-btn[data-tag="${t}"]`);
      if (btn) setTag(t, btn);
    });
    tags.appendChild(pill);
  });

  const canBuildTitle = document.createElement('div');
  canBuildTitle.className = 'can-build-title';
  canBuildTitle.textContent = 'これで作れるもの';

  const list = document.createElement('ul');
  list.className = 'can-build-list';
  lib.can_build.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });

  const link = document.createElement('a');
  link.className = 'card-link';
  link.href = lib.link;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.innerHTML = '公式サイト ↗';

  body.append(name, tagline, langs, tags, canBuildTitle, list, link);
  card.append(accentBar, body);
  return card;
}

document.getElementById('search').addEventListener('input', e => {
  searchQuery = e.target.value;
  renderCards();
});

init();
