import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { escapeHtml, pages, notFound, renderPage } from './pages.mjs';
import { renderIndustryFeed } from './industry-feed.mjs';
import { siteAssets } from './site-assets.mjs';
import { defaultSiteOrigin } from './seo.mjs';

const base = new URL('./', import.meta.url);
const inquiryDirectory = process.env.ROSSI_INQUIRY_DIR || join(homedir(), '.rossi-energy', 'inquiries');
const files = new Map(Object.entries(siteAssets).map(([file, type]) => ['/' + file, [file, type]]));

const fieldLimits = { name: 120, company: 160, email: 254, type: 40, brief: 5000 };
const inquiryTypes = new Set(['Joint venture', 'Rig chartering', 'EPC tender', 'Other commercial inquiry', 'Privacy request']);
const maxBodySize = 72 * 1024;
const configuredOrigin = process.env.ROSSI_SITE_URL ? new URL(process.env.ROSSI_SITE_URL).origin : '';
if (configuredOrigin && !configuredOrigin.startsWith('https://')) throw Error('ROSSI_SITE_URL must use HTTPS.');
const siteOrigin = configuredOrigin || defaultSiteOrigin;
const preview = ['preview', 'development'].includes(process.env.VERCEL_ENV);
const inquiryWindow = 10 * 60 * 1000;
const inquiryLimits = new Map();
const pruneLimits = setInterval(() => {
  const now = Date.now();
  for (const [address, entry] of inquiryLimits) {
    if (entry.until <= now) inquiryLimits.delete(address);
  }
}, inquiryWindow);
pruneLimits.unref();

function send(response, status, type, content, headers = {}) {
  response.writeHead(status, {
    'Content-Type': type,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
    ...headers
  });
  response.end(content);
}

function reply(request, response, status, result) {
  if (request.headers.accept?.includes('application/json')) {
    send(response, status, 'application/json; charset=utf-8', JSON.stringify(result), { 'Cache-Control': 'no-store' });
    return;
  }
  const message = result.error || 'Inquiry received. Your reference is ' + result.reference + '.';
  send(response, status, 'text/html; charset=utf-8', '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Rossi Energy Inquiry</title><main><h1>' + escapeHtml(message) + '</h1><a href="/contact">Return to Contact us</a></main></html>', { 'Cache-Control': 'no-store' });
}

async function receiveInquiry(request, response, serverless) {
  if (request.headers['sec-fetch-site'] === 'cross-site' || (configuredOrigin && request.headers.origin && request.headers.origin !== configuredOrigin)) {
    return reply(request, response, 403, { error: 'Submit your inquiry from the Rossi Energy website.' });
  }
  if (request.headers['content-type']?.split(';')[0] !== 'application/x-www-form-urlencoded') {
    return reply(request, response, 415, { error: 'Use the inquiry form to submit your project brief.' });
  }
  const now = Date.now();
  const address = request.socket.remoteAddress;
  const previous = inquiryLimits.get(address);
  const limit = previous?.until > now ? previous : { count: 0, until: now + inquiryWindow };
  if (limit.count >= 60 || (!previous && inquiryLimits.size >= 5000)) {
    response.setHeader('Retry-After', String(Math.ceil((limit.until - now) / 1000)));
    return reply(request, response, 429, { error: 'Too many inquiries were submitted recently. Please try again later.' });
  }
  limit.count++;
  inquiryLimits.set(address, limit);
  let size = 0;
  const chunks = [];
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > maxBodySize) {
      request.resume();
      return reply(request, response, 413, { error: 'The inquiry exceeds the submission size limit.' });
    }
    chunks.push(chunk);
  }
  const submitted = new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
  const inquiry = Object.fromEntries(Object.keys(fieldLimits).map(field => [field, submitted.get(field)?.trim() || '']));
  const validFields = Object.entries(fieldLimits).every(([field, limit]) => inquiry[field].length > 0 && inquiry[field].length <= limit);
  if (!validFields || !inquiryTypes.has(inquiry.type) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) {
    return reply(request, response, 422, { error: 'Complete all fields and enter a valid work email.' });
  }
  if (serverless) {
    return reply(request, response, 503, { error: 'Online inquiry delivery is temporarily unavailable.' });
  }
  const reference = randomUUID();
  await mkdir(inquiryDirectory, { recursive: true, mode: 0o700 });
  await writeFile(join(inquiryDirectory, reference + '.json'), JSON.stringify({ reference, receivedAt: new Date().toISOString(), ...inquiry }, null, 2), { flag: 'wx', mode: 0o600 });
  reply(request, response, 201, { reference });
}

export async function handleRequest(request, response, { routedPath, serverless = false } = {}) {
  try {
    const url = new URL(request.url, 'http://localhost');
    if (routedPath !== undefined) {
      url.pathname = '/' + routedPath.replace(/^\/+/, '');
      url.searchParams.delete('__rossi_path');
    }
    const pathname = url.pathname;
    if (pathname === '/api/inquiries' && request.method === 'POST') {
      await receiveInquiry(request, response, serverless);
      return;
    }
    if (!['GET', 'HEAD'].includes(request.method)) {
      const allow = pathname === '/api/inquiries' ? 'POST' : 'GET, HEAD';
      send(response, 405, 'text/plain; charset=utf-8', 'Method not allowed', { Allow: allow });
      return;
    }
    const file = files.get(pathname);
    if (file) {
      const [filename, type] = file;
      const data = await readFile(new URL(filename, base));
      send(response, 200, type, request.method === 'HEAD' ? undefined : data, { 'Content-Length': data.length, 'Cache-Control': 'public, max-age=3600' });
      return;
    }
    const normalized = pathname.replace(/\/+$/, '') || '/';
    if (normalized === '/capabilities') {
      send(response, 308, 'text/plain; charset=utf-8', '', { Location: '/services' + url.search });
      return;
    }
    if (pathname === '/index.html' || (pathname !== normalized && pages.has(normalized))) {
      send(response, 308, 'text/plain; charset=utf-8', '', { Location: (pathname === '/index.html' ? '/' : normalized) + url.search });
      return;
    }
    if (pathname === '/robots.txt') {
      const sitemapLine = preview ? '' : 'Sitemap: ' + siteOrigin + '/sitemap.xml\n';
      send(response, 200, 'text/plain; charset=utf-8', 'User-agent: *\nDisallow: /api/\n' + sitemapLine);
      return;
    }
    if (pathname === '/sitemap.xml') {
      const sitemap = Array.from(pages.keys(), path => '<url><loc>' + escapeHtml(siteOrigin + path) + '</loc></url>').join('');
      send(response, 200, 'application/xml; charset=utf-8', '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + sitemap + '</urlset>');
      return;
    }
    const data = pages.get(pathname);
    const feed = pathname === '/news' && request.method === 'GET' ? await renderIndustryFeed() : '';
    const html = renderPage(data ? pathname : '/404', data || notFound, { origin: siteOrigin, feed, inquiryAvailable: !serverless });
    const headers = { 'Cache-Control': 'no-cache' };
    if (preview || !data) headers['X-Robots-Tag'] = 'noindex';
    send(response, data ? 200 : 404, 'text/html; charset=utf-8', request.method === 'HEAD' ? undefined : html, headers);
  } catch (error) {
    console.error('Request failed', error.code || error.name);
    if (!response.headersSent) reply(request, response, 500, { error: 'We couldn’t submit your request. Please try again.' });
    else response.end();
  }
}
