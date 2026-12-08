import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const contentDir = join(root, 'src/content');
const mediaDir = join(root, 'src/assets/media');
const strict = process.argv.includes('--strict') || process.env.STRICT_CONTENT === '1';

const errors = [];
const todos = [];

const readJson = (file) => JSON.parse(readFileSync(join(contentDir, file), 'utf8'));
const files = [
  'site.json',
  'education.json',
  'experience.json',
  'awards.json',
  'certifications.json',
  'skills.json',
  ...readdirSync(join(contentDir, 'projects')).filter((name) => name.endsWith('.json')).map((name) => `projects/${name}`),
];
const data = Object.fromEntries(files.map((file) => [file, readJson(file)]));

function walk(value, path, visit) {
  visit(value, path);
  if (Array.isArray(value)) value.forEach((item, index) => walk(item, `${path}[${index}]`, visit));
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) walk(child, `${path}.${key}`, visit);
  }
}

const imageRefs = [];
for (const [file, json] of Object.entries(data)) {
  walk(json, file, (value, path) => {
    if (typeof value === 'string' && value.includes('[[TODO')) todos.push(`${path}: ${value}`);
    if (value && typeof value === 'object' && !Array.isArray(value) && typeof value.src === 'string' && 'alt' in value) {
      imageRefs.push({ file, path, ...value });
    }
  });
}

for (const image of imageRefs) {
  if (!existsSync(join(mediaDir, image.src))) errors.push(`Missing image ${image.src} (${image.path})`);
  if (typeof image.alt !== 'string' || !image.alt.trim()) errors.push(`Empty alt text at ${image.path}`);
}

const awardImages = new Set(imageRefs.filter((image) => image.file === 'awards.json').map((image) => image.src));
for (const image of imageRefs.filter((item) => item.file === 'certifications.json')) {
  if (awardImages.has(image.src)) errors.push(`Image ${image.src} is used in both awards and certifications`);
}
const counts = new Map();
for (const image of imageRefs) counts.set(image.src, (counts.get(image.src) ?? 0) + 1);
for (const [src, count] of counts) if (count > 1) errors.push(`Image ${src} is referenced ${count} times`);

for (const file of files.filter((name) => name.startsWith('projects/'))) {
  const project = data[file];
  if (project.confidential && (project.links?.repo || project.links?.live)) errors.push(`${file}: confidential project has links`);
  // Second images are hidden until they exist; confidential projects fall back to a generated cover.
  if (!project.confidential && (project.images ?? []).length < 1) errors.push(`${file}: needs a main image`);
}

for (const entry of data['experience.json']) {
  const roles = entry.roles ?? [];
  for (const role of roles.filter((item) => item.media)) {
    const folder = join(mediaDir, role.media);
    if (!existsSync(folder)) {
      errors.push(`Missing media folder ${role.media} (${role.title})`);
      continue;
    }
    const photos = readdirSync(folder).filter((name) => /\.(png|jpe?g|webp|avif)$/i.test(name));
    const altFile = join(folder, 'alt.json');
    let alts = {};
    if (existsSync(altFile)) {
      try {
        alts = JSON.parse(readFileSync(altFile, 'utf8'));
      } catch {
        errors.push(`${role.media}/alt.json is not valid JSON`);
      }
    }
    for (const photo of photos) {
      if (typeof alts[photo] !== 'string' || !alts[photo].trim()) errors.push(`No alt text for ${role.media}/${photo} in alt.json`);
    }
  }
  if (entry.org.includes('OJK')) {
    const bullets = roles.flatMap((role) => role.bullets ?? []);
    if (bullets.length < 2 || bullets.length > 3) errors.push(`OJK must have two or three bullets, found ${bullets.length}`);
  }
}

const contactKeys = Object.keys(data['site.json'].contact ?? {});
const extraChannels = contactKeys.filter((key) => !['email', 'linkedin', 'github'].includes(key));
if (extraChannels.length) errors.push(`Contact has channels outside email, LinkedIn, GitHub: ${extraChannels.join(', ')}`);

const phonePattern = /(\+62|\b08\d{8,})|whatsapp|wa\.me/i;
for (const [file, json] of Object.entries(data)) {
  if (phonePattern.test(JSON.stringify(json))) errors.push(`${file}: looks like it contains a phone or WhatsApp number`);
}

const label = strict ? 'check-content (strict)' : 'check-content';
console.log(`${label}: ${todos.length} TODO value(s), ${errors.length} problem(s)`);
if (strict) {
  todos.forEach((item) => console.log(`  TODO  ${item}`));
  errors.forEach((item) => console.log(`  ERROR ${item}`));
  if (todos.length || errors.length) process.exit(1);
} else if (process.argv.includes('--verbose')) {
  todos.forEach((item) => console.log(`  TODO  ${item}`));
  errors.forEach((item) => console.log(`  WARN  ${item}`));
}
