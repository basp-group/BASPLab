import { readFile, writeFile } from 'node:fs/promises';

const OUTPUT_URL = new URL('../src/data/publications.json', import.meta.url);
const MAX_PUBLICATIONS = 10;
const GROUPS = [
  {
    id: 'yves',
    feedUrl: 'https://researchportal.hw.ac.uk/en/persons/yves-wiaux/publications/?format=rss',
  },
  {
    id: 'kazu',
    feedUrl: 'https://researchportal.hw.ac.uk/en/persons/kazunori-akiyama/publications/?format=rss',
  },
];

const decodeEntities = (value) => {
  const named = { amp: '&', apos: "'", gt: '>', lt: '<', nbsp: ' ', quot: '"' };
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number.parseInt(code, 10)))
    .replace(/&(amp|apos|gt|lt|nbsp|quot);/g, (_, name) => named[name]);
};

const unwrapCdata = (value) => value.replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '');
const tagValue = (block, tag) => unwrapCdata(block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'))?.[1] ?? '').trim();
const plainText = (value) => decodeEntities(value.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

const parsePublications = (xml) => [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)]
  .map(([, item]) => {
    const descriptionHtml = decodeEntities(tagValue(item, 'description'));
    const typeHtml = descriptionHtml.match(/<p\b[^>]*class=["'][^"']*\btype\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? '';
    const publishedLabelHtml = descriptionHtml.match(/<span\b[^>]*class=["']date["'][^>]*>([\s\S]*?)<\/span>/i)?.[1] ?? '';
    const detailsHtml = descriptionHtml
      .replace(/<h3\b[\s\S]*?<\/h3>/i, '')
      .replace(/<p\b[^>]*class=["'][^"']*\btype\b[^"']*["'][^>]*>[\s\S]*?<\/p>/i, '');
    const publishedAt = tagValue(item, 'pubDate');

    return {
      title: plainText(decodeEntities(tagValue(item, 'title'))),
      url: decodeEntities(tagValue(item, 'link')),
      publishedAt: new Date(publishedAt).toISOString(),
      publishedLabel: plainText(publishedLabelHtml),
      details: plainText(detailsHtml),
      type: plainText(typeHtml),
    };
  })
  .filter((publication) => publication.title && publication.url)
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  .slice(0, MAX_PUBLICATIONS);

let previousSnapshot;
try {
  previousSnapshot = JSON.parse(await readFile(OUTPUT_URL, 'utf8'));
} catch {
  previousSnapshot = undefined;
}

const previousGroups = previousSnapshot?.groups ?? (previousSnapshot?.publications ? {
  yves: {
    source: previousSnapshot.source,
    updatedAt: previousSnapshot.updatedAt,
    publications: previousSnapshot.publications,
  },
} : {});

const groupEntries = await Promise.all(GROUPS.map(async ({ id, feedUrl }) => {
  const response = await fetch(feedUrl, {
    headers: { 'user-agent': 'BASPLab publication updater/1.0' },
  });

  if (!response.ok) {
    throw new Error(`Pure RSS request for ${id} failed with ${response.status} ${response.statusText}`);
  }

  const publications = parsePublications(await response.text());
  if (publications.length === 0) {
    throw new Error(`Pure RSS returned no publications for ${id}; keeping the previous snapshot.`);
  }

  const previousGroup = previousGroups[id];
  const publicationsChanged = JSON.stringify(previousGroup?.publications) !== JSON.stringify(publications);
  return [id, {
    source: feedUrl,
    updatedAt: publicationsChanged || !previousGroup?.updatedAt ? new Date().toISOString() : previousGroup.updatedAt,
    publications,
  }];
}));

const groups = Object.fromEntries(groupEntries);
const snapshotChanged = JSON.stringify(previousGroups) !== JSON.stringify(groups);
const snapshot = {
  updatedAt: snapshotChanged || !previousSnapshot?.updatedAt ? new Date().toISOString() : previousSnapshot.updatedAt,
  groups,
};

await writeFile(OUTPUT_URL, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
console.log(`Saved ${Object.values(groups).reduce((total, group) => total + group.publications.length, 0)} Pure publications across ${GROUPS.length} groups to ${OUTPUT_URL.pathname}`);
