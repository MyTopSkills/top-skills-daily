import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { latestXPost, parseSkill, renderMarkdown } from '../scripts/content.mjs';
import { build } from '../scripts/build.mjs';

const example = `# 第 1 期 · Example（2026-10-24）

**源码仓库：** https://github.com/example/skill
**分类：** 设计与 UI
**推荐日期：** 2026-10-24
**一句话定位：** 一个示例。

## 详情
这里可以搜索。`;

const english = `# Ep. 1 · Example (2026-10-24)

**Repository:** https://github.com/example/skill
**Category:** Design & UI
**Date:** 2026-10-24
**Summary:** An example.

## Details
Searchable content.`;

test('extracts metadata and full-text search content', () => {
  const skill = parseSkill(example, 'example.md');
  assert.equal(skill.episode, 1);
  assert.equal(skill.slug, 'example');
  assert.equal(skill.category, '设计与 UI');
  assert.equal(skill.summary, '一个示例。');
  assert.equal(skill.lang, 'zh');
  assert.match(skill.searchText, /这里可以搜索/);
});

test('parses English metadata and validates fields and dates', () => {
  const skill = parseSkill(english, 'example.md', 'en');
  assert.equal(skill.lang, 'en');
  assert.equal(skill.episode, 1);
  assert.equal(skill.slug, 'example');
  assert.equal(skill.category, 'Design & UI');
  assert.equal(skill.summary, 'An example.');
  assert.match(skill.searchText, /searchable content/);
  assert.throws(() => parseSkill(english.replace('**Category:**', '**Missing:**'), 'example.md', 'en'), /Category/);
  assert.throws(() => parseSkill(english.replace('**Summary:** An example.', '**Summary:**   '), 'example.md', 'en'), /Summary/);
  assert.throws(() => parseSkill(english.replace('**Date:** 2026-10-24', '**Date:** 2026-10-25'), 'example.md', 'en'), /日期/);
  assert.throws(() => parseSkill(english.replaceAll('2026-10-24', '2026-02-30'), 'example.md', 'en'), /日期/);
  assert.throws(() => parseSkill(english.replace('https://github.com/example/skill', 'not-a-url'), 'example.md', 'en'), /URL/);
  assert.throws(() => parseSkill(english.replace('https://github.com/example/skill', 'javascript:alert(1)'), 'example.md', 'en'), /HTTP/);
  assert.throws(() => parseSkill(english, 'Bad_slug.md', 'en'), /文件名/);
  assert.throws(() => parseSkill(english, 'example.md', 'fr'), /Unsupported language/);
});

test('selects the most recent valid official post as a string', () => {
  const entry = (episode, markdown) => ({ skill: { episode }, markdown });
  const older = entry(38, '[X](https://x.com/ITopSkills/status/2127215268300742799)');
  const newest = entry(39, '[X](https://x.com/ITopSkills/status/2127574711013900780?ref=site)');
  assert.equal(latestXPost([older, newest]), '2127574711013900780');
  assert.equal(latestXPost([entry(40, '未发布 X 帖'), older, newest]), '2127574711013900780');
  assert.equal(latestXPost([entry(40, '[x](https://x.com/other/status/123)'), older]), '2127215268300742799');
  assert.equal(latestXPost([entry(40, '[x](https://x.com/ITopSkills/status/123abc)')]), null);
  assert.equal(latestXPost([entry(40, '[x](https://x.com.evil.example/ITopSkills/status/123)')]), null);
  assert.equal(latestXPost([entry(40, '`https://x.com/ITopSkills/status/123`')]), null);
  assert.equal(latestXPost([entry(40, 'https://x.com/ITopSkills/status/2127574711013900780')]), '2127574711013900780');
});

async function fixture(t) {
  const dir = await mkdtemp(join(tmpdir(), 'skills-site-test-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const zhDir = join(dir, 'zh');
  const enDir = join(dir, 'en');
  const dist = join(dir, 'dist');
  await Promise.all([mkdir(zhDir), mkdir(enDir)]);
  await Promise.all([
    writeFile(join(zhDir, 'example.md'), example),
    writeFile(join(enDir, 'example.md'), english),
  ]);
  return { zhDir, enDir, dist };
}

test('builds paired static routes, indexes and SEO links', async (t) => {
  const paths = await fixture(t);
  await writeFile(join(paths.zhDir, 'example.md'), `${example}\n\n[X](https://x.com/ITopSkills/status/2127574711013900780)`);
  await build(paths);
  const [enIndex, zhIndex, enHome, zhHome, enDetail, zhDetail] = await Promise.all([
    readFile(join(paths.dist, 'skills.json'), 'utf8'),
    readFile(join(paths.dist, 'skills-zh.json'), 'utf8'),
    readFile(join(paths.dist, 'index.html'), 'utf8'),
    readFile(join(paths.dist, 'zh/index.html'), 'utf8'),
    readFile(join(paths.dist, 'skills/example/index.html'), 'utf8'),
    readFile(join(paths.dist, 'zh/skills/example/index.html'), 'utf8'),
  ]);
  assert.equal(JSON.parse(enIndex)[0].lang, 'en');
  assert.equal(JSON.parse(zhIndex)[0].lang, 'zh');
  assert.match(enHome, /<html lang="en">/);
  assert.match(zhHome, /<html lang="zh-CN">/);
  assert.match(enHome, /hreflang="zh" href="https:\/\/iskills\.top\/zh\/"/);
  assert.match(zhHome, /rel="canonical" href="https:\/\/iskills\.top\/zh\/"/);
  assert.match(enDetail, /href="\.\.\/\.\.\/zh\/skills\/example\/"/);
  assert.match(zhDetail, /href="\.\.\/\.\.\/\.\.\/skills\/example\/"/);
  assert.match(enDetail, /hreflang="zh" href="https:\/\/iskills\.top\/zh\/skills\/example\/"/);
  assert.match(zhDetail, /rel="canonical" href="https:\/\/iskills\.top\/zh\/skills\/example\/"/);
  assert.match(enDetail, /Searchable content/);
  assert.match(zhDetail, /这里可以搜索/);
  for (const html of [enHome, zhHome, enDetail, zhDetail]) {
    assert.match(html, /x-updates\.css/);
    assert.match(html, /x-updates\.js/);
    assert.match(html, /<meta name="x-latest-post-id" content="2127574711013900780">/);
    assert.doesNotMatch(html, /platform\.x\.com\/widgets\.js/);
  }
  await readFile(join(paths.dist, 'x-updates.js'));
  await readFile(join(paths.dist, 'x-updates.css'));
});

test('builds without a post when none is available', async (t) => {
  const paths = await fixture(t);
  await build(paths);
  assert.match(await readFile(join(paths.dist, 'index.html'), 'utf8'), /<meta name="x-latest-post-id" content="">/);
});

test('home uses the latest post and both detail languages use their own or fall back', async (t) => {
  const paths = await fixture(t);
  const firstZh = `${example}\n\n[X](https://x.com/ITopSkills/status/2127215268300742799)`;
  const secondZh = example.replace('第 1 期', '第 2 期');
  const secondEn = english.replace('Ep. 1', 'Ep. 2');
  await Promise.all([
    writeFile(join(paths.zhDir, 'example.md'), firstZh),
    writeFile(join(paths.zhDir, 'second.md'), secondZh),
    writeFile(join(paths.enDir, 'second.md'), secondEn),
  ]);
  const assertPage = async (page, id, context) => {
    const html = await readFile(join(paths.dist, page), 'utf8');
    assert.match(html, new RegExp(`<meta name="x-latest-post-id" content="${id}">`));
    if (context) assert.match(html, new RegExp(`<meta name="x-post-context" content="${context}">`));
  };
  await build(paths);
  await Promise.all([
    assertPage('index.html', '2127215268300742799'),
    assertPage('skills/example/index.html', '2127215268300742799', 'skill'),
    assertPage('zh/skills/second/index.html', '2127215268300742799', 'latest'),
  ]);
  await writeFile(join(paths.zhDir, 'second.md'), `${secondZh}\n\n[X](https://x.com/ITopSkills/status/2127574711013900780)`);
  await build(paths);
  await Promise.all([
    assertPage('index.html', '2127574711013900780'),
    assertPage('zh/index.html', '2127574711013900780'),
    assertPage('skills/example/index.html', '2127215268300742799', 'skill'),
    assertPage('zh/skills/example/index.html', '2127215268300742799', 'skill'),
    assertPage('skills/second/index.html', '2127574711013900780', 'skill'),
    assertPage('zh/skills/second/index.html', '2127574711013900780', 'skill'),
  ]);
});

test('rejects duplicate episodes and mismatched translations before replacing output', async (t) => {
  const paths = await fixture(t);
  await build(paths);
  await writeFile(join(paths.enDir, 'duplicate.md'), english);
  await assert.rejects(build(paths), /重复的期数：1/);
  await rm(join(paths.enDir, 'duplicate.md'));
  await writeFile(join(paths.enDir, 'example.md'), english.replaceAll('2026-10-24', '2026-10-25'));
  await assert.rejects(build(paths), /date 不一致/);
  await writeFile(join(paths.enDir, 'example.md'), english.replace('**Date:** 2026-10-24', '**Date:** 2026-10-25'));
  await assert.rejects(build(paths), /日期/);
  await writeFile(join(paths.enDir, 'example.md'), english.replace('https://github.com/example/skill', 'https://github.com/other/skill'));
  await assert.rejects(build(paths), /repository 不一致/);
  await rm(join(paths.enDir, 'example.md'));
  await writeFile(join(paths.enDir, 'other.md'), english);
  await assert.rejects(build(paths), /slug 不一致/);
  await rm(join(paths.enDir, 'other.md'));
  await assert.rejects(build(paths), /英文缺少期数 \[1\]/);
  assert.match(await readFile(join(paths.dist, 'index.html'), 'utf8'), /<html lang="en">/);
  await writeFile(join(paths.enDir, 'extra.md'), english.replace('Ep. 1', 'Ep. 2'));
  await assert.rejects(build(paths), /英文缺少期数 \[1\]；中文缺少期数 \[2\]/);
  await rm(paths.enDir, { recursive: true });
  await assert.rejects(build(paths), /英文缺少期数 \[1\]/);
});

test('rejects missing fields, inconsistent dates and unsafe URLs', () => {
  assert.throws(() => parseSkill(example.replace('**分类：**', '**类别：**'), 'example.md'), /缺少 分类/);
  assert.throws(() => parseSkill(example.replace('**推荐日期：** 2026-10-24', '**推荐日期：** 2026-10-25'), 'example.md'), /日期/);
  assert.throws(() => parseSkill(example.replace('https://github.com/example/skill', 'javascript:alert(1)'), 'example.md'), /HTTP/);
});

test('renders markdown and removes executable HTML', () => {
  const html = renderMarkdown('## 标题\n\n<script>alert(1)</script>\n\n[bad](javascript:alert(1))');
  assert.match(html, /<h2>标题<\/h2>/);
  assert.doesNotMatch(html, /<script|javascript:/);
});
