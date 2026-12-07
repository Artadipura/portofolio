import { getCollection, getEntry } from 'astro:content';

export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('src/content/site.json is missing');
  return entry.data;
}

const byId = <T extends { id: string }>(a: T, b: T) => a.id.localeCompare(b.id);

export async function getEducation() {
  return (await getCollection('education')).sort(byId).map((entry) => entry.data);
}

export async function getExperience() {
  return (await getCollection('experience')).sort(byId).map((entry) => entry.data);
}

export async function getAwards() {
  return (await getCollection('awards')).sort(byId).map((entry) => entry.data);
}

export async function getCertifications() {
  return (await getCollection('certifications')).sort(byId).map((entry) => entry.data);
}

export async function getSkills() {
  return (await getCollection('skills')).sort(byId).map((entry) => entry.data);
}

export async function getProjects() {
  const [projects, awards] = await Promise.all([getCollection('projects'), getAwards()]);
  return projects
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => {
      const award = awards.find((item) => item.project === entry.id);
      return {
        slug: entry.id,
        ...entry.data,
        badge: entry.data.badge ?? (award ? award.event : null),
      };
    });
}

export type Project = Awaited<ReturnType<typeof getProjects>>[number];
