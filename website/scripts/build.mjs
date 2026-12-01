import { readdir, readFile, mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { escapeHtml, latestXPost, parseSkill, renderMarkdown } from './content.mjs';
import { messages } from './i18n.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = 'https://iskills.top';

async function loadEntries(directory, lang) {
  let files;
  try {
    files = (await readdir(directory)).filter((file) => file.endsWith('.md')).sort();
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    files = [];
  }
  const entries = await Promise.all(files.map(async (file) => {
    const markdown = await readFile(join(directory, file), 'utf8');
    return { skill: parseSkill(markdown, file, lang), markdown };
  }));
  const episodes = new Set();
  for (const { skill } of entries) {
    if (episodes.has(skill.episode)) throw new Error(`${directory}: 重复的期数：${skill.episode}`);
    episodes.add(skill.episode);
  }
  return entries.sort((a, b) => b.skill.episode - a.skill.episode);
}

export function validatePairs(zh, en) {
  const chinese = new Map(zh.map((entry) => [entry.skill.episode, entry.skill]));
  const english = new Map(en.map((entry) => [entry.skill.episode, entry.skill]));
  const missingEn = [...chinese.keys()].filter((episode) => !english.has(episode)).sort((a, b) => a - b);
  const missingZh = [...english.keys()].filter((episode) => !chinese.has(episode)).sort((a, b) => a - b);
  if (missingEn.length || missingZh.length) {
    throw new Error(`中英文期数不一致：英文缺少期数 [${missingEn.join(', ')}]；中文缺少期数 [${missingZh.join(', ')}]`);
  }
  if (!zh.length) throw new Error('skills/ 和 skills-en/ 中没有 Markdown 文件');
  for (const [episode, skill] of chinese) {
    const other = english.get(episode);
    for (const key of ['slug', 'date', 'repository']) {
      if (skill[key] !== other[key]) throw new Error(`第 ${episode} 期中英文 ${key} 不一致：${skill[key]} / ${other[key]}`);
    }
  }
}

function seoLinks(enPath, zhPath, lang) {
  return `<link rel="canonical" href="${site}${lang === 'en' ? enPath : zhPath}">
  <link rel="alternate" hreflang="en" href="${site}${enPath}">
  <link rel="alternate" hreflang="zh" href="${site}${zhPath}">`;
}

function renderHome(template, lang, postId) {
  const values = { ...messages[lang], postId: postId ?? '', links: seoLinks('/', '/zh/', lang) };
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in values)) throw new Error(`Unknown template key: ${key}`);
    return key === 'links' ? values[key] : escapeHtml(values[key]);
  });
}

function renderDetail({ skill, markdown }, lang, postId, isSkillPost) {
  const m = messages[lang];
  const slug = encodeURIComponent(skill.slug);
  const home = lang === 'en' ? '../../' : '../../../zh/';
  const rootPath = lang === 'en' ? '../../' : '../../../';
  const other = lang === 'en' ? `../../zh/skills/${slug}/` : `../../../skills/${slug}/`;
  return `<!doctype html>
<html lang="${m.htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(skill.summary)}">
  <meta name="x-latest-post-id" content="${postId ?? ''}">
  <meta name="x-post-context" content="${isSkillPost ? 'skill' : 'latest'}">
  <title>${escapeHtml(skill.name)} · Top Skills Daily</title>
  ${seoLinks(`/skills/${slug}/`, `/zh/skills/${slug}/`, lang)}
  <link rel="stylesheet" href="${rootPath}styles.css">
  <link rel="stylesheet" href="${rootPath}x-updates.css">
  <script type="module" src="${rootPath}x-updates.js"></script>
</head>
<body>
  <header class="site-header"><div class="shell header-inner">
    <a class="brand" href="${home}"><span class="brand-mark">✳</span><span>TOP SKILLS <small>DAILY</small></span></a>
    <nav class="header-nav" aria-label="${m.navigation}"><a class="header-link" href="${home}">${m.headerBack}</a><a href="${other}" lang="${m.otherLang}" hreflang="${m.otherLang}">${m.switchLabel}</a></nav>
  </div></header>
  <main class="shell detail-layout">
    <div class="detail-top"><a href="${home}">${m.back}</a><span>ISSUE ${String(skill.episode).padStart(2, '0')} / ${escapeHtml(skill.date)}</span></div>
    <article class="markdown">${renderMarkdown(markdown)}</article>
    <div class="detail-bottom"><a class="button-dark" href="${home}">${m.detailExplore}</a></div>
  </main>
  <footer class="footer"><div class="shell footer-inner"><span>✳ TOP SKILLS DAILY</span><span>${m.footer}</span></div></footer>
</body>
</html>`;
}

export async function build({ zhDir = resolve(root, '../skills'), enDir = resolve(root, '../skills-en'), dist = join(root, 'dist') } = {}) {
  const [zh, en, template] = await Promise.all([
    loadEntries(zhDir, 'zh'), loadEntries(enDir, 'en'), readFile(join(root, 'src/index.html'), 'utf8'),
  ]);
  validatePairs(zh, en);
  const postId = latestXPost(zh);
  const postBySlug = new Map(zh.map((entry) => [entry.skill.slug, latestXPost([entry])]));
  if (!postId) console.warn('未找到 @ITopSkills 的帖子链接，X 浮窗将显示账号链接。');

  await rm(dist, { recursive: true, force: true });
  await mkdir(join(dist, 'zh'), { recursive: true });
  await Promise.all(['app.js', 'styles.css', 'x-updates.js', 'x-updates.css'].map((file) => cp(join(root, 'src', file), join(dist, file))));
  await Promise.all([
    writeFile(join(dist, 'index.html'), renderHome(template, 'en', postId)),
    writeFile(join(dist, 'zh/index.html'), renderHome(template, 'zh', postId)),
    writeFile(join(dist, 'skills.json'), JSON.stringify(en.map(({ skill }) => skill))),
    writeFile(join(dist, 'skills-zh.json'), JSON.stringify(zh.map(({ skill }) => skill))),
  ]);
  for (const [lang, entries] of [['en', en], ['zh', zh]]) {
    for (const entry of entries) {
      const directory = join(dist, ...(lang === 'zh' ? ['zh'] : []), 'skills', entry.skill.slug);
      await mkdir(directory, { recursive: true });
      const skillPostId = postBySlug.get(entry.skill.slug);
      await writeFile(join(directory, 'index.html'), renderDetail(entry, lang, skillPostId ?? postId, Boolean(skillPostId)));
    }
  }
  console.log(`构建完成：${en.length} 对 Skills → ${dist}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await build();
}
