import { magazineRoute, magazineOutput, textCitations } from './scripts/magazine-output.mjs';
import { facilitySitemapDates } from './scripts/facility-sitemap-dates.mjs';
import chapterConsolidations from './src/config/chapterConsolidations.json';
import retiredFacilityLogoThumbnails from './src/config/retiredFacilityLogoThumbnails.json';
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import {bulkVisuals, assertBulkVisuals} from './scripts/read-facility-bulk-visuals.mjs';
import { publicSectorVisuals, assertPublicSectorVisuals } from './scripts/read-public-sector-visuals.mjs';
import { bodyThumbnailRemovals } from './scripts/read-facility-body-thumbnails.mjs';

const facilityDir = './src/content/facility';
const articleDates = facilitySitemapDates(facilityDir);

const facilityAssetArticles = {
  '01': 'what-is-facility-management', '02': 'first-job', '03': 'employment-types',
  '04': 'shifts-and-pay', '05': 'public-sector-comparison',
  '06': 'hanfms',
  '07': 'postal-facilities',
  '08': 'korailtech',
  '09': 'kamcofmc',
  '10': 'statutory-appointments',
  '11': 'mechanical-maintainer-levels',
  '12': 'mechanical-career-records',
  '13': 'boiler-inspection-manager',
};
const facilityAssets = {
  name: 'facility-selective-assets',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      assertPublicSectorVisuals();
      assertBulkVisuals();
      // Preserve archival source bytes, but do not publish the branded thumbnails.
      for (const slug of Object.keys(retiredFacilityLogoThumbnails)) {
        rmSync(join(fileURLToPath(dir), 'images', 'facility-career', 'list-thumbnails', `${slug}.webp`), { force: true });
      }
      rmSync(join(fileURLToPath(dir), 'images', 'facility-drafts'), { recursive: true, force: true });
      for (const [number, slug] of Object.entries(facilityAssetArticles)) {
        const file = join(facilityDir, `${slug}.md`);
        const markdown = readFileSync(file, 'utf8');
        const front = markdown.split('---')[1] || '';
        if (process.env.FACILITY_DRAFT_PREVIEW !== '1' && !/^status:\s*['"]?published['"]?\s*$/m.test(front)) continue;
        const target = join(fileURLToPath(dir), 'images', 'facility-drafts', number);
        mkdirSync(target, { recursive: true });
        // Keep legacy cover URLs available for list cards and existing image links.
        const cover = bodyThumbnailRemovals[slug]?.src ?? '';
        const references = [...`${markdown}\n${cover}`.matchAll(new RegExp(`/images/facility-drafts/${number}/([a-z0-9-]+\\.webp)`, 'g'))].map(match => match[1]);
        for (const asset of new Set(references)) {
          const reviewed = [...bulkVisuals.images, ...publicSectorVisuals.images].find(row => row.publicPath === `/images/facility-drafts/${number}/${asset}`);
          if (reviewed) {
            // Serve the reviewed raster bytes, independent of build-host fonts.
            cpSync(reviewed.file, join(target, asset));
            continue;
          }
          const approvedSvg = join('facility-asset-edits', number, asset.replace(/\.webp$/, '.svg'));
          if (number === '05' && existsSync(approvedSvg)) {
            // Editable SVG master -> optimized WebP at the unchanged public URL.
            // Keep every original facility-assets WebP byte untouched.
            const { default: sharp } = await import('sharp');
            await sharp(readFileSync(approvedSvg), { density: 96 })
              .resize(1440, 1080, { fit: 'fill' })
              .webp({ quality: 86, effort: 6 })
              .toFile(join(target, asset));
          } else {
            const edited = join('facility-asset-edits', number, asset);
            const source = existsSync(edited) ? edited : join('facility-assets', number, asset);
            cpSync(source, join(target, asset));
          }
        }
      }
    },
  },
};

const omitQuestionImages = {
  name: 'omit-unpublished-question-images',
  hooks: {
    'astro:build:done': ({ dir }) => {
      if (process.env.SITE_QUESTION_PRACTICE === 'true') return;
      // The asset pipeline can emit server imports even when no page uses them.
      const sourceIds = new Set(readdirSync('./src/assets/questions', { recursive: true })
        .map(file => file.match(/(?:^|[\\/])(\d{8}_\d{3})\.[^.]+$/)?.[1])
        .filter(Boolean));
      const assetsDir = join(fileURLToPath(dir), '_astro');
      if (!existsSync(assetsDir)) return;
      for (const file of readdirSync(assetsDir)) {
        if (sourceIds.has(file.split('.')[0])) rmSync(join(assetsDir, file), { force: true });
      }
    },
  },
};

const permanentRedirects = {
  ...chapterConsolidations,
  '/computer-literacy/written/computer-basics/copying-moving-files':
    '/computer-literacy/written/computer-basics/recycle-bin-recovery/',
  '/computer-literacy/written/computer-basics/malware-infection-propagation':
    '/computer-literacy/written/computer-basics/malware-prevention/',
  '/computer-literacy/written/computer-basics/print-spooling-queue':
    '/computer-literacy/written/computer-basics/printer-installation-default/',
  '/computer-literacy/written/computer-basics/printer-troubleshooting':
    '/computer-literacy/written/computer-basics/printer-installation-default/',
  '/computer-literacy/written/computer-basics/selecting-files-folders':
    '/computer-literacy/written/computer-basics/recycle-bin-recovery/',
  '/computer-literacy/written/computer-basics/sign-in-and-account-types':
    '/computer-literacy/written/computer-basics/user-accounts-uac/',
  '/fire-safety-manager-level2/written/fire-safety-theory/shared-tank-effective-volume':
    '/fire-safety-manager-level2/written/fire-safety-theory/indoor-hydrant-water-performance/',
  '/industrial-safety/written/construction/steel-frame-scaffold':
    '/industrial-safety/written/construction/steel-pipe-scaffold/',
  '/industrial-safety/written/electrical/body-current':
    '/industrial-safety/written/electrical/ventricular-fibrillation-current/',
  '/industrial-safety/written/electrical/body-current-effect':
    '/industrial-safety/written/electrical/ventricular-fibrillation-current/',
  '/industrial-safety/written/electrical/body-resistance-factors':
    '/industrial-safety/written/electrical/ventricular-fibrillation-current/',
  '/industrial-safety/written/electrical/leakage-breaker-exception':
    '/industrial-safety/written/electrical/leakage-breaker-ratings/',
  '/industrial-safety/written/electrical/leakage-breaker-operation':
    '/industrial-safety/written/electrical/leakage-breaker-ratings/',
  '/industrial-safety/written/electrical/leakage-breaker-types':
    '/industrial-safety/written/electrical/leakage-breaker-ratings/',
  '/industrial-safety/written/mechanical/press-safety-distance':
    '/industrial-safety/written/mechanical/press-device-conditions/',
  '/industrial-safety/written/mechanical/roller-surface-speed':
    '/industrial-safety/written/mechanical/roller-stopping-distance/',
  '/industrial-safety/written/chemical/flameproof-flange-distance':
    '/industrial-safety/written/electrical/gas-group-distance/',
};

const redirectSources = Object.keys(permanentRedirects);

export default defineConfig({
  site: 'https://getpasslab.co.kr',
  compressHTML: true,
  redirects: {},
  integrations: [facilityAssets, omitQuestionImages, sitemap({
    filter: (page) =>
      magazineRoute(new URL(page).pathname)
      && !['intro','jobs','practice','qualifications'].some(category => page.endsWith(`/facility-management/${category}/`))
      && !/^\/facility-management\/(stories|career)\/page\/\d+\/$/.test(new URL(page).pathname)
      &&       !(process.env.FACILITY_DRAFT_PREVIEW === '1' && page.includes('/facility-management/'))
      && !page.includes('/admin')
      && !page.includes('/fire-safety-manager-level2/practice/')
      && !redirectSources.some(source => page.endsWith(source) || page.endsWith(`${source}/`)),
    serialize: item => {
      const lastmod = articleDates.get(new URL(item.url).pathname);
      return lastmod ? { ...item, lastmod } : item;
    },
  }), magazineOutput],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, textCitations],
    }),
  },
});
