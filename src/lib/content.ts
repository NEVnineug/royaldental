import { getCollection, type CollectionEntry } from 'astro:content';
import { categories, type CategoryKey } from '@/data/site';

export type Service = CollectionEntry<'services'>;
export type Case = CollectionEntry<'cases'>;
export type Post = CollectionEntry<'blog'>;

let servicesCache: Service[] | undefined;
export async function getServices(): Promise<Service[]> {
  servicesCache ??= (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
  return servicesCache;
}

export async function getService(id: string): Promise<Service> {
  const s = (await getServices()).find((x) => x.id === id);
  if (!s) throw new Error(`Unknown service: ${id}`);
  return s;
}

/** Services grouped by category, hub page ("order: 0") first. */
export async function getServiceGroups() {
  const all = await getServices();
  const order: CategoryKey[] = ['aesthetic', 'surgery', 'ortho', 'therapy'];
  return order.map((key) => ({
    key,
    ...categories[key],
    items: all.filter((s) => s.data.category === key),
  }));
}

export async function getCases(): Promise<Case[]> {
  return (await getCollection('cases')).sort((a, b) => a.data.order - b.data.order);
}

export async function getCasesByIds(ids: string[]): Promise<Case[]> {
  const all = await getCases();
  return ids.map((id) => {
    const c = all.find((x) => x.id === id);
    if (!c) throw new Error(`Unknown case: ${id}`);
    return c;
  });
}

export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const caseUrl = (id: string) => `/our_works/${id}/`;
export const postUrl = (id: string) => `/${id}/`;

const months = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
export const formatDate = (d: Date) => `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
