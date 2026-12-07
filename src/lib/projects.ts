import { sitePath } from './urls';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export const projectUrl = (id: string) => sitePath(`projects/${id}/`);
export const projectYear = (project: Project) => project.data.date.slice(0, 4);
export const formatDate = (date: string) => new Intl.DateTimeFormat('en-SG', {
  month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(new Date(`${date}-01T00:00:00Z`));

export async function getProjects() {
  return (await getCollection('projects')).sort((a, b) =>
    a.data.order - b.data.order || a.id.localeCompare(b.id),
  );
}
