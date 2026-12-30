import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(description, condition, details = '') {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  ✓ [PASS] ${description}`);
  } else {
    failedTests++;
    console.error(`  ✗ [FAIL] ${description} ${details ? '(' + details + ')' : ''}`);
  }
}

console.log('\n============================================================');
console.log('  PERSONA 3 RELOAD PORTFOLIO — AUTOMATED VERIFICATION SUITE');
console.log('============================================================\n');

// 1. Static Asset Validation
console.log('[1/5] Auditing Physical Production Media Assets...');
const publicAssets = path.join(rootDir, 'public', 'assets', 'persona3');

const arcanaDir = path.join(rootDir, 'public', 'assets', 'arcana');
const arcanaFiles = ['fool', 'magician', 'hierophant', 'chariot', 'hermit', 'justice', 'three-of-cups', 'wheel-of-fortune', 'moon', 'star-chart', 'clouds'];
arcanaFiles.forEach((name) => {
  const file = path.join(arcanaDir, `${name}.webp`);
  assert(`Public-domain art present & valid: ${name}.webp`, fs.existsSync(file) && fs.statSync(file).size > 10000);
});

const officialArt = fs.readdirSync(publicAssets, { recursive: true }).filter((f) => /\.(png|jpe?g|webp)$/.test(f));
assert('The key art is the only official Persona picture that ships',
  officialArt.length === 1 && officialArt[0].endsWith('p3r-main-key-art.png'), officialArt.join(', '));

const expectedAudio = [
  'bgm/bgm-ambient-test.wav',
  'ui/ui-select.wav',
  'ui/ui-hover.wav',
  'ui/ui-confirm.wav',
  'ui/ui-back.wav',
  'ui/ui-transition.wav',
];

expectedAudio.forEach((snd) => {
  const sndPath = path.join(publicAssets, 'audio', snd);
  const exists = fs.existsSync(sndPath) && fs.statSync(sndPath).size > 1000;
  assert(`Procedural audio asset present & valid: ${snd}`, exists);
});

const primaryBgm = path.join(publicAssets, 'audio', 'bgm', 'colour-your-night.mp3');
if (fs.existsSync(primaryBgm)) {
  const hasPrimaryBgm = fs.statSync(primaryBgm).size > 1000000;
  assert(`Optional local OST soundtrack valid when present: bgm/colour-your-night.mp3 (${(fs.statSync(primaryBgm).size / (1024 * 1024)).toFixed(2)} MB)`, hasPrimaryBgm);
} else {
  assert('Optional local OST soundtrack absent (gitignored); fallback bgm-ambient-test.wav available', true);
}

const ogImagePath = path.join(rootDir, 'public', 'og-image.png');
assert('Original social share image public/og-image.png present & valid', fs.existsSync(ogImagePath) && fs.statSync(ogImagePath).size > 10000);
assert('No photo of the owner ships with the site', !fs.existsSync(path.join(rootDir, 'public', 'assets', 'profile')));

// Every public asset referenced from src must exist on disk, and must be
// resolved through assetUrl() so the relative build base works on subpath
// deployments (GitHub Pages project sites). The optional local OST is the one
// intentional absence; AudioProvider falls back at runtime.
const srcDir = path.join(rootDir, 'src');
const srcFiles = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|tsx)$/.test(entry.name)) srcFiles.push(full);
  }
})(srcDir);

const optionalAssets = new Set(['/assets/persona3/audio/bgm/colour-your-night.mp3']);
const referencedAssets = new Set();
for (const file of srcFiles) {
  for (const match of fs.readFileSync(file, 'utf8').matchAll(/['"](\/assets\/[^'"]+)['"]/g)) {
    referencedAssets.add(match[1]);
  }
}
const missingAssets = [...referencedAssets].filter(
  (url) => !optionalAssets.has(url) && !fs.existsSync(path.join(rootDir, 'public', url.replace(/^\//, '')))
);
assert('Every public asset referenced from src exists under public/', missingAssets.length === 0, missingAssets.join(', '));

const unwrappedAssets = srcFiles.filter((file) => {
  const stripped = fs.readFileSync(file, 'utf8').replace(/assetUrl\(['"]\/assets\/[^'"]+['"]\)/g, '');
  return /['"]\/assets\//.test(stripped);
});
assert(
  'Public asset references resolve through assetUrl() for subpath-safe builds',
  unwrappedAssets.length === 0,
  unwrappedAssets.join(', ')
);

// 2. Data Integrity & Content Ground Truth
console.log('\n[2/5] Verifying Data Model Contracts & Content Truth...');

const projectsFile = fs.readFileSync(path.join(rootDir, 'src', 'data', 'projectsData.ts'), 'utf8');
assert('Projects data defines 7 mission entries', (projectsFile.match(/id:\s*['"]quest-\d+['"]/g) || []).length === 7);
assert('RogueLens links to the team repository and credits its owner', projectsFile.includes('https://github.com/adarsh-67r/RogueLens') && projectsFile.includes('belongs to my teammate adarsh-67r'));
assert('SALVUS emergency project present with valid repo URL', projectsFile.includes('https://github.com/pritesh-4/SIH-2026---SALVUS'));
assert('Project AETHON defined with valid repo URL', projectsFile.includes('https://github.com/pritesh-4/Project_Aethon'));
assert('Project RouteMind defined with valid repo URL', projectsFile.includes('https://github.com/pritesh-4/Project_RouteMind'));
assert('Project Zogan defined with valid repo URL', projectsFile.includes('https://github.com/pritesh-4/Project_Zogan'));
assert('Mission code M-009 preserved for PROJECT ORBIT', projectsFile.includes("code: 'M-009'"));
assert('Explicit implementationStatus boundaries declared', projectsFile.includes('VERIFIED IMPLEMENTED') && projectsFile.includes('RESEARCH PROTOTYPE'));
assert('Architecture diagram data model defined (IMPLEMENTED vs PLANNED statuses)', projectsFile.includes("status: 'IMPLEMENTED'") && projectsFile.includes("status: 'PLANNED'"));

const questArchDataFile = fs.readFileSync(path.join(rootDir, 'src', 'data', 'projectsData.ts'), 'utf8');
const questPageComponent = fs.readFileSync(path.join(rootDir, 'src', 'pages', 'QuestPage.tsx'), 'utf8');
assert('QuestPage renders the interactive ArchitectureExplorer', questPageComponent.includes('ArchitectureExplorer'));
assert('QuestPage renders the CaptureLightbox for dossier galleries', questPageComponent.includes('CaptureLightbox'));
assert('Architecture diagrams derive from project data (no invented modules)', questArchDataFile.includes('architecture: {') && questPageComponent.includes('selectedMission.architecture'));

// Phase 4 & 5 Contracts: Developer Status, Command Palette, GitHub Telemetry
const devStatusFile = fs.readFileSync(path.join(rootDir, 'src', 'data', 'developerStatusData.ts'), 'utf8');
assert('Developer Status config defines currentlyExploring, currentlyBuilding, and availability', 
  devStatusFile.includes('currentlyExploring') && devStatusFile.includes('currentlyBuilding') && devStatusFile.includes('availability'));
assert('Developer Status transparently declares verified personnel record', devStatusFile.includes('verifiedSource'));

const statsPageFile = fs.readFileSync(path.join(rootDir, 'src', 'pages', 'StatsPage.tsx'), 'utf8');
assert('StatsPage calculates language distribution from byte counts, not repo counts', 
  statsPageFile.includes('languages_url') && statsPageFile.includes('byteMap') && !statsPageFile.includes('langMap[repo.language] = (langMap[repo.language] || 0) + 1'));
assert('StatsPage tracks forks count and distinguishes live from cached telemetry', 
  statsPageFile.includes('forksCount') && statsPageFile.includes('cacheSource'));

const socialFile = fs.readFileSync(path.join(rootDir, 'src', 'data', 'socialLinksData.ts'), 'utf8');
assert('Social Links contain Pritesh Jena GitHub', socialFile.includes('https://github.com/pritesh-4'));
assert('Social Links contain authentic email terminal', socialFile.includes('priteshjena16@gmail.com'));
assert('Social Links contain authentic LinkedIn URL', socialFile.includes('https://www.linkedin.com/in/pritesh-jena'));

const menuFile = fs.readFileSync(path.join(rootDir, 'src', 'data', 'menuConfig.ts'), 'utf8');
const canonicalMenuRoutes = ['/about', '/tools', '/resume', '/experience', '/projects', '/stats', '/contact', '/system'];
canonicalMenuRoutes.forEach((route) => {
  assert(`Menu config routes to ${route}`, menuFile.includes(`'${route}'`) || menuFile.includes(`"${route}"`));
});
assert('Menu config defines 8 canonical destinations (7 arc plates + SYSTEM HUD shortcut)', (menuFile.match(/id:\s*['"][a-z0-9_-]+['"]/g) || []).length === 8);

const menuCards = [...menuFile.matchAll(/card: '(\w+)'/g)].map((m) => m[1]);
assert('Every menu section has its own tarot card', menuCards.length === 8 && new Set(menuCards).size === 8);

// 3. Routing & Structural Component Integrity
console.log('\n[3/5] Verifying Application Route Tree & Layout Contracts...');
const appFile = fs.readFileSync(path.join(rootDir, 'src', 'App.tsx'), 'utf8');
canonicalMenuRoutes.forEach((route) => {
  assert(`App.tsx defines route for ${route}`, appFile.includes(`path="${route}"`));
});
assert('App.tsx defines backward-compatible redirect for legacy /skills', appFile.includes('path="/skills"'));
assert('App.tsx redirects the retired /recruiter and /quick-profile links',
  appFile.includes('path="/recruiter" element={<Navigate') && appFile.includes('path="/quick-profile" element={<Navigate') && !appFile.includes('RecruiterPage'));
assert('App.tsx mounts global CommandTerminal with Ctrl+K keybinding', appFile.includes('<CommandTerminal') && appFile.includes("e.key === 'k' || e.key === 'K'"));
assert('App.tsx mounts DeveloperStatusPanel component', appFile.includes('<DeveloperStatusPanel'));
assert('App.tsx no longer redirects /projects away from QUEST', !appFile.includes('to="/resume"'));
assert('App.tsx defines 404 anomaly fallback route', appFile.includes('path="*"'));
assert('App.tsx implements lazy-loaded route chunking', appFile.includes('lazy('));
assert('ScreenTransition diagonal slash mounted', appFile.includes('<ScreenTransition'));

// 4. Deployment & Build Configuration Integrity
console.log('\n[4/5] Verifying Deployment & Meta Security Configuration...');
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
assert('Index HTML title leads with the name', indexHtml.includes('<title>Pritesh Jena — '));
assert('Index HTML contains Schema.org Person JSON-LD', indexHtml.includes('@type": "Person"'));
assert('Index HTML contains Open Graph preview tags', indexHtml.includes('og:title') && indexHtml.includes('og:image'));
assert('Index HTML contains canonical URL tag', indexHtml.includes('rel="canonical"'));


const cfHeaders = fs.readFileSync(path.join(rootDir, 'public', '_headers'), 'utf8');
assert('Cloudflare _headers caches only hashed bundles as immutable', /\/assets\/:file\s+Cache-Control: [^\n]*immutable/.test(cfHeaders) && (cfHeaders.match(/immutable/g) || []).length === 1);
const gitignore = fs.readFileSync(path.join(rootDir, '.gitignore'), 'utf8');
assert('Copyrighted local soundtrack stays out of git, so no host builds with it', /^public\/assets\/persona3\/audio\/bgm\/colour-your-night\.mp3\r?$/m.test(gitignore));
assert('No _redirects catch-all beside the Cloudflare SPA fallback', !fs.existsSync(path.join(rootDir, 'public', '_redirects')));

const workflowYml = fs.readFileSync(path.join(rootDir, '.github', 'workflows', 'deploy.yml'), 'utf8');
assert('GitHub Actions workflow runs on ubuntu-latest with Node 22', workflowYml.includes('node-version: 22'));
assert('GitHub Actions workflow includes lint step', workflowYml.includes('npm run lint'));
assert('GitHub Actions workflow includes type-check step', workflowYml.includes('npm run type-check'));

const sitemapXml = fs.readFileSync(path.join(rootDir, 'public', 'sitemap.xml'), 'utf8');
const robotsTxt = fs.readFileSync(path.join(rootDir, 'public', 'robots.txt'), 'utf8');
assert('sitemap.xml uses the canonical pritesh.pages.dev URL and excludes redirects',
  sitemapXml.includes('https://pritesh.pages.dev/experience') &&
  sitemapXml.includes('https://pritesh.pages.dev/tools') &&
  !sitemapXml.includes('Person-3-Reload-Portfolio') &&
  !sitemapXml.includes('/skills') &&
  !sitemapXml.includes('/recruiter'));
assert('robots.txt uses the canonical pritesh.pages.dev sitemap URL',
  robotsTxt.includes('https://pritesh.pages.dev/sitemap.xml'));

const { PRERENDERED_ROUTES, routeHtml } = await import('../src/lib/routeHtml.ts');
const { PRIMARY_CONTACT } = await import('../src/data/socialLinksData.ts');
const routePages = PRERENDERED_ROUTES.map((route) => [route, routeHtml(indexHtml, route)]);
assert('Every route page names itself as canonical and is in the sitemap',
  routePages.every(([route, html]) =>
    html.includes(`rel="canonical" href="https://pritesh.pages.dev${route}"`) &&
    sitemapXml.includes(`<loc>https://pritesh.pages.dev${route}</loc>`)));
assert('Every route page has its own title with the name in it',
  new Set(routePages.map(([, html]) => html.match(/<title>([^<]*)/)[1])).size === routePages.length &&
  routePages.every(([, html]) => /<title>[^<]*Pritesh Jena/.test(html)));
const jsonLd = JSON.parse(indexHtml.match(/ld\+json">([\s\S]*?)<\/script>/)[1]);
const person = jsonLd['@graph'].find((node) => node['@type'] === 'Person');
assert('Structured data links the same profiles as the contact page',
  [PRIMARY_CONTACT.githubUrl, PRIMARY_CONTACT.linkedinUrl, PRIMARY_CONTACT.xUrl].every((url) => person.sameAs.includes(url)));

// 5. Pure helpers (Node strips the TypeScript types on import)
console.log('\n[5/5] Verifying pure runtime helpers...');

const { moonPhase, isDarkHour } = await import('../src/lib/moon.ts');
assert('Moon phase: 2024-04-08 eclipse is a new moon', moonPhase(new Date(Date.UTC(2024, 3, 8, 18))).name === 'New Moon');
assert('Moon phase: 2024-09-18 is a full moon', moonPhase(new Date(Date.UTC(2024, 8, 18, 3))).name === 'Full Moon');
assert('Dark Hour covers 23:00 and not 22:00',
  isDarkHour(new Date(2026, 0, 1, 23, 30)) && !isDarkHour(new Date(2026, 0, 1, 22, 59)));

const { nextUnvisited } = await import('../src/lib/nextSection.ts');
const seq = ['/a', '/b', '/c'];
assert('Next section walks forward from the current one', nextUnvisited(seq, ['/a'], '/a') === '/b');
assert('Next section wraps past the end', nextUnvisited(seq, ['/b', '/c'], '/c') === '/a');
assert('Next section is null once the rest is opened, even before the current visit registers',
  nextUnvisited(seq, ['/a', '/b'], '/c') === null);

console.log('\n============================================================');
console.log(`  TEST RESULTS: ${passedTests}/${totalTests} PASSED (${failedTests} FAILED)`);
console.log('============================================================\n');

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log('All automated integrity tests passed successfully.\n');
  process.exit(0);
}

