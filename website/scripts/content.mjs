import { basename } from 'node:path';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const field = (markdown, label, separator, file) => {
  const match = markdown.match(new RegExp(`^\\*\\*${label}${separator}\\*\\*[ \\t]*(.+)$`, 'm'));
  if (!match || !match[1].trim()) throw new Error(`${file}: 缺少 ${label}`);
  return match[1].trim();
};

const formats = {
  zh: { heading: /^# 第\s*(\d+)\s*期\s*·\s*(.+?)（(\d{4}-\d{2}-\d{2})）\s*$/m, separator: '：', fields: ['源码仓库', '分类', '推荐日期', '一句话定位'] },
  en: { heading: /^# Ep\.\s*(\d+)\s*·\s*(.+?)\s*\((\d{4}-\d{2}-\d{2})\)\s*$/m, separator: ':', fields: ['Repository', 'Category', 'Date', 'Summary'] },
};

export function parseSkill(markdown, file, lang = 'zh') {
  const format = formats[lang];
  if (!format) throw new Error(`Unsupported language: ${lang}`);
  const slug = basename(file, '.md');
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`${file}: 文件名必须使用小写字母、数字或连字符`);
  const heading = markdown.match(format.heading);
  if (!heading) throw new Error(`${file}: 无法解析期数、标题和日期`);
  const [, episode, name, headingDate] = heading;
  const [repositoryLabel, categoryLabel, dateLabel, summaryLabel] = format.fields;
  const date = field(markdown, dateLabel, format.separator, file);
  if (date !== headingDate || Number.isNaN(Date.parse(`${date}T00:00:00Z`)) ||
      new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date) {
    throw new Error(`${file}: 推荐日期无效或与标题不一致`);
  }
  const repository = field(markdown, repositoryLabel, format.separator, file);
  let url;
  try { url = new URL(repository); } catch { throw new Error(`${file}: 源码仓库不是有效 URL`); }
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error(`${file}: 源码仓库必须是 HTTP(S) URL`);
  return {
    slug, episode: Number(episode), name, date, repository, lang,
    category: field(markdown, categoryLabel, format.separator, file),
    summary: field(markdown, summaryLabel, format.separator, file),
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

export function latestXPost(entries) {
  for (const { markdown } of [...entries].sort((a, b) => b.skill.episode - a.skill.episode)) {
    let postId;
    marked.walkTokens(marked.lexer(markdown), (token) => {
      if (postId || token.type !== 'link') return;
      let url;
      try { url = new URL(token.href); } catch { return; }
      if (url.protocol !== 'https:' || !['x.com', 'www.x.com', 'twitter.com', 'www.twitter.com'].includes(url.hostname.toLowerCase())) return;
      const match = url.pathname.match(/^\/ITopSkills\/status\/([0-9]+)\/?$/i);
      if (match) postId = match[1];
    });
    if (postId) return postId;
  }
  return null;
}
