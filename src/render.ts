import { portfolioData, siteContent, timelineData } from './content.js';
import type { Award, Education, Experience, Metric, Project, ProjectVideo, ResolvedTimelineEvent, TimelineDate, TimelineEvent } from './types.js';

// The build runs these functions once and writes their HTML into index.html.

function parseYearMonth(ym: TimelineDate): { year: number; month: number } {
    // Accepts "YYYY-MM" or "present"
    if (ym === 'present') {
        const now = new Date();
        return { year: now.getFullYear(), month: now.getMonth() + 1 };
    }
    const [year, month] = ym.split('-');
    return { year: Number(year), month: Number(month) };
}

// Fills in title, institution and logo from the experience or education entry
// the event references, so each detail is maintained in one place.
function resolveTimelineEvent(event: TimelineEvent): ResolvedTimelineEvent {
    const experience = portfolioData.experience.find(entry => entry.id === event.ref);
    const education = portfolioData.education.find(entry => entry.id === event.ref);
    if (experience) {
        return { ...event, title: event.title ?? experience.title,
            institution: event.institution ?? experience.company, logo: experience.logo };
    }
    if (education) {
        return { ...event, title: event.title ?? education.degree,
            institution: event.institution ?? education.institution, logo: education.logo };
    }
    throw new Error(`Timeline event references unknown entry: ${event.ref}`);
}

export function renderTimeline(): string {
    const labels = siteContent.journey;
    const events = timelineData.events.map(resolveTimelineEvent).sort((a, b) => a.start.localeCompare(b.start));
    const monthIndex = (value: TimelineDate): number => {
        const { year, month } = parseYearMonth(value);
        return year * 12 + month - 1;
    };
    const start = Math.floor(Math.min(...events.map(event => monthIndex(event.start))) / 12) * 12;
    const end = Math.ceil(Math.max(...events.map(event => monthIndex(event.end) + 1)) / 12) * 12;
    const position = (month: number): number => (month - start) / (end - start) * 100;
    const years: string[] = [];
    for (let year = start / 12; year < end / 12; year++) {
        years.push(`<span style="--year-position:${position(year * 12)}%">${year}</span>`);
    }
    const milestones = events.map(event => {
        const professional = event.type === 'professional';
        const dates = `${formatMonthYear(event.start)} – ${formatMonthYear(event.end)}`;
        const left = position(monthIndex(event.start));
        const length = position(monthIndex(event.end) + 1) - left;
        return `<li class="journey-milestone journey-${professional ? 'professional' : 'academic'}${event.type === 'exchange' ? ' journey-exchange' : ''}" data-ref="${event.ref}"
            style="--date-position:${left}%;--duration:${length}%">
            <span class="journey-duration" aria-hidden="true"></span>
            <div class="journey-marker">
            <button class="journey-node" id="journey-${event.ref}" type="button" aria-expanded="false"
                aria-controls="journey-detail-${event.ref}" aria-label="${event.institution}, ${event.title}, ${dates}">
                <span class="journey-logo"><img src="${event.logo}" alt="" width="36" height="36" loading="lazy" decoding="async"></span>
                <span class="journey-node-text"><strong>${event.label}</strong></span>
            </button>
            <div class="journey-detail" id="journey-detail-${event.ref}" role="region" aria-labelledby="journey-${event.ref}" hidden>
                <a href="#${professional ? 'experience' : 'education'}" class="journey-detail-link">
                    <span class="journey-detail-brand"><img src="${event.logo}" alt="" width="30" height="30"><span>${event.institution}</span></span>
                    <strong>${event.title}</strong><span class="journey-dates">${dates}</span>
                </a>
            </div>
            </div>
        </li>`;
    }).join('');
    return `<div class="journey-legend"><span>${labels.academic}</span><span>${labels.professional}</span></div>
        <div class="journey-chart"><div class="journey-axis" aria-hidden="true">${years.join('')}</div>
            <ol class="journey-events">${milestones}</ol></div>`;
}

function formatMonthYear(ym: TimelineDate): string {
    if (ym === 'present') return siteContent.journey.present;
    const { year, month } = parseYearMonth(ym);
    const monthsEn = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${monthsEn[month - 1]} ${year}`;
}

function paragraphsHTML(paragraphs: string[], className?: string): string {
    const attribute = className ? ` class="${className}"` : '';
    return paragraphs.map(paragraph => `<p${attribute}>${paragraph}</p>`).join('');
}

function metricsHTML(metrics?: Metric[]): string {
    if (!metrics?.length) return '';
    const items = metrics
        .map(m => `<li><span class="metric-value">${m.value}</span> <span class="metric-label">${m.label}</span></li>`)
        .join('');
    return `<ul class="metrics">${items}</ul>`;
}

// ===================================
// Render Experience Section
// ===================================
export function renderExperience(): string {
    return portfolioData.experience.map(experienceCard).join('');
}

function experienceCard(exp: Experience): string {
    const linkText = siteContent.links.viewWebsite;
    const linkHTML = exp.link
        ? `<a href="${exp.link}" class="project-link" target="_blank" rel="noopener">${linkText}</a>`
        : '';

    const logoHTML = exp.logo
        ? `<img src="${exp.logo}" alt="${exp.company}" class="card-logo" width="48" height="48" loading="lazy" decoding="async">`
        : '';

    return `<div class="card reveal" data-item-id="${exp.id}">
        <div class="card-header">
            <div class="card-header-content">
                ${logoHTML}
                <div>
                    <h3 class="card-title">${exp.title}</h3>
                    <p class="card-subtitle">${exp.company}</p>
                </div>
            </div>
            <div class="card-meta"><span class="card-date">${exp.date}</span><span class="card-location">${exp.location}</span></div>
        </div>
        ${paragraphsHTML(exp.description, 'card-description')}
        ${metricsHTML(exp.metrics)}
        ${linkHTML}
    </div>`;
}

// ===================================
// Render Education Section
// ===================================
export function renderEducation(): string {
    return portfolioData.education.map(educationCard).join('');
}

function educationCard(edu: Education): string {
    const linkText = siteContent.links.viewProgram;
    const linkHTML = edu.link
        ? `<a href="${edu.link}" class="project-link" target="_blank" rel="noopener">${linkText}</a>`
        : '';

    const logoHTML = edu.logo
        ? `<img src="${edu.logo}" alt="${edu.institution}" class="card-logo" width="48" height="48" loading="lazy" decoding="async">`
        : '';

    // Handle honors section separately if it exists
    const honorsHTML = edu.honors
        ? `<p class="card-description card-honors"> ${edu.honors}</p>`
        : '';

    return `<div class="card reveal" data-item-id="${edu.id}">
        <div class="card-header">
            <div class="card-header-content">
                ${logoHTML}
                <div>
                    <h3 class="card-title">${edu.degree}</h3>
                    <p class="card-subtitle">${edu.institution}</p>
                </div>
            </div>
            <div class="card-meta"><span class="card-date">${edu.date}</span><span class="card-location">${edu.location}</span></div>
        </div>
        ${paragraphsHTML(edu.description, 'card-description')}
        ${honorsHTML}
        ${linkHTML}
    </div>`;
}

// ===================================
// Render Projects Section
// ===================================
export function renderProjects(): string {
    return portfolioData.projects.map(projectCard).join('');
}

function mediaLink(href: string, label: string, mediaHTML: string): string {
    return `<a class="work-image" href="${href}" target="_blank" rel="noopener" aria-label="${label}">${mediaHTML}<span class="work-image-expand" aria-hidden="true">↗</span></a>`;
}

// Muted, looping and inline so browsers allow autoplay.
function videoHTML(video: ProjectVideo): string {
    return `<video src="${video.src}" data-poster="${video.poster}" width="${video.width}" height="${video.height}" muted loop playsinline preload="none" aria-label="${video.label}"></video>`;
}

function projectCard(project: Project, index: number): string {
    const labels = siteContent.projects;
    const linkHTML = project.link
        ? `<a href="${project.link}" class="work-link" target="_blank" rel="noopener" aria-label="View code: ${project.title}">View code <span aria-hidden="true">↗</span></a>`
        : `<span class="work-private">${labels.private}</span>`;
    const titleHTML = project.link
        ? `<a href="${project.link}" class="work-title-link" target="_blank" rel="noopener">${project.title}</a>`
        : project.title;
    const imageHTML = `<img src="${project.image}" alt="${project.imageAlt || project.title}" width="${project.imageWidth}" height="${project.imageHeight}" loading="lazy" decoding="async">`;
    const pictureHTML = project.imageWebp
        ? `<picture><source srcset="${project.imageWebpSrcset || project.imageWebp}" sizes="(max-width: 620px) calc(100vw - 2rem), 480px" type="image/webp">${imageHTML}</picture>`
        : imageHTML;
    const mediaHTML = project.videos
        ? project.videos.map(video => mediaLink(video.full ?? video.src, `Open video: ${video.label}`, videoHTML(video))).join('')
        : mediaLink(project.imageWebp ?? project.image, `Open image: ${project.title}`, pictureHTML);
    const creditHTML = project.imageCredit
        ? project.imageCredit.url
            ? `<a class="work-credit" href="${project.imageCredit.url}" target="_blank" rel="noopener nofollow">${project.imageCredit.text}</a>`
            : `<span class="work-credit">${project.imageCredit.text}</span>`
        : '';
    return `<article class="work-card reveal" id="${project.imageId}" aria-labelledby="${project.imageId}-title">
        <figure class="work-figure">
            ${mediaHTML}
            ${creditHTML ? `<figcaption>${creditHTML}</figcaption>` : ''}
        </figure>
        <div class="work-content">
            <p class="work-category"><span class="work-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>${project.category}</p>
            <h3 class="work-title" id="${project.imageId}-title">${titleHTML}</h3>
            <p class="work-deck">${project.summary}</p>
            ${metricsHTML(project.metrics)}
            <div class="work-actions">
                <button class="work-toggle" type="button" aria-expanded="false" aria-controls="${project.imageId}-description">${labels.about}<span aria-hidden="true">+</span></button>
                ${linkHTML}
            </div>
        </div>
        <div class="work-description" id="${project.imageId}-description" hidden>${paragraphsHTML(project.description)}<p class="work-tech"><span class="sr-only">${labels.technologies}: </span>${project.tech}</p></div>
    </article>`;
}

// ===================================
// Render Skills Section
// ===================================
export function renderSkills(): string {
    return Object.entries(portfolioData.skills).map(([category, skills]) => skillCard(category, skills)).join('');
}

// Mapping: skill name (normalized) -> icon file in assets/icons/tech.
// Most are Simple Icons (CC0); JAX uses its official project SVG. Served
// from this repo rather than a CDN: one
// less third party in the critical path, works offline, and no visitor IPs
// leaking to someone else's server. Brand colors are baked into each SVG.
// Skills not in this map render as plain text tags — that's intentional for
// abstract concepts (Deep Learning, Linear Algebra, Robotics, PINNs, etc.)
// and for technologies without a suitable local logo.
const SKILL_ICONS = {
    "python":      "python",
    "c++":         "cplusplus",
    "pytorch":     "pytorch",
    "jax":         "jax",
    "ros":         "ros",
    "git":         "git",
    "docker":      "docker",
    "azure":       "azure"
};

const SKILL_ICON_PATH = 'assets/icons/tech';

function getSkillIcon(skillName: string): string | null {
    const lower = skillName.toLowerCase().trim();
    // Match either exact, or with a space/parenthesis/number right after the key.
    // This prevents false positives like "Robotics" matching "ros", or
    // "Python (Advanced)" still matching "python".
    const entries = Object.entries(SKILL_ICONS).sort(([a], [b]) => b.length - a.length);
    for (const [key, icon] of entries) {
        if (lower === key) {
            return `${SKILL_ICON_PATH}/${icon}.svg`;
        }
        // Allow: "python (advanced)", "ros 2", "sql (postgres)"
        // Disallow: "robotics" matching "ros"
        const nextChar = lower.charAt(key.length);
        if (lower.startsWith(key) && (nextChar === ' ' || nextChar === '(' || /[0-9]/.test(nextChar))) {
            return `${SKILL_ICON_PATH}/${icon}.svg`;
        }
    }
    return null;
}

function skillCard(category: string, skills: string[]): string {
    const skillTags = skills
        .map(skill => {
            const iconUrl = getSkillIcon(skill);
            const iconHTML = iconUrl
                ? `<img src="${iconUrl}" alt="" class="skill-tag-icon" loading="lazy" decoding="async">`
                : '';
            return `<span class="skill-tag${iconUrl ? ' has-icon' : ''}">${iconHTML}${skill}</span>`;
        })
        .join('');

    return `<div class="skill-category reveal">
        <h3>${category}</h3>
        <div class="skill-tags">
            ${skillTags}
        </div>
    </div>`;
}

// ===================================
// Render Awards Section
// ===================================
export function renderAwards(): string {
    return portfolioData.awards.map(awardCard).join('');
}

function awardCard(award: Award): string {
    const linkText = siteContent.links.viewAward;
    const linkHTML = (award.link !== null && award.link !== undefined)
        ? `<a href="${award.link}" class="project-link" target="_blank" rel="noopener">${linkText}</a>`
        : '';

    // Use image if available, otherwise use icon as SVG
    const iconHTML = award.image
        ? `<img src="${award.image}" alt="${award.title}" class="award-image" width="48" height="48" loading="lazy" decoding="async">`
        : `<img src="${award.icon}" alt="${award.title}" class="award-icon-svg" width="48" height="48" loading="lazy" decoding="async">`;

    return `<div class="award-card reveal">
        ${iconHTML}
        <div class="award-content">
            <h3 class="award-title">${award.title}</h3>
            <p class="award-meta"><span class="award-year">${award.year}</span><span class="award-location">${award.location}</span></p>
            <p class="award-description">${award.description}</p>
            ${linkHTML}
        </div>
    </div>`;
}
