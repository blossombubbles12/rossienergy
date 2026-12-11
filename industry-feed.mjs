import { escapeHtml } from './pages.mjs';

const publisher = 'https://www.eia.gov';
const feedUrl = publisher + '/rss/todayinenergy.xml';
const hour = 60 * 60 * 1000;
const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });
const entities = { amp: '&', apos: "'", gt: '>', lt: '<', quot: '"' };
let cached = { items: [], fetchedAt: 0 };
let checkAfter = 0;
let refreshing;

function plainText(value) {
  return value.trim().replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1').replace(/&(amp|apos|gt|lt|quot|#\d+|#x[\da-f]+);/gi, (match, entity) => {
    if (entity[0] !== '#') return entities[entity.toLowerCase()];
    const hex = entity[1].toLowerCase() === 'x';
    const code = parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match;
  }).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

export function parseFeed(xml) {
  const items = [];
  const seen = new Set();
  for (const [, item] of xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)) {
    const title = plainText(item.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
    const link = plainText(item.match(/<link>([\s\S]*?)<\/link>/i)?.[1] || '');
    const date = new Date(plainText(item.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)?.[1] || ''));
    if (!title || !URL.canParse(link) || !Number.isFinite(date.getTime())) continue;
    const url = new URL(link);
    if (url.origin !== publisher || seen.has(url.href)) continue;
    seen.add(url.href);
    items.push({ title: title.slice(0, 240), url: url.href, date });
  }
  return items.sort((a, b) => b.date - a.date).slice(0, 6);
}

async function refresh() {
  try {
    const response = await fetch(feedUrl, {
      redirect: 'error',
      signal: AbortSignal.timeout(3500),
      headers: { Accept: 'application/rss+xml, application/xml, text/xml' }
    });
    if (!response.ok || !response.body) throw Error('Feed unavailable');
    const chunks = [];
    let size = 0;
    for await (const chunk of response.body) {
      size += chunk.length;
      if (size > 1024 * 1024) throw Error('Feed exceeded maximum size');
      chunks.push(chunk);
    }
    const bytes = Buffer.concat(chunks);
    const xmlHeader = bytes.subarray(0, 160).toString('ascii');
    const encoding = xmlHeader.match(/<\?xml\b[^?]*encoding=["']([^"']+)["']/i)?.[1] || 'utf-8';
    const items = parseFeed(new TextDecoder(encoding).decode(bytes));
    if (!items.length) throw Error('Feed returned no dated items');
    cached = { items, fetchedAt: Date.now() };
    checkAfter = Date.now() + hour;
  } catch (error) {
    console.warn('EIA feed refresh failed:', error.cause?.code || error.name);
    checkAfter = Date.now() + 5 * 60 * 1000;
  }
}

export async function renderIndustryFeed() {
  if (Date.now() >= checkAfter && !refreshing) {
    refreshing = refresh().finally(() => { refreshing = undefined; });
  }
  if (!cached.items.length && refreshing) await refreshing;

  if (!cached.items.length || Date.now() - cached.fetchedAt > 3 * 24 * hour) {
    return '<p class="feed-status">The automatic feed is temporarily unavailable. Open Today in Energy for the latest articles.</p>';
  }
  const refreshed = dateFormat.format(cached.fetchedAt);
  const list = cached.items.map(({ title, url, date }) =>
    `<li><time datetime="${date.toISOString().slice(0, 10)}">${dateFormat.format(date)}</time><a href="${escapeHtml(url)}">${escapeHtml(title)} <span aria-hidden="true">↗</span></a></li>`).join('');
  return `<p class="feed-status">Feed last refreshed ${refreshed}.</p><ul class="feed-list">${list}</ul>`;
}
