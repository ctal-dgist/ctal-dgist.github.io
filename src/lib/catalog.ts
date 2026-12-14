import { getCollection, type CollectionEntry } from 'astro:content';
import { existsSync } from 'node:fs';

export type Member = CollectionEntry<'people'>;
export type Paper = CollectionEntry<'publications'>;
export type Topic = CollectionEntry<'research'>;

export async function getPeople() {
  const people = await getCollection('people');
  return people.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

export async function getResearch() {
  const research = await getCollection('research');
  return research.sort((a, b) => a.data.order - b.data.order);
}

export async function catalog() {
  const [people, papers, research] = await Promise.all([
    getPeople(), getCollection('publications'), getResearch(),
  ]);
  papers.sort((a, b) => b.data.year - a.data.year ||
    Number(b.data.featured) - Number(a.data.featured) || a.id.localeCompare(b.id));
  const members = new Map(people.map(entry => [entry.id, entry]));
  const topicIds = new Set(research.map(entry => entry.id));

  for (const entry of [...people, ...papers]) {
    for (const topic of entry.data.research) {
      if (!topicIds.has(topic)) throw new Error(`${entry.id}: unknown research topic "${topic}"`);
    }
  }
  for (const { id, data } of papers) {
    for (const { member } of data.authors) {
      if (member && !members.has(member)) throw new Error(`${id}: unknown member "${member}"`);
    }
    if (data.pdf?.startsWith('/') && (data.pdf.includes('..') || !existsSync('public' + data.pdf))) {
      throw new Error(`${id}: missing PDF "${data.pdf}"`);
    }
  }
  return { people, members, papers, research };
}

export function bibtex({ id, data }: Paper) {
  if (data.bibtex) return data.bibtex;
  const conference = data.type.endsWith('conference');
  const fields = {
    title: '{' + data.title + '}',
    author: data.authors.map(author => author.name).join(' and '),
    [conference ? 'booktitle' : 'journal']: data.venue,
    year: data.year,
    volume: data.volume,
    number: data.issue,
    pages: data.pages?.replace(/[–-]/g, '--'),
    doi: data.doi,
    url: data.url,
  };
  const body = Object.entries(fields)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `  ${key} = {${String(value).replace(/[&%#_]/g, '\\$&')}}`)
    .join(',\n');
  return `@${conference ? 'inproceedings' : 'article'}{${id},\n${body}\n}`;
}
