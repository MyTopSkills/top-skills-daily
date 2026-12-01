import test from 'node:test';
import assert from 'node:assert/strict';
import { parseSkill, renderMarkdown } from '../scripts/content.mjs';

const example = `# 第 1 期 · Example（2026-10-24）

**源码仓库：** https://github.com/example/skill
**分类：** 设计与 UI
**推荐日期：** 2026-10-24
**一句话定位：** 一个示例。

## 详情
这里可以搜索。`;

test('extracts metadata and full-text search content', () => {
  const skill = parseSkill(example, 'example.md');
  assert.equal(skill.episode, 1);
  assert.equal(skill.slug, 'example');
  assert.equal(skill.category, '设计与 UI');
  assert.equal(skill.summary, '一个示例。');
  assert.match(skill.searchText, /这里可以搜索/);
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
