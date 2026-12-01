const search = document.querySelector('#search');
const sort = document.querySelector('#sort');
const categories = document.querySelector('#categories');
const cards = document.querySelector('#cards');
const results = document.querySelector('#results');
const empty = document.querySelector('#empty');
const params = new URLSearchParams(location.search);
let category = params.get('category') || '';
search.value = params.get('q') || '';
sort.value = ['newest', 'oldest', 'name'].includes(params.get('sort')) ? params.get('sort') : 'newest';

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function makeCard(skill) {
  const article = element('article', 'skill-card');
  const top = element('div', 'card-top');
  top.append(element('span', 'card-category', skill.category), element('span', 'card-number', `NO. ${String(skill.episode).padStart(2, '0')}`));
  const link = element('a', 'card-title', skill.name);
  link.href = `./skills/${encodeURIComponent(skill.slug)}/`;
  const description = element('p', 'card-description', skill.summary);
  const bottom = element('div', 'card-bottom');
  const detail = element('a', 'card-detail', '查看详情 ↗');
  detail.href = link.href;
  bottom.append(element('time', 'card-date', skill.date), detail);
  article.append(top, link, description, bottom);
  return article;
}

function init(skills) {
  const counts = new Map();
  for (const skill of skills) counts.set(skill.category, (counts.get(skill.category) || 0) + 1);
  if (category && !counts.has(category)) category = '';

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const words = query.split(/\s+/).filter(Boolean);
    const filtered = skills.filter((skill) => (!category || skill.category === category) && words.every((word) => skill.searchText.includes(word)));
    filtered.sort((a, b) => sort.value === 'oldest' ? a.episode - b.episode :
      sort.value === 'name' ? a.name.localeCompare(b.name, 'zh-CN') : b.episode - a.episode);
    categories.replaceChildren();
    for (const [label, count] of [['', skills.length], ...counts]) {
      const button = element('button', `category-chip${category === label ? ' active' : ''}`, `${label || '全部'} ${count}`);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(category === label));
      button.addEventListener('click', () => { category = label; render(); });
      categories.append(button);
    }
    cards.replaceChildren(...filtered.map(makeCard));
    results.textContent = `显示 ${filtered.length} 个技能 / 共 ${skills.length} 个`;
    empty.hidden = filtered.length !== 0;
    const url = new URL(location.href);
    for (const [key, value] of [['q', search.value.trim()], ['category', category], ['sort', sort.value === 'newest' ? '' : sort.value]]) {
      if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
    }
    history.replaceState(null, '', url);
  }
  search.addEventListener('input', render);
  sort.addEventListener('change', render);
  document.querySelector('#reset').addEventListener('click', () => {
    search.value = ''; category = ''; sort.value = 'newest'; render(); search.focus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      event.preventDefault(); search.focus();
    }
  });
  render();
}

try {
  const response = await fetch('./skills.json');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  init(await response.json());
} catch (error) {
  console.error('加载技能目录失败:', error);
  results.textContent = '技能目录加载失败，请刷新页面重试。';
}
