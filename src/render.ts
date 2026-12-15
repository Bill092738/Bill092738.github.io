// Turns content.ts into the page's HTML. Runs at build time (vite.config.ts).
import { background, profile, projects, studies, ui, type Language, type Link, type Text } from "./content.ts";
import { loopFigure, quantizationFigure } from "./figures.ts";

const escape = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function renderPage(shell: string, language: Language): string {
  const t = (text: Text) => escape(text[language]);
  const name = escape(profile.name);
  const home = language === "en" ? "/" : "/zh/";
  const mail = `mailto:${profile.email}`;
  const links = (items: Link[]) =>
    `<p class="links">${items.map((l) => `<cds-link href="${escape(l.href)}">${t(l.label)}</cds-link>`).join("")}</p>`;
  const full = "cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-16";

  const head = `<title>${name}</title>
    <meta name="description" content="${t(ui.description)}" />
    <link rel="alternate" hreflang="en" href="https://bill092738.github.io/" />
    <link rel="alternate" hreflang="zh-CN" href="https://bill092738.github.io/zh/" />`;

  const page = `
    <cds-skip-to-content href="#main">${t(ui.skip)}</cds-skip-to-content>
    <cds-header aria-label="${name}">
      <cds-header-name href="${home}" prefix="">${escape(profile.shortName)}</cds-header-name>
      <cds-header-nav menu-bar-label="${name}">
        <cds-header-nav-item href="#research">${t(ui.research)}</cds-header-nav-item>
        <cds-header-nav-item href="#projects">${t(ui.projects)}</cds-header-nav-item>
        <cds-header-nav-item href="#background">${t(ui.background)}</cds-header-nav-item>
        <cds-header-nav-item href="#contact">${t(ui.contact)}</cds-header-nav-item>
      </cds-header-nav>
      <div class="cds--header__global">
        ${
          language === "en"
            ? `<a class="language" href="/zh/" lang="zh-CN" hreflang="zh-CN">中文</a>`
            : `<a class="language" href="/" lang="en" hreflang="en">English</a>`
        }
      </div>
    </cds-header>

    <main id="main">
      <section class="hero">
        <div class="cds--css-grid">
          <div class="cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-9">
            <p class="eyebrow">${t(profile.place)}</p>
            <h1>${name}</h1>
            <p class="lead">${t(profile.lead)}</p>
            <div class="hero-actions">
              <cds-button href="${mail}" size="lg">${t(ui.emailMe)}</cds-button>
              ${profile.cv ? `<cds-button kind="tertiary" href="${profile.cv}" size="lg">${t(ui.cv)}</cds-button>` : ""}
              <cds-button kind="tertiary" href="${profile.github}" size="lg">GitHub</cds-button>
            </div>
          </div>
          <dl class="facts cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-start-11 cds--lg:col-span-6">
            ${profile.facts.map((f) => `<dt>${t(f.term)}</dt><dd>${t(f.text)}</dd>`).join("")}
            <dt>${t(ui.email)}</dt><dd><cds-link href="${mail}">${profile.email}</cds-link></dd>
          </dl>
        </div>
      </section>

      <section id="research" class="section">
        <div class="cds--css-grid"><h2 class="${full}">${t(ui.research)}</h2></div>
        ${studies
          .map(
            (s) => `
        <article class="study cds--css-grid">
          <div class="cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-8">
            <p class="eyebrow">${t(s.status)}</p>
            <h3>${t(s.title)}</h3>
            ${s.subtitle ? `<p class="subtitle">${t(s.subtitle)}</p>` : ""}
            <p>${t(s.summary)}</p>
            <ul class="findings">${s.findings.map((f) => `<li>${t(f)}</li>`).join("")}</ul>
            ${s.scope ? `<p class="scope">${t(s.scope)}</p>` : ""}
            ${links(s.links)}
          </div>
          <div class="cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-8">
            ${s.figure === "quantization" ? quantizationFigure(language) : loopFigure(language)}
          </div>
        </article>`,
          )
          .join("")}
      </section>

      <section id="projects" class="section section--layer">
        <div class="cds--css-grid">
          <h2 class="${full}">${t(ui.projects)}</h2>
          <div class="projects ${full}">
          ${projects
            .map(
              (p) => `
          <cds-tile class="project">
            <h3>${escape(p.name)}</h3>
            <p class="role">${t(p.role)}</p>
            <p>${t(p.summary)}</p>
            <p class="tags">${p.tech.map((x) => `<cds-tag type="gray">${escape(x)}</cds-tag>`).join("")}</p>
            ${links(p.links)}
          </cds-tile>`,
            )
            .join("")}
          </div>
          <p class="${full}"><cds-link href="${profile.github}?tab=repositories">${t(ui.allRepositories)}</cds-link></p>
        </div>
      </section>

      <section id="background" class="section">
        <div class="cds--css-grid">
          <h2 class="${full}">${t(ui.background)}</h2>
          ${background
            .map(
              (group) => `
          <div class="positions cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-8">
            <h3>${t(group.heading)}</h3>
            <ul>
              ${group.positions
                .map(
                  (p) => `
              <li>
                <h4>${t(p.place)}</h4>
                <p>${t(p.title)}</p>
                ${p.details ? `<p>${t(p.details)}</p>` : ""}
                ${p.time ? `<p class="time">${t(p.time)}</p>` : ""}
              </li>`,
                )
                .join("")}
            </ul>
          </div>`,
            )
            .join("")}
        </div>
      </section>
    </main>

    <footer id="contact" class="footer">
      <div class="cds--css-grid">
        <div class="${full}">
          <h2>${t(ui.contact)}</h2>
          <p>${t(ui.contactLead)}</p>
          <p class="links">
            <cds-link href="${mail}">${profile.email}</cds-link>
            <cds-link href="${profile.github}">GitHub</cds-link>
          </p>
          <p class="credit">${t(ui.credit)} <a href="/licenses.txt">${t(ui.licenses)}</a></p>
        </div>
      </div>
    </footer>`;

  return shell.replace("<!--head-->", () => head).replace("<!--page-->", () => page);
}
