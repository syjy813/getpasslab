import { beforePublicCopyrightEdits } from './read-public-copyright-edits.mjs';
import {beforePendingRelease,seriesSourceAdditions,seriesOutputAdditions} from './read-pending-release.mjs';
import {beforeSasugoldae, sasugoldaeSourceAdditions, sasugoldaeOutputAdditions} from './read-sasugoldae-release.mjs';
import {hotelRelease, assertHotelRelease} from './read-hotel-two-parter-release.mjs';
assertHotelRelease();
import { episode00Release, assertEpisode00Release, approvedBorderlessHeroStyle, episode00Integration } from './read-hobyeongbaekma-publication.mjs';
import { integratedImageStyles } from './hobyeongbaekma-integrated-images.mjs';
assertEpisode00Release();
import {bulkVisuals,beforeBulkVisuals,assertBulkVisuals,bulkOutput} from './read-facility-bulk-visuals.mjs';
// The original facility-publication fingerprint is kept immutable in
// docs/audits/2026-10-31-facility-launch/review.json.gz.
// The approved editorial UI and current unified navy branding pin exact source blobs.
// Preserve exact old bytes for everything else, the complete output page/URL
// inventory, and all original facility assets. Reviewed image derivatives are pinned separately. Generated HTML changes
// globally when the common header and footer change; verify its semantics via
// SEO/public-content checks and 4-width browser QA, not obsolete HTML hashes.
import { beforeBrandSeoSource } from './before-brand-seo.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { facilityReview, beforeFacilityLaunch } from './read-before-facility-launch.mjs';
import {thumbnailPublicFiles, thumbnailMasterFiles, assertHobyeongbaekmaListThumbnails} from './read-hobyeongbaekma-list-thumbnails.mjs';
import {careerThumbnailPublicFiles, communityReleaseArticles, assertFacilityCareerThumbnails} from './read-facility-career-thumbnails.mjs';
import {storyThumbnail3x2PublicFiles, storyThumbnail3x2MasterFiles, assertStoryThumbnails3x2} from './read-story-thumbnails-3x2.mjs';
import { publicSectorVisuals, visualDerivativeFiles, beforePublicSectorVisuals, assertPublicSectorVisuals, visualOutput } from './read-public-sector-visuals.mjs';
import { electricSourceAdditions, electricOutputAdditions, assertElectricRelease } from './read-electric-release.mjs';

assertPublicSectorVisuals();
assertBulkVisuals();
await assertHobyeongbaekmaListThumbnails();
await assertFacilityCareerThumbnails();
await assertStoryThumbnails3x2();
assertElectricRelease();

const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const gitBlob = bytes => createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
const walk = dir => fs.existsSync(dir)
  ? fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
      entry.isDirectory() ? walk(dir + '/' + entry.name) : [dir + '/' + entry.name])
  : [];
// Accept the reviewed learning UI and chapter source blobs while preserving facility asset and URL checks.
// Preserve the complete historical inventory except the explicitly approved
// chapter holds. Never exempt any facility route or unrelated asset.
const holdFile = 'src/config/chapterPublicationHolds.json';
const heldOutput = new Set(fs.existsSync(holdFile) ? JSON.parse(fs.readFileSync(holdFile,'utf8')).map(route => 'dist'+route+'index.html') : []);
for (const file of heldOutput) assert(!fs.existsSync(file),file+': held chapter must not be emitted');
const learningReleaseBlobs = {
  "src/content/chapters/safety-management/frequency-severity-indicator.md": "db65dad3cb96b1d8740625355ff8545ee3ef8924",
  "src/content/chapters/safety-management/frequency-rate.md": "e44809054936b36b370ae47b63d2cb7677f1a167",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-theory/pump-circulation-relief-valve.md": "d78d24016dbc22e5df3c949f6927beb3b6bb9bf4",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-practice/pump-test-piping-valves.md": "2450559ec9ad23ecfeca72bf90858e8c5ec8aeea",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-practice/pump-manual-auto-reading.md": "75ec07aa8c0af834e0c13fcbf3f62bf565a696ce",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-practice/pump-control-panels-states.md": "2f1e527771d6e813e8a649d28ce28625f0985356",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-practice/preaction-panel-state-reading.md": "6eb67974e3ff54fce58e451f9e9a2422246a9c95",
  "src/content/chapters/ergonomics/series-parallel-reliability.md": "26d376743887053fb8e8f9dfd78c00f995871af5",
  "src/content/chapters/ergonomics/quantitative-assessment-items.md": "a6d3581ddcb9b3297d3983df61e6eafe944aa818",
  "src/content/chapters/ergonomics/qualitative-assessment-items.md": "4d88b2d77ffa756a87ea01627cbbe16ab74fca46",
  "src/content/chapters/ergonomics/mttf.md": "b0a345a8d2c07fe719d315d4855ced208acab3e3",
  "src/content/chapters/energy-management/thermal-equipment/environmental-pollution-control.md": "48dd4282e5575cbf7734bb6f4306d0e61c8ead7f",
  "src/content/chapters/energy-management/thermal-equipment/boiler-accessory-equipment.md": "2e95de231449e7e7e911048548e7293bed62af7f",
  "src/content/chapters/electrical/grounding-targets.md": "3187726c40995be1208cd72adc2c1affb1735ad4",
  "src/content/chapters/electrical/grounding-exemption.md": "c74f7f0c2b05c50fdb56609747f4b04c9e32e643",
  "src/content/chapters/computer-literacy/written/spreadsheets/worksheet-selection-groups.md": "113004fe71c99ed84afc313ea097b3af2047a38f",
  "src/content/chapters/computer-literacy/written/spreadsheets/workbook-worksheet-creation.md": "bb921f224308d845aad98fb93e6b5f9874620912",
  "src/content/chapters/computer-literacy/written/computer-basics/storage-sense.md": "e485d1a24a2ba09e7cce817fc2f2bbcd726c8ee8",
  "src/content/chapters/computer-literacy/written/computer-basics/disk-error-checking.md": "7e9c78a96abe18caa7e51fbea9122f988a619748",
  "src/content/chapters/computer-literacy/written/computer-basics/disk-cleanup.md": "481d771d802df923733564ab77ae31f4c7aa2647",
  "src/content/chapters/chemical/fire-suppression-principles.md": "b9f533c02fb7153bace1fde1a16773aee36d152a",
  "src/content/chapters/chemical/extinguisher-effects.md": "a3f455c16ce40c1ce832764a2f8cdbb1140d57ab",
  "src/content/chapters/mechanical/press-safety-distance.md": "77c1505ae604d2215cb21cba9f397fb36e067614",
  "src/content/chapters/mechanical/press-device-conditions.md": "a3c4e9df6aa1c29225341f1b93c97d8869bccd10",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-theory/stored-pressure-extinguisher-gauge.md": "cb5556dbf17bb5768602f9acecf67d24676cf1dc",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-theory/shared-tank-effective-volume.md": "af2029922cc91f69490580cc19026eff40e4ddba",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-theory/self-inspection-types-schedule.md": "45b1aeb6368b0aa8b55f18f289517350b9277b74",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-theory/inspection-report-repair-records.md": "c690e752937ea819e8ff1fde3d586c9a0aef1c30",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-theory/indoor-hydrant-water-performance.md": "29df35c2bc1cc806dce621118b49f844702aa3fe",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-theory/extinguisher-types-ratings.md": "5bfd1b9622698db5dc2dd5b9c5139b4d01e7d762",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-theory/extinguisher-service-life.md": "2ce81588eede0f7869b16b259418503c347cd2f0",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-theory/detector-types-principles.md": "b0f2a154e112bc87b75d2231d74a0eb163258599",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-theory/detector-placement-count.md": "ba542c9568255b1cbbaaeb8aa6558fba39361002",
  "src/content/chapters/electrical/ventricular-fibrillation-current.md": "950eff136d8b638ee5006e871add0ba068ed82b5",
  "src/content/chapters/electrical/leakage-breaker-types.md": "a40dbd1589a8116ee51446f97ba6b83e52472d6d",
  "src/content/chapters/electrical/leakage-breaker-ratings.md": "6e6053304175a2285f299a496de80cea5358cea9",
  "src/content/chapters/electrical/leakage-breaker-operation.md": "61304c26b6b1761e4aad56adc78320c04af75d39",
  "src/content/chapters/electrical/leakage-breaker-exception.md": "f481156cdb5ea655e35d2e47f0cbe0747178df72",
  "src/content/chapters/electrical/body-resistance-factors.md": "4c6a7823e52b710be8513f91fcdacee8916abf1d",
  "src/content/chapters/electrical/body-current.md": "c22ca73cb7992612a43b4adacbb448e00f5af0f0",
  "src/content/chapters/electrical/body-current-effect.md": "d5f5f6150ba31228b88a3605e81d1a4f6d5c954f",
  "src/content/chapters/construction/steel-pipe-scaffold.md": "e755fba58642115b9d056dc4a936f45cf33650d1",
  "src/content/chapters/construction/steel-frame-scaffold.md": "2812c761377c7c9948c1dd6741bddc5e18212d07",
  "src/content/chapters/computer-literacy/written/computer-basics/user-accounts-uac.md": "3e1fdd21963df83a306418ebf0a1903c1acdaa94",
  "src/content/chapters/computer-literacy/written/computer-basics/sign-in-and-account-types.md": "7be5db9d7790f74b93e478a6aee21c338b233b35",
  "src/content/chapters/computer-literacy/written/computer-basics/selecting-files-folders.md": "1189ff6bd9deaf33753044d2798956c164f3a75d",
  "src/content/chapters/computer-literacy/written/computer-basics/recycle-bin-recovery.md": "15e9e828e4db4e921c5e9dbad11a0394ee9b839a",
  "src/content/chapters/computer-literacy/written/computer-basics/printer-troubleshooting.md": "a825482deffcc74e927ccf3e44eabb22f76281a2",
  "src/content/chapters/computer-literacy/written/computer-basics/printer-installation-default.md": "e63bc6228405d5d782e67df227516bbddea1c49c",
  "src/content/chapters/computer-literacy/written/computer-basics/print-spooling-queue.md": "0b83b571cfc4531437e92796914a821e949ad2b0",
  "src/content/chapters/computer-literacy/written/computer-basics/malware-prevention.md": "269ee3ebcb70ccd73c1d929be354e5358cbc7ceb",
  "src/content/chapters/computer-literacy/written/computer-basics/malware-infection-propagation.md": "d1007f1c88c60e6fd606c7c8e7fbf88cfe15f95b",
  "src/content/chapters/computer-literacy/written/computer-basics/ddos-service-disruption.md": "f8946e99df0ff583bb8900227a6f16151f72af92",
  "src/content/chapters/computer-literacy/written/computer-basics/copying-moving-files.md": "d861ed0b66396aadcfad65a7559bf3de3c994d58",
  "src/config/chapterConsolidations.json": "77f4ed8879affab51323a942f00c019c15336ec3",
  "src/content/chapters/chemical/fire-classification.md": "73161d5c08b47a475ff8cb37f0111626e77a0c01",
  "src/content/chapters/computer-literacy/written/computer-basics/drive-optimization.md": "2b6149f7f9d1e8ff8ad1bbd0d76ad3bf27db6df4",
  "src/content/chapters/computer-literacy/written/spreadsheets/worksheet-rename-move-copy-delete.md": "ff7d324106785366a83b509244502941f3c500a5",
  "src/content/chapters/electrical/grounding-types.md": "da83fb9f1051b9820f32bfc47248c2a4f805460d",
  "src/content/chapters/energy-management/thermal-equipment/boiler-protection-devices.md": "232bd4f15eb4269efcc88a8954bedce47029a678",
  "src/content/chapters/ergonomics/reliability-rt.md": "3b437056bbfe7ca051b54f6242178f2da6667639",
  "src/content/chapters/ergonomics/safety-assessment-basic-principles.md": "f936c0f82fffbc85b184293554c59a1abbdfc8d2",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-practice/preaction-cross-zone-test.md": "106f6150311724e9098b812296370cb965c8a86d",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-practice/pump-performance-tests.md": "3f22a9060fda7fcb570af5565c15266f5f550fdd",
  "src/content/chapters/safety-management/severity-rate.md": "8c5e51cf53ce5792897462efe512cf06d40dc3f4",
  "src/components/Footer.astro": "b998df43b782363a3d8897c37137d6a3d4be5b57",
  "src/components/GNB.astro": "11c07c9b70d3611a3a1b17368190a63601f11efd",
  "src/config/certifications.ts": "562326e857473b752bea7f253f93662c494469c9",
  "src/content/chapters/computer-literacy/written/computer-basics/computer-specifications.md": "1c54695809afa47bc9cb7ecdd8202977b875d601",
  "src/content/chapters/computer-literacy/written/computer-basics/cpu-operations-control.md": "1d5aaf4d9ca15371be1b094dc2bc2906d31aa4df",
  "src/content/chapters/construction/soil-collapse-prevention.md": "140dac8391dbf07a767ce9fbd1810cdfd7b48198",
  "src/content/chapters/energy-management/thermal-equipment/boiler-control-systems.md": "72378004cefd1a1c543e4c7165f3e912c1b9c2a0",
  "src/content/chapters/energy-management/thermal-equipment/boiler-efficiency-heat-balance.md": "616a121181b5233a471c8efe5a80e9788e861e2b",
  "src/content/chapters/energy-management/thermal-equipment/boiler-operation-maintenance.md": "013a8340a6a5d70c4b994238122a28d49e47f588",
  "src/content/chapters/energy-management/thermal-equipment/boiler-types-construction.md": "cd288afa988e39c9e66d1cea0420c3e2c2a7752f",
  "src/content/chapters/energy-management/thermal-equipment/boiler-water-treatment.md": "edfb912f26e95144bfc65689f394672bd9341842",
  "src/content/chapters/ergonomics/illuminance-luminance-reflectance.md": "10bf101580b558a3476f605d9d7325d480796471",
  "src/content/chapters/safety-management/safety-education-hours.md": "b1ebf2b339f7484391a210842d57c0babb5633ca",
  "src/pages/[cert]/[exam]/[subject]/[slug].astro": "4a1ec3a95454d1706d16441911a8d47aa40df77e",
  "src/pages/[cert]/[exam]/[subject]/index.astro": "23284f91dbf86a134932176fae603bc1c64ef01d",
  "src/pages/[cert]/[exam]/index.astro": "f65d7e97fd58d95e4b01d6802c6533e3aa2d76ed",
  "src/pages/[cert]/index.astro": "1b9fde42df998d3db3400824270f4a42ba8e5a53",
  "src/pages/about.astro": "40b3ee97d42b2b7eef46f4e329738edc306e4dd2",
  "src/pages/certifications/index.astro": "1e62b60bc1b0d9ae1f637683364528b58af09a1d",
  "src/pages/fire-safety-manager-level2/practice/index.astro": "7b8ce917113f4f53609544804842a23f1d85da65",
  "src/pages/index.astro": "7e9b711d8ac723ae1939229adb98970ff305c9ee", // Render the facility magazine directly at the root.
  "src/pages/practice-data/[cert].json.ts": "f1b0ba79b4e1fa9a6a7e5084ae23c109c8ae1008",
  "src/styles/catalog.css": "55e02d8a98d2066cfb20185a52fc64b51262f4c8",
  "src/config/publicFeatures.ts": "48ff652f24263a36d9aa8b82ec5deda01801f500",
  ...JSON.parse(fs.readFileSync('docs/audits/2026-12-11-chapter-consolidations/source-blobs.json', 'utf8')),
  ...JSON.parse(fs.readFileSync('docs/audits/2026-12-11-chapter-expansion/source-blobs.json', 'utf8')),
  // 2026-12-12 public chapter corrections and bundled KaTeX styles.
  "src/content/chapters/construction/excavation-slope-standard.md": "6e392473a8f1ebae9c555bb488c75f5ec7e5a10f",
  "src/content/chapters/construction/safety-management-cost.md": "f7fc67a4e7457537b682cd18f1a618e63d95e4dd",
  "src/content/chapters/ergonomics/fta-procedure.md": "9b992dd78b330f9cf762f3755048c3a48999d4db",
  "src/content/chapters/fire-safety-manager-level2/fire-safety-theory/self-inspection-types-schedule.md": "5d74c5f780af73c90b8437b3496eb72cbc75c7ce",
  "src/content/chapters/safety-management/heinrich-domino-theory.md": "9c779415ba92f4bdf0f44d59402f9d02443b54b9",
  "src/content/chapters/safety-management/risk-reduction-priority.md": "8c59d516e4c3f44dff4f3777dca6ac8ad3c56218",
  "src/content/chapters/safety-management/safety-education-hours.md": "c5657ff7278252ff200e14af34a509527aa5206f",
  "src/layouts/BaseLayout.astro": "9762b74542799a1d9320181d45e2ac465f69f459",
  "src/layouts/ChapterLayout.astro": "33f85d5c37a1305392e13899d06652767a3e49a0",
  ...(fs.existsSync(holdFile) ? {
    'src/content.config.ts':'020740341c58b28b7b9639a1b39d4de850a2a094',
    'src/pages/[cert]/[exam]/[subject]/[slug].astro':'a7a668f2197a35f819aaf4b380693c77da9b2adf',
    'src/pages/fire-safety-manager-level2/practice/index.astro':'26ff7cdf41d3274dd7cffc9b591b1b91afaadea2',
    'src/config/chapterPublicationHolds.json':'6026c7bf5dcaf37e02271366937f2c3dbf287aab',
  } : {}),
};
const isLearningReleaseSource = file =>
  Object.hasOwn(learningReleaseBlobs, file) && gitBlob(beforePublicCopyrightEdits(file, fs.readFileSync(file))) === learningReleaseBlobs[file];
if (isLearningReleaseSource('src/pages/index.astro')) {
  assert.equal(hash(fs.readFileSync('dist/index.html')), hash(fs.readFileSync('dist/facility-management/index.html')),
    'the root serves the facility magazine HTML directly');
}
if (fs.existsSync('src/config/publicFeatures.ts')) {
  assert(isLearningReleaseSource('src/config/publicFeatures.ts'), 'approved learning release configuration');
}
// The footer was already excluded from the historical IA guard; pin its pre-brand bytes explicitly.
if (!isLearningReleaseSource('src/components/Footer.astro')) assert.equal(gitBlob(beforeBrandSeoSource('src/components/Footer.astro', fs.readFileSync('src/components/Footer.astro'))), '63bf1f5cbefc6cd2c281650624ac3a3e1ae8de8c', 'footer: only approved brand changes');
const editorialBlobs = {
  'src/pages/[cert]/[exam]/[subject]/index.astro': '25ee38cc20c29e28d7542b70761c4d8b120e72f1',
  'src/pages/[cert]/[exam]/index.astro': '3e648acef59825aa1430431775e1226989605ab3',
  'src/styles/global.css': 'e7f9f2be4236cdbc22ed681c1d26359e1148a5f2',
  'src/components/GNB.astro': 'b349aba310092b9170fe6b13db4c55742431370d',
  'src/layouts/BaseLayout.astro': '339bb8e75ad977a91d4cfafcc2181146060caa42',
  'src/pages/index.astro': '3359904eb7683b843b6c026a68c30ca3fcb73541',
  'public/favicon.svg': '035e5d8687d0c001e2cf16f5f83b3fb7a592bc90',
  'public/favicon-approved-v1.png': 'd5c235158422531435a64d924804fe92b6c01724',
  'src/pages/certifications/index.astro': '125799ae05dc3918bd43b16babbdcfd9bf1fc043',
  'src/styles/catalog.css': 'd8746932ed2a569cd78c00c29f413339a4c4ac62',
  'src/components/Footer.astro': '1c21ee8122b0e7a2bbd5eac8c1c1f5d3538f5867',
  'src/components/FacilityCard.astro': hotelRelease.nativeChanges['src/components/FacilityCard.astro'].blob,
  'src/layouts/FacilityArticleLayout.astro': hotelRelease.nativeChanges['src/layouts/FacilityArticleLayout.astro'].blob,
  'src/pages/facility-management/index.astro': 'f609c910d1b89037253da9923d38f714fa6d7ec7',
  'src/styles/facility.css': episode00Release.facilityStyleBlob,
  'src/pages/facility-management/[category]/index.astro': 'c6e86be311d7f72fc212e32f0e3ce691b0d17239',
  'src/styles/serviceNavigation.css': '70771c73d5d84bfb34466a4daab369017a95d537',
};
// SEO link recovery is limited to the two certification index breadcrumbs.
// Reverse only the approved text/link substitutions before checking the
// original UI fingerprints; unrelated edits must still fail the guard.
const oldCertificationCrumb = '      <span>{certification.name}</span><span class="sep">/</span>';
const linkedCertificationCrumb = '      <a href={withBase(`/${certification.slug}/`)}>{certification.name}</a><span class="sep">/</span>';
const oldSingleSubjectCrumb = [
  '      {isSingleSubjectExam ? (',
  '        <span class="current">{examDefinition.name}</span>',
  '      ) : (',
].join('\n');
const linkedSingleSubjectCrumb = [
  '      {isSingleSubjectExam ? (',
  '        <>',
  '          <a href={withBase(`/${certification.slug}/${examDefinition.slug}/`)}>{examDefinition.name}</a><span class="sep">/</span>',
  '          <span class="current">{subject.name}</span>',
  '        </>',
  '      ) : (',
].join('\n');
const approvedSeoBreadcrumbs = new Map([
  ['src/pages/[cert]/[exam]/index.astro', [[linkedCertificationCrumb, oldCertificationCrumb]]],
  ['src/pages/[cert]/[exam]/[subject]/index.astro', [
    [linkedCertificationCrumb, oldCertificationCrumb],
    [linkedSingleSubjectCrumb, oldSingleSubjectCrumb],
  ]],
]);

const draftManifest = JSON.parse(fs.readFileSync('docs/audits/2026-11-04-facility-drafts/draft-manifest.json'));
const publicationFile = 'docs/audits/2026-11-05-facility-publication/manifest.json';
const publication = fs.existsSync(publicationFile) ? JSON.parse(fs.readFileSync(publicationFile)) : null;
const newArticlePaths = publication ? Object.values(JSON.parse(fs.readFileSync('docs/audits/2026-11-04-facility-drafts/site-article-map.json'))).map(row => 'dist'+row.path+'index.html') : [];
const hospitalRelease = JSON.parse(fs.readFileSync('docs/audits/2026-11-11-hospital-two-parter/manifest.json'));
const hospitalSourceAdditions = new Set(hospitalRelease.articles.flatMap(row => [row.source, row.image]));
const hospitalOutputAdditions = new Set(hospitalRelease.articles.map(row => 'dist'+row.route+'index.html'));
const departmentStoreRelease = JSON.parse(fs.readFileSync('docs/audits/2026-11-12-department-store-two-parter/manifest.json'));
const departmentStoreSourceAdditions = new Set(departmentStoreRelease.articles.flatMap(row => [row.source, row.image]));
const departmentStoreOutputAdditions = new Set(departmentStoreRelease.articles.map(row => 'dist'+row.route+'index.html'));
const martRelease = JSON.parse(fs.readFileSync('docs/audits/2026-11-12-mart-two-parter/manifest.json'));
const martSourceAdditions = new Set(martRelease.articles.flatMap(row => [row.source, row.image]));
const martOutputAdditions = new Set(martRelease.articles.map(row => 'dist'+row.route+'index.html'));
const hospitalExtraRelease = JSON.parse(fs.readFileSync('docs/audits/2026-11-13-hospital-ep2-3/manifest.json'));
const hospitalExtraSourceAdditions = new Set(hospitalExtraRelease.articles.flatMap(row => [row.source, row.image]));
const hospitalExtraOutputAdditions = new Set(hospitalExtraRelease.articles.map(row => 'dist'+row.route+'index.html'));
// These shared navigation files changed under the five-category IA. Their new
// rendered behavior and preservation of all 24 article URLs are checked by
// scripts/check-facility-ia.mjs. Retain original byte guards for all other files.
const facilityIAFiles = new Set([
  'src/components/FacilityIcon.astro',
  'src/components/Footer.astro',
  'src/components/GNB.astro',
  'src/config/facility.ts',
  'src/content.config.ts',
  'src/layouts/FacilityArticleLayout.astro',
  'src/pages/facility-management/[category]/index.astro',
  'src/pages/facility-management/index.astro',
  'src/styles/facility.css',
]);
const facilityIANewRoutes = new Set([
  'dist/facility-management/intro/index.html',
  'dist/facility-management/stories/index.html',
]);
for (const [file, sha] of Object.entries({...draftManifest.source, ...publication?.source, ...draftManifest.assets})) {
  assert.equal(hash(beforeBulkVisuals(file,fs.readFileSync(file))), sha, file + ': pinned reviewed draft');
}
const newlyPublishedContent = new Set([
  ...communityReleaseArticles.flatMap(({id, route}) => [`src/content/facility/${id}.md`, `dist${route}index.html`]),
  'src/content/facility/gaeawigong.md',
  'dist/facility-management/intro/gaeawigong/index.html',
  'src/content/facility/gamdan-work.md',
  'dist/facility-management/intro/gamdan-work/index.html',
  'src/content/facility/mechanical-maintainer-grace-period.md',
  'dist/facility-management/qualifications/mechanical-maintainer-grace-period/index.html',
  'src/content/facility/refrigeration-safety-manager.md',
  'dist/facility-management/qualifications/refrigeration-safety-manager/index.html',
  'src/content/facility/statutory-appointment-overlap.md',
  'dist/facility-management/qualifications/statutory-appointment-overlap/index.html',
  'src/content/facility/musugi.md',
  'src/content/facility/facility-career-start.md',
  'dist/facility-management/intro/musugi/index.html',
  'dist/facility-management/career/facility-career-start/index.html',
]);
for (const path of newlyPublishedContent) assert(fs.existsSync(path), path + ': new approved content route exists');
const cavitationAsset="public/images/energy-management/boiler-feed-pump-cavitation-v2.webp";
if(fs.existsSync(cavitationAsset)){
  assert.equal(hash(fs.readFileSync(cavitationAsset)), '9927a6bcebd898245b8589d6287b79f4812b28cef94e9a747891bd23b906b54c', 'reviewed cavitation WebP bytes');
  assert.equal(hash(fs.readFileSync(cavitationAsset.replace(/^public\//,'dist/'))), '9927a6bcebd898245b8589d6287b79f4812b28cef94e9a747891bd23b906b54c', 'built cavitation WebP bytes');
}
const readingShare = 'src/components/ReadingShare.astro';
if (fs.existsSync(readingShare)) {
  assert.equal(hash(fs.readFileSync(readingShare)), '7624861a6d93b2ae525cd4c29b11c70c4d751e890a14cc56bd03d98c3a341cc4', 'reviewed reading share component');
}
const rightsReviewAdditions = {
  'public/licenses/KaTeX-fonts-OFL.txt': 'fc32e7cf29f42a2d1b3cf45f2cdadacf874c3c06',
 'public/fonts/Pretendard-LICENSE.txt':'c0592ca0072da4537bdc064eb935d88e9bb4361d',
 'public/licenses/KaTeX-LICENSE.txt':'37c6433e3bedca7a97e08fe35d98582a5f7bac0c',
 'src/config/retiredFacilityLogoThumbnails.json':'b2fc9dccc4b2b944d4392996e927e5b4a08a755a',
};
for(const [file,expected] of Object.entries(rightsReviewAdditions)) assert.equal(gitBlob(fs.readFileSync(file)),expected,file+': exact rights-review addition');
const files = [
  ...walk('src'),
  ...walk('public'),
  ...walk('dist').filter(file => /\.(html|xml)$/.test(file)),
// Daily GA4 snapshots are validated by their dedicated analytics workflow, not UI fingerprints.
] .filter(file => !Object.hasOwn(rightsReviewAdditions,file) && !(file === holdFile && isLearningReleaseSource(file)) && !(file === 'src/config/chapterConsolidations.json' && isLearningReleaseSource(file)) && file !== cavitationAsset && file !== readingShare && file !== 'src/config/publicFeatures.ts' && !newlyPublishedContent.has(file) && !electricSourceAdditions.includes(file) && !electricOutputAdditions.includes(file) && !seriesSourceAdditions.includes(file) && !seriesOutputAdditions.includes(file) && file !== 'src/data/facility-page-views.json' && !thumbnailPublicFiles.includes(file) && !careerThumbnailPublicFiles.includes(file) && !storyThumbnail3x2PublicFiles.includes(file) && !facilityIAFiles.has(file) && !facilityIANewRoutes.has(file) && !sasugoldaeSourceAdditions.includes(file) && !sasugoldaeOutputAdditions.includes(file) && !Object.hasOwn(hotelRelease.additions, file) && !hotelRelease.outputAdditions.includes(file) && !Object.hasOwn(episode00Release.additions, file) && !episode00Release.outputAdditions.includes(file) && !hospitalSourceAdditions.has(file) && !hospitalOutputAdditions.has(file) && !departmentStoreSourceAdditions.has(file) && !departmentStoreOutputAdditions.has(file) && !martSourceAdditions.has(file) && !martOutputAdditions.has(file) && !hospitalExtraSourceAdditions.has(file) && !hospitalExtraOutputAdditions.has(file) && !Object.hasOwn(draftManifest.source, file) && !newArticlePaths.includes(file)).sort();
assert.deepEqual(files, Object.keys(facilityReview.current).filter(file => !facilityIAFiles.has(file) && !heldOutput.has(file)).sort(), 'same non-IA source and public URL inventory');
const reviewedEditorialPaths = [];
let generated = 0;
for (const file of files) {
  if (isLearningReleaseSource(file)) {
    if (Object.hasOwn(editorialBlobs, file)) reviewedEditorialPaths.push(file);
    continue;
  }
  const bytes = beforeSasugoldae(file, beforePublicSectorVisuals(file, beforeBulkVisuals(file, beforeBrandSeoSource(file, beforePublicCopyrightEdits(file, fs.readFileSync(file))))));
  if (Object.hasOwn(editorialBlobs, file)) {
    if (file === 'src/styles/facility.css') {
      const originalFacilityCss=fs.readFileSync(episode00Integration.previousStyle,'utf8')+integratedImageStyles;
      assert.equal(bytes.toString('utf8'),originalFacilityCss+approvedBorderlessHeroStyle,'only approved borderless hero CSS appended');
      assert.equal(gitBlob(Buffer.from(originalFacilityCss)), editorialBlobs[file], file + ': original approved UI blob');
    } else if (file === 'src/layouts/FacilityArticleLayout.astro') {
      const current=bytes.toString('utf8');
      assert.equal(current.split("const showSourceList = !article.id.startsWith('hobyeongbaekma');").length,2,file + ': exact hobyeongbaekma source visibility extension');
      const historical=Buffer.from(current.replace("const showSourceList = !article.id.startsWith('hobyeongbaekma');","const showSourceList = !['hobyeongbaekma', 'hobyeongbaekma-hotel-despair', 'hobyeongbaekma-hotel-hope'].includes(article.id);"));
      assert.equal(gitBlob(historical), editorialBlobs[file], file + ': approved UI baseline with series source visibility extension');
    } else if (file === 'src/components/FacilityCard.astro') {
      const current=bytes.toString('utf8');
      const departmentStoreCovers="  'hobyeongbaekma-department-store-despair': '/images/facility-series/ep3-1-department-store-despair/01-hero.webp',\n  'hobyeongbaekma-department-store-hope': '/images/facility-series/ep3-2-department-store-hope/01-hero.webp',\n";
const martCovers="  'hobyeongbaekma-mart-despair': '/images/facility-series/ep4-1-mart-despair/01-hero.webp',\n  'hobyeongbaekma-mart-hope': '/images/facility-series/ep4-2-mart-hope/01-hero.webp',\n";
      const hospitalCovers="  'hobyeongbaekma-hospital-despair': '/images/facility-series/ep2-1-hospital-despair/01-hero.webp',\n  'hobyeongbaekma-hospital-hope': '/images/facility-series/ep2-2-hospital-hope/01-hero.webp',\n";
      const hospitalExtraCover="  'hobyeongbaekma-hospital-large-university': '/images/facility-series/ep2-3-hospital-large/01-hero.webp',\n";
      assert.equal(current.split(departmentStoreCovers).length,2,file + ': exact department-store cover additions');
      assert.equal(current.split(hospitalCovers).length,2,file + ': exact hospital cover additions');
      assert.equal(current.split(hospitalExtraCover).length,2,file + ': exact hospital ep.2-3 cover addition');
      assert.equal(current.split("const coverSize = article.id.startsWith('hobyeongbaekma') ? [1440, 1080] : article.id === 'first-job' ? [1447, 1087] : [1448, 1086];").length,2,file + ': series cover size rule');
      const historical=Buffer.from(current.replace(departmentStoreCovers,'').replace(martCovers,'').replace(hospitalCovers,'').replace(hospitalExtraCover,'').replace("const coverSize = article.id.startsWith('hobyeongbaekma') ? [1440, 1080] : article.id === 'first-job' ? [1447, 1087] : [1448, 1086];","const coverSize = ['hobyeongbaekma', 'hobyeongbaekma-hotel-despair', 'hobyeongbaekma-hotel-hope'].includes(article.id) ? [1440, 1080] : article.id === 'first-job' ? [1447, 1087] : [1448, 1086];"));
      assert.equal(gitBlob(historical), editorialBlobs[file], file + ': approved card baseline with hospital and department-store cover extensions');
    } else if (file === 'src/styles/global.css') {
      // Preserve the pinned previous CSS and allow only removal of the two heading exceptions.
      const removed = "/* Keep recurring explanatory headings quiet while retaining exam and navigation emphasis. */\n.chapter-page article>h2:is(#핵심-개념,#절차-및-판별-기준){background:transparent;padding-left:calc(10px + var(--space-2));padding-right:0}\n.chapter-page article>h2:is(#핵심-개념,#절차-및-판별-기준)::before{left:0}\n";
      const current = bytes.toString('utf8');
      // The exact predecessor must be reconstructible; unrelated edits still fail.
      if (gitBlob(bytes) !== editorialBlobs[file]) {
        const marker = ".chapter-page article h2::before{position:absolute;left:var(--space-4);top:calc(var(--space-3) + .1em)}\n";
        assert.equal(current.split(marker).length, 2, file + ': exact heading marker rule');
        assert(!current.includes(removed), file + ': removed heading exception');
        assert.equal(gitBlob(Buffer.from(current.replace(marker, marker + removed))), editorialBlobs[file], file + ': only approved H2 exception removal');
      }
    } else if (approvedSeoBreadcrumbs.has(file)) {
      let historical = bytes.toString('utf8');
      for (const [current, original] of approvedSeoBreadcrumbs.get(file)) {
        assert.equal(historical.split(current).length, 2, `${file}: exact approved SEO breadcrumb change`);
        historical = historical.replace(current, original);
      }
      assert.equal(gitBlob(Buffer.from(historical)), editorialBlobs[file], `${file}: original UI preserved beyond approved links`);
    } else {
      assert.equal(gitBlob(bytes), editorialBlobs[file], file + ': approved UI blob');
    }
    assert.notEqual(hash(bytes), facilityReview.current[file], file + ': changed from publication snapshot');
    reviewedEditorialPaths.push(file);
  } else if (file.startsWith('dist/')) {
    // Exact rendered HTML bytes change on every page due to shared GNB/footer.
    // The page inventory is still exact; SEO/link/browser tests cover contents.
    generated++;
  } else {
    let baselineBytes = bytes;
    if (file === 'src/pages/privacy.astro') {
      const policy = bytes.toString('utf8');
      const copy = 'Kakao AdFit 광고를 제공하는 기간에는 광고 운영과 성과 측정에 AdFit을 이용합니다. 광고가 표시되는 페이지에서';
      const previous = '서비스는 광고 제공과 광고 성과 측정을 위해 Kakao AdFit을 사용합니다. AdFit 광고가 표시되는 페이지에서';
      assert.equal(policy.split(copy).length, 2, file + ': approved AdFit disclosure');
      baselineBytes = Buffer.from(policy.replace(copy, previous));
    }
    assert.equal(hash(baselineBytes), facilityReview.current[file], file + ': unmodified native source/public bytes');
    if (facilityReview.changes[file]) {
      assert.equal(hash(beforeFacilityLaunch(file, baselineBytes)), facilityReview.changes[file].beforeSHA256,
        file + ': original publication delta');
    }
  }
}
assert.deepEqual(reviewedEditorialPaths.sort(), Object.keys(editorialBlobs).filter(file => !facilityIAFiles.has(file)).sort(), 'other reviewed UI and favicon changes preserved');

const assets = walk('facility-assets').filter(file => !thumbnailMasterFiles.includes(file) && !storyThumbnail3x2MasterFiles.includes(file) && !Object.hasOwn(draftManifest.assets, file)).sort();
assert.deepEqual(assets, Object.keys(facilityReview.assets).sort(), 'original image inventory');
for (const file of assets) assert.equal(hash(fs.readFileSync(file)), facilityReview.assets[file], file + ': original image');

const editRows = [
  ...JSON.parse(fs.readFileSync('docs/audits/2026-11-03-facility-image-border/image-edits.json')).edits,
  ...JSON.parse(fs.readFileSync('docs/audits/2026-11-04-facility-gnb-image/image-edits.json')).edits,
];
const edits = new Map();
for (const row of editRows) {
  assert(!edits.has(row.source), 'no duplicate edited source');
  assert.equal(row.file, row.source.replace('facility-assets/', 'facility-asset-edits/'), 'same image identity');
  assert.equal(row.sourceSHA256, facilityReview.assets[row.source], 'approved original fingerprint');
  assert.equal(hash(fs.readFileSync(row.source)), row.sourceSHA256, 'original preserved');
  assert.equal(hash(fs.readFileSync(row.file)), row.sha256, 'reviewed derivative');
  edits.set(row.source, row);
}
assert.equal(edits.size, 12, 'eleven bottom-brand edits and one hand correction');
// Source SVGs are the approved editable masters for 05. Existing original WebPs remain immutable;
// the Astro build renders WebP files at the SAME three public URLs.
const facility05Masters = new Map([
  ['facility-assets/05/01-public-sector-hero.webp', ['facility-asset-edits/05/01-public-sector-hero.svg', '9bfa7b4ed1614597c8a3a4627929a64c6277e36f']],
  ['facility-assets/05/02-employer-types.webp', ['facility-asset-edits/05/02-employer-types.svg', '5f5cf07544e75f5543ecbd591ec0e2c5ef9ec5c2']],
  ['facility-assets/05/04-pay-data-comparison.webp', ['facility-asset-edits/05/04-pay-data-comparison.svg', 'b2981e016b006a6ee2ce0a6bca9e82ea35f7ca75']],
]);
for (const [source, [masterPath, sha]] of facility05Masters) {
  assert.equal(gitBlob(fs.readFileSync(masterPath)), sha, masterPath + ': approved vector master');
  assert.equal(hash(fs.readFileSync(source)), facilityReview.assets[source], source + ': original unchanged');
  const svg = fs.readFileSync(masterPath, 'utf8');
  assert.match(svg, /viewBox="0 0 1440 1080"/, masterPath + ': 4:3 source geometry');
  assert.equal((svg.match(/GetPassLab/g) || []).length, 1, masterPath + ': single brand');
  assert.equal((svg.match(/font-size="64"/g) || []).length, 1, masterPath + ': 64px headline');
  assert.equal((svg.match(/font-size="30"/g) || []).length, 1, masterPath + ': 30px subtitle');
  assert(!svg.includes('시설의 모든 것 05'), masterPath + ': no decorative chapter badge');
}
assert.deepEqual(
  walk('facility-asset-edits').sort(),
  [...editRows.map(row => row.file), ...[...facility05Masters.values()].map(row => row[0]), ...visualDerivativeFiles].sort(),
  'exact derivative + editable SVG master inventory',
);
const { default: sharp } = await import('sharp');
const generatedMasterWebps = new Map();
for (const [source, [masterPath]] of facility05Masters) {
  const webp = await sharp(fs.readFileSync(masterPath), { density: 96 })
    .resize(1440, 1080, { fit: 'fill' }).webp({ quality: 86, effort: 6 }).toBuffer();
  const meta = await sharp(webp).metadata();
  assert.equal(meta.format, 'webp', source + ': optimized webp');
  assert.equal(meta.width, 1440, source + ': width');
  assert.equal(meta.height, 1080, source + ': height');
  generatedMasterWebps.set(source, hash(webp));
}
const newImagePaths = publication ? new Set(Object.keys(publication.assets).map(file=>file.replace('facility-assets/','dist/images/facility-drafts/'))) : new Set();
for(const row of publicSectorVisuals.images){
  assert.equal(hash(fs.readFileSync(visualOutput(row))),row.sha256,'reviewed visual is served: '+row.publicPath);
  if(row.existing)generatedMasterWebps.set('facility-assets/05/'+row.publicPath.split('/').at(-1),row.sha256);
  else newImagePaths.add(visualOutput(row));
}
for(const row of bulkVisuals.images){if(!row.existing)newImagePaths.add(bulkOutput(row));else generatedMasterWebps.set('facility-assets/'+row.publicPath.split('/').slice(-2).join('/'),row.sha256);}
const served = walk('dist/images/facility-drafts').filter(file=>!newImagePaths.has(file)).sort();
assert.deepEqual(served, Object.keys(facilityReview.publishedAssets).sort(), 'same 22 public image URLs');
const servedEdits = new Set();
for (const [file, row] of Object.entries(facilityReview.publishedAssets)) {
  const edited = edits.get(row.source);
  const generated = generatedMasterWebps.get(row.source);
  assert.equal(hash(fs.readFileSync(file)), generated ?? (edited ? edited.sha256 : row.sha256), file + ': intended served image');
  assert.equal(hash(fs.readFileSync(row.source)), row.sha256, file + ': original source preserved');
  if (edited || generated) servedEdits.add(row.source);
}
assert.deepEqual([...servedEdits].sort(), [...new Set([...edits.keys(), ...facility05Masters.keys(), ...publicSectorVisuals.images.filter(r=>r.existing).map(r=>'facility-assets/05/'+r.publicPath.split('/').at(-1)), ...bulkVisuals.images.filter(r=>r.existing&&Number(r.publicPath.split('/')[3])<6).map(r=>'facility-assets/'+r.publicPath.split('/').slice(-2).join('/'))])].sort(), 'every derivative is actually served');
assert.equal(served.length, 22, 'all 22 approved public image URLs retained');
console.log('[Facility UI source guard] PASS', files.length - generated, 'native files,', generated,
  'rendered HTML/XML paths,', Object.keys(editorialBlobs).length, 'pinned UI/brand blobs, 24 originals and 3 historical masters preserved; 5 current public-sector visuals verified');
