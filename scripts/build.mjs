import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

const SITE = '_site';
const BROWSER_SCRIPTS = ['main.js', 'lens.js', 'theme.js'];
const UNPUBLISHED_ASSETS = /^(SOURCES\.md|\.DS_Store|fpv_.*\.mp4|topdown_.*\.mp4|cv\.(?!pdf$).*)$/;

execFileSync('npx', ['tsc'], { stdio: 'inherit' });
const render = await import('../dist/render.js');
const sections = {
    timeline: render.renderTimeline(),
    projects: render.renderProjects(),
    experience: render.renderExperience(),
    education: render.renderEducation(),
    skills: render.renderSkills(),
    awards: render.renderAwards(),
};

let page = readFileSync('index.html', 'utf8');
for (const [name, html] of Object.entries(sections)) {
    const slot = `<!-- render:${name} -->`;
    if (page.split(slot).length !== 2) throw new Error(`index.html needs exactly one ${slot}`);
    page = page.replace(slot, () => html);
}

rmSync(SITE, { recursive: true, force: true });
mkdirSync(`${SITE}/dist`, { recursive: true });
writeFileSync(`${SITE}/index.html`, page);
cpSync('styles.css', `${SITE}/styles.css`);
cpSync('assets', `${SITE}/assets`, { recursive: true, filter: source => !UNPUBLISHED_ASSETS.test(basename(source)) });
for (const script of BROWSER_SCRIPTS) cpSync(`dist/${script}`, `${SITE}/dist/${script}`);
