import { readdir, readFile, mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { escapeHtml, parseSkill, renderMarkdown } from './content.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, '../skills');
const dist = join(root, 'dist');
const files = (await readdir(source)).filter((file) => file.endsWith('.md')).sort();
if (!files.length) throw new Error('skills/ 中没有 Markdown 文件');

const entries = await Promise.all(files.map(async (file) => {
  const markdown = await readFile(join(source, file), 'utf8');
  return { skill: parseSkill(markdown, file), markdown };
}));
const episodes = new Set();
for (const { skill } of entries) {
  if (episodes.has(skill.episode)) throw new Error(`重复的期数：${skill.episode}`);
  episodes.add(skill.episode);
}
entries.sort((a, b) => b.skill.episode - a.skill.episode);

await rm(dist, { recursive: true, force: true });
await mkdir(join(dist, 'skills'), { recursive: true });
await cp(join(root, 'src'), dist, { recursive: true });
await writeFile(join(dist, 'skills.json'), JSON.stringify(entries.map(({ skill }) => skill)));

for (const { skill, markdown } of entries) {
  const directory = join(dist, 'skills', skill.slug);
  await mkdir(directory, { recursive: true });
  const title = escapeHtml(skill.name);
  const description = escapeHtml(skill.summary);
  const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${description}">
  <title>${title} · Top Skills Daily</title>
  <link rel="stylesheet" href="../../styles.css">
</head>
<body>
  <header class="site-header"><div class="shell header-inner">
    <a class="brand" href="../../"><span class="brand-mark">✳</span><span>TOP SKILLS <small>DAILY</small></span></a>
    <a class="header-link" href="../../">← 返回技能目录</a>
  </div></header>
  <main class="shell detail-layout">
    <div class="detail-top"><a href="../../">← 所有推荐</a><span>ISSUE ${String(skill.episode).padStart(2, '0')} / ${escapeHtml(skill.date)}</span></div>
    <article class="markdown">${renderMarkdown(markdown)}</article>
    <div class="detail-bottom"><a class="button-dark" href="../../">探索更多 Skills ↗</a></div>
  </main>
  <footer class="footer"><div class="shell footer-inner"><span>✳ TOP SKILLS DAILY</span><span>每天发现一个好技能。</span></div></footer>
</body>
</html>`;
  await writeFile(join(directory, 'index.html'), html);
}
console.log(`构建完成：${entries.length} 个 Skills → ${dist}`);
