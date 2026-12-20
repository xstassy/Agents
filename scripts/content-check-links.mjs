import { readJsonFiles } from './content-lib.mjs';

const questions = readJsonFiles('content/questions');
const theory = readJsonFiles('content/theory');
const refs = new Map();
for (const item of [...questions, ...theory]) for (const source of item.sources ?? []) {
  if (!refs.has(source.url)) refs.set(source.url, { title: source.title, ids: [] });
  refs.get(source.url).ids.push(item.id);
}
const timeoutMs = Number(process.env.CONTENT_LINK_TIMEOUT_MS ?? 10000);
const results = await Promise.all([...refs].map(async ([url, ref]) => {
  try {
    const response = await fetch(url, {
      method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(timeoutMs),
      headers: { 'user-agent': 'abilka-content-link-check/1.0' },
    });
    // 404/410 is positive evidence of an absent page. Other HTTP statuses are
    // reported distinctly; they are not silently treated as a broken URL.
    return { url, title: ref.title, ids: [...new Set(ref.ids)], status: response.status,
      finalUrl: response.url, result: response.status === 404 || response.status === 410 ? 'not-found' : response.ok ? 'reachable' : 'http-error' };
  } catch (error) {
    return { url, title: ref.title, ids: [...new Set(ref.ids)], result: 'network-or-tls-error', error: `${error.name}: ${error.message}` };
  }
}));
for (const row of results) console.log(JSON.stringify(row));
const summary = Object.groupBy(results, row => row.result);
console.log(JSON.stringify({ totalUniqueUrls: results.length, summary: Object.fromEntries(Object.entries(summary).map(([key, rows]) => [key, rows.length])) }, null, 2));
if (results.some(row => row.result === 'not-found' || row.result === 'http-error')) process.exitCode = 1;
