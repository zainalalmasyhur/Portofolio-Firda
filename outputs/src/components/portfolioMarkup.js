const listItems = (items) => items.map((item) => `<li>${item}</li>`).join("");

const cards = (items) =>
  items
    .map(
      (item) => `
        <article class="info-card">
          <span>${item.period}</span>
          <h3>${item.title}</h3>
          <p>${item.detail}</p>
        </article>
      `
    )
    .join("");

export const createPortfolioMarkup = ({ portfolio, gmailComposeUrl, whatsappUrl, icons }) => `
  <header class="site-header">
    <a class="brand" href="#top" aria-label="${portfolio.person.name} home">${portfolio.person.initials}</a>
    <nav class="site-nav" aria-label="Primary navigation">
      ${portfolio.navigation.map((item) => `<a href="${item.href}">${item.label}</a>`).join("")}
    </nav>
    <button class="theme-toggle" type="button" aria-pressed="false" aria-label="Switch to dark pharmacist theme">
      <span aria-hidden="true"></span>
      Theme
    </button>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-label="Open navigation menu">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </header>

  <main id="top">
    <section class="hero">
      <div class="portrait-card">
        <img src="${portfolio.hero.image}" alt="${portfolio.hero.imageAlt}">
      </div>
      <div class="hero-copy">
        <p class="location-pill">${portfolio.person.location}</p>
        <h1>${portfolio.hero.title}</h1>
        <h2>${portfolio.person.role}</h2>
        <div class="hero-badges" aria-label="Professional strengths">
          ${portfolio.hero.badges.map((badge) => `<span>${badge}</span>`).join("")}
        </div>
        <p class="hero-lede">${portfolio.hero.description}</p>
        <div class="hero-actions">
          <a class="button primary" href="${portfolio.person.cvUrl}" target="_blank" rel="noreferrer">Download CV</a>
          <a class="button secondary" href="${whatsappUrl}" target="_blank" rel="noreferrer">Contact Me</a>
        </div>
      </div>
    </section>

    <section class="section" id="expertise">
      <div class="section-divider" aria-hidden="true"><span></span></div>
      <div class="section-heading reveal">
        <p class="eyebrow">Core Expertise</p>
        <h2>Four strengths across regulated pharmaceutical work</h2>
      </div>
      <div class="expertise-grid">
        ${portfolio.coreExpertise
          .map(
            (item) => `
              <article class="expertise-card reveal">
                <h3>${item.title}</h3>
                <p>${item.detail}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="section" id="skills">
      <div class="section-divider" aria-hidden="true"><span></span></div>
      <div class="section-heading reveal">
        <p class="eyebrow">Skills</p>
        <h2>Compliance capabilities and technical toolkit</h2>
      </div>
      <div class="focus-list reveal" aria-label="Professional focus areas">
        ${portfolio.profile.focus.map((item) => `<span>${item}</span>`).join("")}
      </div>
      <div class="skills-grid">
        ${portfolio.skills
          .map(
            (skill) => `
              <article class="skill-card card-hover reveal">
                <h3>${skill.title}</h3>
                <p>${skill.detail}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="section" id="experience">
      <div class="section-divider" aria-hidden="true"><span></span></div>
      <div class="section-heading reveal">
        <p class="eyebrow">Experience</p>
        <h2>Operational experience across distribution, production, and regulatory support.</h2>
      </div>
      <div class="timeline">
        ${portfolio.experience
          .map(
            (job) => `
              <article class="timeline-item card-hover reveal">
                <div class="timeline-date">${job.period}</div>
                <div class="timeline-body">
                  <h3>${job.title}</h3>
                  <p class="company">${job.company}</p>
                  <p>${job.summary}</p>
                  <ul>${listItems(job.bullets)}</ul>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="section split-section" id="credentials">
      <div class="credential-card reveal">
        <p class="eyebrow">Education</p>
        ${cards(portfolio.credentials.education)}
      </div>
      <div class="credential-card reveal">
        <p class="eyebrow">Recognition</p>
        ${cards(portfolio.credentials.recognition)}
      </div>
    </section>

    <section class="section" id="highlights">
      <div class="section-divider" aria-hidden="true"><span></span></div>
      <div class="section-heading reveal">
        <p class="eyebrow">Professional Highlights</p>
        <h2>Selected compliance and quality highlights</h2>
      </div>
      <div class="projects-grid">
        ${portfolio.highlights
          .map(
            (project) => `
              <article class="project-card card-hover reveal">
                <span>${project.tag}</span>
                <h3>${project.title}</h3>
                <p>${project.detail}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="contact-section" id="contact">
      <div class="contact-inner reveal">
        <div class="contact-copy">
          <p class="eyebrow">Contact</p>
          <h2>Available for regulatory, distribution, and production pharmacist roles.</h2>
          <div class="contact-badges">
            ${portfolio.contactBadges.map((badge) => `<span>${badge}</span>`).join("")}
          </div>
          <p class="location">${portfolio.person.location}</p>
        </div>
        <div class="contact-actions">
          <div class="contact-links">
            <a href="${gmailComposeUrl}" target="_blank" rel="noreferrer"><span class="contact-icon email-icon">${icons.email}</span>${portfolio.person.email}</a>
            <a href="${whatsappUrl}" target="_blank" rel="noreferrer"><span class="contact-icon whatsapp-icon">${icons.whatsapp}</span>${portfolio.person.phone}</a>
            <a href="${portfolio.person.linkedIn}" target="_blank" rel="noreferrer"><span class="contact-icon linkedin-icon">${icons.linkedin}</span>LinkedIn</a>
            <a href="${portfolio.person.dataPortfolio}" target="_blank" rel="noreferrer"><span class="contact-icon drive-icon">${icons.drive}</span>Portfolio Data</a>
          </div>
        </div>
      </div>
    </section>

    <a class="floating-whatsapp" href="${whatsappUrl}" target="_blank" rel="noreferrer" aria-label="Chat Firda on WhatsApp">
      ${icons.whatsapp}
    </a>
  </main>

  <footer class="site-footer">
    <span>${portfolio.person.name}</span>
    <span>Pharmacist Portfolio</span>
  </footer>
`;
