import { assertBodyThumbnailsRemoved } from './read-facility-body-thumbnails.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { parse } from 'parse5';

const component = 'src/components/FacilityCard.astro';
const retiredLogoThumbnails = JSON.parse(fs.readFileSync('src/config/retiredFacilityLogoThumbnails.json', 'utf8'));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

// Approved listing-only thumbnails for career and standalone facility articles.
// The older publication guards still compare against their original exact source bytes.
export const careerThumbnailRows = [
  { id: 'electromechanical-vs-facility-technician', category: 'career', publishedAt: '2026-12-02', relatedFrom: '/facility-management/practice/apartment-water-leak/', hash: '36d1ef40c379655dd29dea64aa5f1efd26a14147cc544bc985492dadc63538bd' },
  { id: 'apartment-water-leak', category: 'practice', publishedAt: '2026-12-02', relatedFrom: '/facility-management/career/electromechanical-vs-facility-technician/', assetDirectory: 'images/facility-practice/list-thumbnails', hash: '592400d22364488bd9c885e2b9a87c076ecfd0344b021f825e5dea7655a4e055' },
  { id: 'electrical-safety-manager-dismissal', category: 'qualifications', publishedAt: '2026-12-02', relatedFrom: '/facility-management/qualifications/fire-safety-manager-appointment-after-hire/', assetDirectory: 'images/facility-qualifications/list-thumbnails', hash: 'fa470b710980564f0eb2bd8d496701a923efdc65cb053c9da6e3b77e0ffd2abf' },
  { id: 'fire-safety-manager-appointment-after-hire', category: 'qualifications', publishedAt: '2026-12-02', relatedFrom: '/facility-management/qualifications/electrical-safety-manager-dismissal/', assetDirectory: 'images/facility-qualifications/list-thumbnails', hash: '380a4de42ae7584ca006ed3d725becb4cb5c82dc0b000cd3b6b9a74869564b1e' },
  { id: 'facility-utility-factory-maintenance', category: 'career', publishedAt: '2026-11-30', relatedFrom: '/facility-management/career/facility-career-start/', hash: '156c1314ba6ab2f5184ce7a1cdd709668f9da97a9b95d7fae35d7773749f267c' },
  { id: 'daegonggong', category: 'intro', publishedAt: '2026-11-29', relatedFrom: '/facility-management/stories/wastewater-treatment-facilities/', hash: '2ff36bf3f0a92445219706910f098535f5dde7c8cfec60c7835629b2f5f9539a' },
  { id: 'wastewater-treatment-facilities', category: 'stories', publishedAt: '2026-11-29', relatedFrom: '/facility-management/intro/daegonggong/', assetDirectory: 'images/facility-series/list-thumbnails-3x2', hash: '8dc6953e2ff5fc9a664d9b6856913adcd951f4a18fc18afbc3325992ad304bed' },
  { id: 'appointment-allowance', category: 'qualifications', publishedAt: '2026-11-29', relatedFrom: '/facility-management/stories/wastewater-treatment-facilities/', assetDirectory: 'images/facility-qualifications/list-thumbnails', hash: '914a1f7df17ee21e5e60b6e9b47caf6b8d08fe576ad7d6eed9f5371c2f2a2dd1' },
  { id: 'gaeawigong', category: 'intro', relatedFrom: '/facility-management/intro/musugi/', hash: '48679a2d8cf8009ec8811add1514eb0a09710c360b90baafc088de978ec2197e' },
  { id: 'gamdan-work', category: 'intro', relatedFrom: '/facility-management/intro/musugi/', hash: 'd857f4b0ad082b23eb3a9e0601af317270814392184d931babd5ff7321ed80a1' },
  { id: 'what-is-facility-management', category: 'career', listingCategory: 'intro', relatedFrom: '/facility-management/career/first-job/', hash: 'a63821cbe49185131975367e468fbd6130c1417cf6c7cb351662649f95669863' },
  { id: 'boiler-inspection-manager', category: 'qualifications', onHome: false, relatedFrom: '/facility-management/qualifications/statutory-appointment-overlap/', assetDirectory: 'images/facility-qualifications/list-thumbnails', hash: 'c914167830dffb0f7b109160902cac539757c8e1a2c0d887c03a415ab9892340' },
  { id: 'mechanical-career-records', category: 'qualifications', onHome: false, relatedFrom: '/facility-management/career/facility-career-start/', assetDirectory: 'images/facility-qualifications/list-thumbnails', hash: 'b980500f46f71126b5cb48826a5fcead9c54ce5d2ace51b28def62de37b57bb8' },
  { id: 'mechanical-maintainer-levels', category: 'qualifications', onHome: false, relatedFrom: '/facility-management/qualifications/mechanical-career-records/', assetDirectory: 'images/facility-qualifications/list-thumbnails', hash: '7255501a6887b73dcf54620e0a5c8241b0982412c93694dc651d8fae6e619e86' },
  { id: 'statutory-appointments', category: 'qualifications', onHome: false, relatedFrom: '/facility-management/intro/musugi/', assetDirectory: 'images/facility-qualifications/list-thumbnails', hash: 'fee8ae81443c0e881ad8ff2aff2174d243d1e30449ea06121512c74adc627fb4' },
  { id: 'hanfms', hash: '06d23f06efdbe503ed8c97963d5d45044fbaa1de6762bc5074d1aeb307ce7cbd' },
  { id: 'kamcofmc', hash: '51ec2f69c43093d424b607a3b932db9e52a06631b323546b14aaff8fafff80dd' },
  { id: 'korailtech', hash: 'ae18863c3d7f3f7a52a61b899062a83d6b9bef80809de9f76c3870277a755f76' },
  { id: 'postal-facilities', hash: '5e88d8dcb28c2818741dc8c3030c3a86dda700dc3a340d5d2577c1f07bc469e6' },
  { id: 'what-is-facility-management', category: 'intro', routeCategory: 'career', relatedFrom: '/facility-management/career/first-job/', hash: 'a63821cbe49185131975367e468fbd6130c1417cf6c7cb351662649f95669863' },
  { id: 'musugi', category: 'intro', relatedFrom: '/facility-management/career/facility-career-start/', hash: 'cee2416bbdebb87a52d3bf78c928d4e6bf38444cb06dc3c7f702957f7defef59' },
  { id: 'facility-career-start', category: 'career', relatedFrom: '/facility-management/intro/musugi/', hash: '44fa62e219a65406e87723c52b8f88fec906e1a86d292d5e147614951db0e684' },
  { id: 'mechanical-maintainer-grace-period', category: 'qualifications', assetDirectory: 'images/facility-qualifications/list-thumbnails', hash: '14301d635cb00e930aa90fddca5215f2eea951ea484ab7677ed34b1049da48dc' },
  { id: 'refrigeration-safety-manager', category: 'qualifications', onHome: false, assetDirectory: 'images/facility-qualifications/list-thumbnails', hash: '0c0226a612cc600809ccf71cda7e19974ddc7133ae3bd13d217f78cd4323c829' },
  { id: 'statutory-appointment-overlap', category: 'qualifications', onHome: false, assetDirectory: 'images/facility-qualifications/list-thumbnails', hash: 'e743c2ee056efc1a867b639d2dc8314e16671450578a261ea652f401790b965c' },
].map(row => ({
  ...row,
  publicFile: `public/${row.assetDirectory ?? 'images/facility-career/list-thumbnails'}/${row.id}.webp`,
  outputFile: `dist/${row.assetDirectory ?? 'images/facility-career/list-thumbnails'}/${row.id}.webp`,
  route: `/facility-management/${row.routeCategory ?? row.category ?? 'jobs'}/${row.id}/`,
}));
export const careerThumbnailPublicFiles = careerThumbnailRows.map(row => row.publicFile);
export const careerThumbnailOutputFiles = careerThumbnailRows.filter(row => !retiredLogoThumbnails[row.id]).map(row => row.outputFile);
export const communityReleaseArticles = careerThumbnailRows.filter(row => row.publishedAt);

// The old four logo mappings are restored in memory for historical guards only.
export function beforeRetiredFacilityLogoMappings(file, bytes) {
  if (file !== component) return bytes;
  const blob = b => createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
  assert.equal(blob(bytes), '7922f70fc72d7e177a64cc598703562263d8401a', 'exact current logo-free card source');
  const anchor = "  'sasugoldae': ['/images/facility-series/list-thumbnails-3x2/sasugoldae.webp', 1536, 1024],\n";
  const text = bytes.toString('utf8');
  assert.equal(text.split(anchor).length,2,'unique logo mapping insertion point');
  const legacy = ['hanfms','kamcofmc','korailtech','postal-facilities'].map(id => "  '"+id+"': ['/images/facility-career/list-thumbnails/"+id+".webp', 1536, 1024],\n").join('');
  const original = Buffer.from(text.replace(anchor,legacy+anchor));
  assert.equal(blob(original),'146509af2ad878b78e2bcdce47b515a00d24f215','immutable predecessor card source');
  return original;
}

// Reconstruct only the approved mapping lines before checking historical
// exact file hashes. Missing or modified mappings still fail the guards.
function removeThumbnailMappings(file, bytes, rows) {
  if (file !== component) return bytes;
  let text = bytes.toString('utf8');
  for (const row of rows) {
    const line = `  '${row.id}': ['${row.publicFile.replace(/^public/, '')}', 1536, 1024],\n`;
    assert.equal(text.split(line).length, 2, `${file}: exact approved ${row.id} thumbnail mapping`);
    text = text.replace(line, '');
  }
  return Buffer.from(text);
}

export function beforeFacilityEntryThumbnails(file, bytes) {
  return removeThumbnailMappings(file, bytes, careerThumbnailRows.filter(row => row.category));
}

export function beforeFacilityCareerThumbnails(file, bytes) {
  return removeThumbnailMappings(file, bytes, careerThumbnailRows.filter(row => !row.category));
}

const nodes = node => [node, ...(node.childNodes || []).flatMap(nodes)];
const attr = (node, name) => node?.attrs?.find(row => row.name === name)?.value;

export async function assertFacilityCareerThumbnails() {
  assertBodyThumbnailsRemoved();
  beforeRetiredFacilityLogoMappings(component,fs.readFileSync(component));
  const { default: sharp } = await import('sharp');
  const load = path => nodes(parse(fs.readFileSync(`dist${path}index.html`, 'utf8')));
  for (const row of careerThumbnailRows) {
    const fallback = retiredLogoThumbnails[row.id];
    const copies = [[row.publicFile, 'source']];
    if (fallback) {
      assert(!fs.existsSync(row.outputFile), `${row.id}: retired branded asset must not be published`);
      const meta = await sharp(fs.readFileSync(`dist${fallback}`)).metadata();
      assert.deepEqual([meta.format, meta.width, meta.height], ['webp', 1440, 1080], `${row.id}: existing editorial fallback`);
    } else copies.push([row.outputFile, 'built']);
    for (const [file, kind] of copies) {
      const bytes = fs.readFileSync(file);
      assert.equal(sha(bytes), row.hash, `${row.id}: approved ${kind} image bytes`);
      assert(bytes.length < 160_000, `${row.id}: optimized WebP`);
      const meta = await sharp(bytes).metadata();
      assert.deepEqual([meta.format, meta.width, meta.height], ['webp', 1536, 1024], `${row.id}: 3:2 WebP`);
    }
    const listing = `/facility-management/${row.listingCategory ?? row.category ?? 'jobs'}/`;
    const pages = [listing];
    if (row.category && row.onHome !== false) pages.push('/facility-management/');
    if (row.relatedFrom) pages.push(row.relatedFrom);
    for (const page of pages) {
      const card = load(page).find(node => node.tagName === 'a' && attr(node, 'href') === row.route && attr(node, 'class')?.split(' ').includes('facility-card'));
      assert(card, `${page}: card for ${row.route}`);
      const img = nodes(card).find(node => node.tagName === 'img');
      assert.equal(attr(img, 'src'), fallback ?? row.publicFile.replace(/^public/, ''), `${row.id}: listing thumbnail`);
      assert.deepEqual([attr(img, 'width'), attr(img, 'height')], fallback ? ['1440', '1080'] : ['1536', '1024'], `${row.id}: image aspect reservation`);
    }
    const article = load(row.route);
    const thumbnailFolder = row.publicFile.slice('public'.length, row.publicFile.lastIndexOf('/') + 1);
    assert(!article.some(node => node.tagName === 'meta' && attr(node, 'property') === 'og:image' && attr(node, 'content')?.includes(thumbnailFolder)), `${row.id}: original social image preserved`);
    const body = row.category ? nodes(article.find(node => node.tagName === 'article')) : article;
    assert(!body.some(node => node.tagName === 'img' && attr(node, 'src')?.includes(thumbnailFolder)), `${row.id}: original article images preserved`);
  }
}
