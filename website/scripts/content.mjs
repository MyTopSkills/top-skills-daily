import { basename } from 'node:path';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const field = (markdown, label, file) => {
  const match = markdown.match(new RegExp(`^\\*\\*${label}：\\*\\*\\s*(.+)$`, 'm'));
  if (!match) throw new Error(`${file}: 缺少 ${label}`);
  return match[1].trim();
};

export function parseSkill(markdown, file) {
  const slug = basename(file, '.md');
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`${file}: 文件名必须使用小写字母、数字或连字符`);
  const heading = markdown.match(/^# 第\s*(\d+)\s*期\s*·\s*(.+?)（(\d{4}-\d{2}-\d{2})）\s*$/m);
  if (!heading) throw new Error(`${file}: 无法解析期数、标题和日期`);
  const [, episode, name, headingDate] = heading;
  const date = field(markdown, '推荐日期', file);
  if (date !== headingDate || Number.isNaN(Date.parse(`${date}T00:00:00Z`)) ||
      new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date) {
    throw new Error(`${file}: 推荐日期无效或与标题不一致`);
  }
  const repository = field(markdown, '源码仓库', file);
  let url;
  try { url = new URL(repository); } catch { throw new Error(`${file}: 源码仓库不是有效 URL`); }
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error(`${file}: 源码仓库必须是 HTTP(S) URL`);
  return {
    slug, episode: Number(episode), name, date, repository,
    category: field(markdown, '分类', file),
    summary: field(markdown, '一句话定位', file),
    searchText: markdown.toLocaleLowerCase(),
  };
}

export function renderMarkdown(markdown) {
  return sanitizeHtml(marked.parse(markdown), {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'h1', 'h2', 'pre', 'code', 'del'],
    allowedAttributes: {
      a: ['href', 'title'],
      img: ['src', 'alt', 'title'],
      code: ['class'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
  });
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}
