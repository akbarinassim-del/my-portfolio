import Image from "next/image";
import Link from "next/link";
import { ContactMenu } from "./contact-menu";
import { SectionMotion } from "./section-motion";
import { MobileNavigation } from "./mobile-navigation";
import { HeroPortrait } from "./hero-portrait";
import { StudioWalkthrough } from "./studio-walkthrough";
import { portfolioPaths, projects, site, studioPlatform } from "@/config/site";
import type { Dictionary } from "@/content/en";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className={diagonal ? "arrow diagonal" : "arrow"} aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h16m-6-6 6 6-6 6"} />
    </svg>
  );
}

function SectionHeading({ number, label, title, intro, id }: { number: string; label: string; title: string; intro?: string; id: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span aria-hidden="true">{number}</span>{label}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

function ServiceIcon({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {index === 0 ? <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /> : index === 1 ? <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M3 9h18M9 9v12" /></> : <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18m-13 4-2 2 2 2m8-4 2 2-2 2" /></>}
    </svg>
  );
}

type PortfolioProps = { locale: "en" | "fa"; copy: Dictionary };

function PortfolioFrame({ locale, copy: t, page, children }: PortfolioProps & { page: "home" | "work"; children: React.ReactNode }) {
  const home = portfolioPaths.home[locale];
  const work = portfolioPaths.work[locale];
  const navigationIds = ["work", "services", "about", "experience", "education", "recommendation", "contact"] as const;
  const navigation: [string, string][] = navigationIds.map(id => {
    const href = id === "work" ? work : page === "home" ? `#${id}` : `${home}#${id}`;
    return [href, t.navigation[id]];
  });
  const currentWork = page === "work" ? work : undefined;
  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="wordmark" href={home} aria-label={t.home}><span lang="en" dir="ltr">nasim</span></Link>
          <nav className="desktop-nav" aria-label={locale === "en" ? "Main navigation" : "پیمایش اصلی"}>
            {navigation.slice(0, 4).map(([href, label]) => <Link key={href} href={href} aria-current={href === currentWork ? "page" : undefined}>{label}</Link>)}
          </nav>
          <div className="header-actions">
            <nav className="language-switch" dir="ltr" aria-label={t.language}>
              <Link href={portfolioPaths[page].en} hrefLang="en" lang="en" aria-current={locale === "en" ? "page" : undefined} aria-label="English">EN</Link>
              <span aria-hidden="true">/</span>
              <Link href={portfolioPaths[page].fa} hrefLang="fa" lang="fa" aria-current={locale === "fa" ? "page" : undefined} aria-label="فارسی">FA</Link>
            </nav>
            <a className="header-cv" href={site.cv} download="Nasim-Akbari-CV.pdf">{t.download}<span aria-hidden="true">↓</span></a>
            <ContactMenu label={t.talk} labels={t.contactMenu} className="nav-contact" />
            <MobileNavigation label={t.menu} items={navigation} currentHref={currentWork} navigationLabel={locale === "en" ? "Mobile navigation" : "پیمایش موبایل"} />
          </div>
        </div>
      </header>
      <main id="main" className={page === "work" ? "work-route" : undefined}>
        <SectionMotion />
        {children}
      </main>
      <footer className="shell footer"><div><span className="footer-name">{t.name}</span><p>{t.footer}</p></div><p className="copyright">© {new Date().getFullYear()} <bdi>{site.name}</bdi></p><a href="#main">{t.top}<span aria-hidden="true">↑</span></a></footer>
    </>
  );
}

export function Portfolio({ locale, copy: t }: PortfolioProps) {
  const work = portfolioPaths.work[locale];

  return (
    <PortfolioFrame locale={locale} copy={t} page="home">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="hero-identity">
            <p className="eyebrow hero-eyebrow">{t.hero.eyebrow}</p>
            <h1 id="hero-title" className="hero-name">{t.name.split(" ").map((part, index) => <span key={index}>{index > 0 ? " " : ""}{part}</span>)}</h1>
            <h2 className="professional-title">{t.hero.professionalTitle}</h2>
          </div>
          <figure className="portrait">
            <HeroPortrait label={t.hero.portrait} playLabel={t.hero.animatePortrait} reverseLabel={t.hero.reversePortrait} />
            <figcaption>{t.hero.caption}</figcaption>
          </figure>
          <div className="hero-story">
            <p className="hero-tagline">{t.hero.headline}</p>
            <p className="hero-description">{t.hero.description}</p>
            <p className="hero-mobile-intro"><strong>{t.hero.headline}</strong> {t.hero.description}</p>
            <div className="hero-actions">
              <Link className="button button-secondary" href={work}>{t.hero.explore}<Arrow /></Link>
            </div>
            <address className="hero-contact-links">
              <a href={`mailto:${site.contact.email}`}><bdi dir="ltr">{site.contact.email}</bdi></a>
              <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer">{t.linkedinLabel}<Arrow diagonal /><span className="sr-only"> — {t.externalNotice}</span></a>
              <a href={site.contact.phoneHref}><bdi dir="ltr">{site.contact.phone}</bdi></a>
            </address>
          </div>
        </div>
        <div className="hero-bottom"><p>{t.hero.audience}</p><a href="#work">{t.hero.scroll}<span aria-hidden="true">↓</span></a></div>
      </section>

      <figure className="shell recommendation-preview">
        <blockquote><p>{t.recommendation.excerpt}</p></blockquote>
        <figcaption>
          <div>
            <p className="recommender-name">{t.recommendation.name}</p>
            <p className="recommender-role">{t.recommendation.role}</p>
          </div>
          <a className="text-link" href="#recommendation">{t.recommendation.readFull}<Arrow /></a>
        </figcaption>
      </figure>

      <section id="work" className="section shell work-section work-preview" aria-labelledby="studio-platform">
        <div className="section-heading">
          <p className="eyebrow"><span aria-hidden="true">01</span>{t.work.featured}</p>
          <h2 id="studio-platform">{t.work.studioPlatform.title}</h2>
          <p className="section-intro">{t.work.studioPlatform.description}</p>
          <Link className="button button-secondary" href={work}>{t.work.viewAll}<Arrow /></Link>
        </div>
        <Image
          className="work-preview-image"
          src={studioPlatform.poster}
          alt={t.work.studioPlatform.posterAlt}
          width={studioPlatform.width}
          height={studioPlatform.height}
          sizes="(max-width: 700px) 92vw, 520px"
        />
      </section>

      <section id="services" className="section shell" aria-labelledby="services-title">
        <SectionHeading id="services-title" number="02" label={t.services.label} title={t.services.title} intro={t.services.intro} />
        <div className="services-grid">{t.services.items.map((service, index) => (
          <article className="service-card" key={service.title}>
            <div className="service-card-top"><span className="service-icon"><ServiceIcon index={index} /></span><span className="card-index" aria-hidden="true">0{index + 1}</span></div>
            <h3>{service.title}</h3><p>{service.description}</p><div className="service-details">{service.details}</div>
          </article>
        ))}</div>
        <details id="process" className="process-details">
          <summary>{t.process.label}<span aria-hidden="true">+</span></summary>
          <div className="process-content"><h3>{t.process.title}</h3><p className="section-intro">{t.process.intro}</p>
            <ol className="process-grid">{t.process.items.map((step, index) => <li key={step.title}><span className="process-number" aria-hidden="true">0{index + 1}</span><h4>{step.title}</h4><p>{step.description}</p></li>)}</ol>
          </div>
        </details>
      </section>

      <section id="about" className="section shell about-section" aria-labelledby="about-title">
        <SectionHeading id="about-title" number="03" label={t.about.label} title={t.about.title} />
        <div className="about-grid"><p className="about-lead">{t.about.lead}</p><div className="about-copy"><p>{t.about.body}</p><p>{t.about.closing}</p></div></div>
        <div className="about-actions">
          <a className="button button-secondary" href={site.cv} download="Nasim-Akbari-CV.pdf">{t.download}<span aria-hidden="true">↓</span></a>
          <a className="text-link" href={site.profile} target="_blank" rel="noopener noreferrer">{t.about.profile}<Arrow diagonal /><span className="sr-only"> — {t.externalNotice}</span></a>
        </div>
      </section>

      <section id="experience" className="section shell" aria-labelledby="experience-title">
        <SectionHeading id="experience-title" number="04" label={t.experience.label} title={t.experience.title} intro={t.experience.intro} />
        <ol className="timeline">
          {t.experience.items.map(job => (
            <li className="timeline-entry" key={job.company}>
              <p className="timeline-date">{job.date}</p>
              <div className="timeline-content">
                <h3>{job.company}</h3>
                <p className="timeline-role">{job.role}</p>
                <p className="timeline-description">{job.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="education" className="section shell" aria-labelledby="education-title">
        <SectionHeading id="education-title" number="05" label={t.education.label} title={t.education.title} />
        <div className="credentials-grid">
          <article className="credential-card">
            <p className="eyebrow">{t.education.degreeLabel}</p>
            <h3>{t.education.university}</h3>
            <p className="credential-institution">{t.education.degree}</p>
            <p className="timeline-date">{t.education.date}</p>
          </article>
          <article className="credential-card">
            <p className="eyebrow">{t.education.certificateLabel}</p>
            <h3>{t.education.certificate}</h3>
            <p className="timeline-date">{t.education.certificateDate}</p>
            <a className="case-link" href={site.certificate} target="_blank" rel="noopener noreferrer">{t.education.view}<Arrow diagonal /><span className="sr-only"> — {t.externalNotice}</span></a>
          </article>
        </div>
      </section>

      <section id="recommendation" className="section shell" aria-labelledby="recommendation-title">
        <SectionHeading id="recommendation-title" number="06" label={t.recommendation.label} title={t.recommendation.title} />
        <figure className="recommendation-card">
          <blockquote><p>{t.recommendation.quote}</p></blockquote>
          <figcaption>
            <div><p className="recommendation-affiliation" lang="en">XGen</p><p className="recommender-name">{t.recommendation.name}</p><p className="recommender-role">{t.recommendation.role}</p></div>
            <a className="case-link" href={site.profile} target="_blank" rel="noopener noreferrer">{t.recommendation.source}<Arrow diagonal /><span className="sr-only"> — {t.externalNotice}</span></a>
          </figcaption>
        </figure>
      </section>

      <section id="contact" className="contact-section shell" aria-labelledby="contact-title">
        <p className="eyebrow"><span aria-hidden="true">07</span>{t.contact.label}</p>
        <h2 id="contact-title">{t.contact.title}</h2>
        <p className="contact-description">{t.contact.description}</p>
        <address className="contact-details">
          <div><span>{t.contact.emailLabel}</span><a href={`mailto:${site.contact.email}`}><bdi dir="ltr">{site.contact.email}</bdi></a></div>
          <div><span>{t.contact.phoneLabel}</span><a href={site.contact.phoneHref}><bdi dir="ltr">{site.contact.phone}</bdi></a></div>
          <div><span>{t.linkedinLabel}</span><a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer">{t.contact.linkedin}<Arrow diagonal /><span className="sr-only"> — {t.externalNotice}</span></a></div>
        </address>
      </section>
    </PortfolioFrame>
  );
}

export function PortfolioWork({ locale, copy: t }: PortfolioProps) {
  return (
    <PortfolioFrame locale={locale} copy={t} page="work">
      <section id="work" className="section shell work-section" aria-labelledby="work-title">
        <div className="section-heading">
          <h1 id="work-title">{t.work.label}</h1>
          <p className="section-intro">{t.work.intro}</p>
        </div>
        <article id="studio-platform" className="project-card project-featured project-studio" aria-labelledby="studio-platform-title">
          <div className="project-top">
            <p className="project-kind" aria-hidden="true"><span>01</span></p>
            <h2 id="studio-platform-title">{t.work.studioPlatform.title}</h2>
            <p id="studio-platform-description" className="project-description">{t.work.studioPlatform.description}</p>
            <p className="project-description project-role">
              <strong>{t.work.studioPlatform.roleTitle}</strong>{" "}
              {t.work.studioPlatform.roleDescription}
            </p>
          </div>
          <StudioWalkthrough label={t.work.studioPlatform.videoLabel} openVideo={t.work.studioPlatform.openVideo} />
        </article>
        <p className="collaboration-note">{t.work.shared}</p>
        <div className="projects-grid">{projects.map((project, index) => {
          const content = t.work.projects[project.id];
          return (
            <article className={`project-card project-${project.id}${index === 0 ? " project-featured" : ""}`} key={project.id}>
              <div className="project-top">
                <div>
                  <p className="project-kind"><span aria-hidden="true">{String(index + 2).padStart(2, "0")}</span>{t.work.team}</p>
                  <h2><bdi lang="en">{project.name}</bdi><span className="project-subtitle">{content.title}</span></h2>
                  <p className="project-category">{content.category}</p>
                </div>
                <a className="case-link" href={project.href} target="_blank" rel="noopener noreferrer">{t.work.view}<Arrow diagonal /><span className="sr-only"> — {project.name}, {t.work.newTab}</span></a>
              </div>
              <a className="project-image-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} — ${t.work.view} (${t.work.newTab})`}>
                <Image src={project.image} alt={content.alt} width={1672} height={941} sizes={index === 0 ? "(max-width: 760px) 92vw, (max-width: 1456px) 94vw, 1360px" : "(max-width: 900px) 92vw, (max-width: 1400px) 55vw, 720px"} className="project-image" />
              </a>
              <div className="project-bottom">
                <p className="project-description">{content.description}</p>
                <ul className="tags" aria-label={locale === "en" ? "Shared design contributions" : "مشارکت‌های مشترک در طراحی"}>{content.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
              </div>
            </article>
          );
        })}</div>
      </section>
    </PortfolioFrame>
  );
}
