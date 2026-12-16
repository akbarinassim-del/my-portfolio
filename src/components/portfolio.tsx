import Image from "next/image";
import Link from "next/link";
import { ContactMenu } from "./contact-menu";
import { SectionMotion } from "./section-motion";
import { MobileNavigation } from "./mobile-navigation";
import { HeroPortrait } from "./hero-portrait";
import { StudioWalkthrough } from "./studio-walkthrough";
import { projects, site } from "@/config/site";
import type { Dictionary } from "@/content/en";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className={diagonal ? "arrow diagonal" : "arrow"} aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h16m-6-6 6 6-6 6"} />
    </svg>
  );
}

function SectionHeading({ number, label, title, id }: { number: string; label: string; title: string; id: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span aria-hidden="true">{number}</span>{label}</p>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function ResumeDetails({ id, number, title, children }: { id: string; number: string; title: string; children: React.ReactNode }) {
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={titleId}>
      <details className="resume-detail">
        <summary>
          <h2 id={titleId}>
            <span className="resume-number" aria-hidden="true">{number}</span>
            <span>{title}</span>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </h2>
        </summary>
        <div className="resume-content">{children}</div>
      </details>
    </section>
  );
}

function ServiceIcon({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {index === 0 ? <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /> : index === 1 ? <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M3 9h18M9 9v12" /></> : <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18m-13 4-2 2 2 2m8-4 2 2-2 2" /></>}
    </svg>
  );
}

export function Portfolio({ locale, copy: t }: { locale: "en" | "fa"; copy: Dictionary }) {
  const navigationIds = ["work", "services", "about", "experience", "education", "recommendation", "contact"] as const;
  const navigation: [string, string][] = navigationIds.map(id => [id, t.navigation[id]]);
  const desktopNavigation = navigation.filter(([id]) => ["work", "services", "about", "experience"].includes(id));
  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="wordmark" href={locale === "en" ? "/" : "/fa"} aria-label={t.home}><span lang="en" dir="ltr">nasim</span></Link>
          <nav className="desktop-nav" aria-label={locale === "en" ? "Main navigation" : "پیمایش اصلی"}>
            {desktopNavigation.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <nav className="language-switch" dir="ltr" aria-label={t.language}>
              <Link href="/" hrefLang="en" lang="en" aria-current={locale === "en" ? "page" : undefined} aria-label="English">EN</Link>
              <span aria-hidden="true">/</span>
              <Link href="/fa" hrefLang="fa" lang="fa" aria-current={locale === "fa" ? "page" : undefined} aria-label="فارسی">FA</Link>
            </nav>
            <div className="header-cta-group">
              <a className="header-cv" href={site.cv} download="Nasim-Akbari-CV.pdf">
                {t.download}
                <svg className="arrow" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v13m-5-5 5 5 5-5" />
                </svg>
              </a>
              <ContactMenu label={t.talk} labels={t.contactMenu} className="nav-contact" />
            </div>
            <MobileNavigation label={t.menu} items={navigation} navigationLabel={locale === "en" ? "Mobile navigation" : "پیمایش موبایل"} />
          </div>
        </div>
      </header>
      <main id="main">
        <SectionMotion />
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-identity">
              <p className="eyebrow hero-eyebrow">{t.hero.eyebrow}</p>
              <h1 id="hero-title" className="hero-name">{t.name}</h1>
              <h2 className="professional-title">{t.hero.professionalTitle}</h2>
            </div>
            <figure className="portrait">
              <HeroPortrait label={t.hero.portrait} playLabel={t.hero.animatePortrait} reverseLabel={t.hero.reversePortrait} />
            </figure>
            <div className="hero-story">
              <p className="hero-tagline">{t.hero.headline}</p>
              <p className="hero-description">{t.hero.description}</p>
              <p className="hero-mobile-intro"><strong>{t.hero.headline}</strong> {t.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-secondary" href="#work">{t.hero.explore}<Arrow /></a>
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

        <figure id="recommendation" className="shell recommendation-preview" aria-label={t.navigation.recommendation}>
          <blockquote><p>{t.recommendation.excerpt}</p></blockquote>
          <figcaption>
            <div>
              <p className="recommender-name">{t.recommendation.name}</p>
              <p className="recommender-role">{t.recommendation.role}</p>
            </div>
            <details className="recommendation-more">
              <summary className="text-link">{t.recommendation.readRest}<span aria-hidden="true">+</span></summary>
              <blockquote><p>{t.recommendation.remainder}</p></blockquote>
              <a className="text-link" href={site.profile} target="_blank" rel="noopener noreferrer">{t.recommendation.source}<Arrow diagonal /><span className="sr-only"> — {t.externalNotice}</span></a>
            </details>
          </figcaption>
        </figure>

        <section id="work" className="section shell work-section" aria-labelledby="work-title">
          <SectionHeading id="work-title" number="01" label={t.work.label} title={t.work.title} />
          <article id="studio-platform" className="project-card project-featured project-studio" aria-labelledby="studio-platform-title">
            <div className="project-top">
              <p className="project-kind" aria-hidden="true"><span>01</span></p>
              <h3 id="studio-platform-title">{t.work.studioPlatform.title}</h3>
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
                    <h3><bdi lang="en">{project.name}</bdi><span className="project-subtitle">{content.title}</span></h3>
                    <p className="project-category">{content.category}</p>
                  </div>
                  <a className="case-link" href={project.href} target="_blank" rel="noopener noreferrer">{t.work.view}<Arrow diagonal /><span className="sr-only"> — {project.name}, {t.work.newTab}</span></a>
                </div>
                <a className="project-image-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} — ${t.work.view} (${t.work.newTab})`}>
                  <Image src={project.image} alt={content.alt} width={1672} height={941} sizes={index === 0 ? "(max-width: 600px) calc(100vw - 36px), (max-width: 900px) calc(100vw - 48px), (max-width: 1030px) calc(100vw - 64px), 960px" : "(max-width: 900px) 92vw, (max-width: 1400px) 55vw, 720px"} className="project-image" />
                </a>
                <div className="project-bottom">
                  <p className="project-description">{content.description}</p>
                </div>
              </article>
            );
          })}</div>
        </section>

        <section id="services" className="section shell" aria-labelledby="services-title">
          <SectionHeading id="services-title" number="02" label={t.services.label} title={t.services.title} />
          <div className="services-grid">{t.services.items.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="service-card-top"><span className="service-icon"><ServiceIcon index={index} /></span><span className="card-index" aria-hidden="true">0{index + 1}</span></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}</div>
          <details id="process" className="process-details">
            <summary>{t.process.label}<span aria-hidden="true">+</span></summary>
            <ol className="process-grid">{t.process.items.map((step, index) => <li key={step.title}><span className="process-number" aria-hidden="true">0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol>
          </details>
        </section>

        <section id="about" className="section shell about-section" aria-labelledby="about-title">
          <SectionHeading id="about-title" number="03" label={t.about.label} title={t.about.title} />
          <p className="about-lead">{t.about.lead}</p>
          <div className="about-actions">
            <a className="button button-secondary" href={site.cv} download="Nasim-Akbari-CV.pdf">{t.download}<span aria-hidden="true">↓</span></a>
            <a className="text-link" href={site.profile} target="_blank" rel="noopener noreferrer">{t.about.profile}<Arrow diagonal /><span className="sr-only"> — {t.externalNotice}</span></a>
          </div>
        </section>

        <div className="shell resume-sections">
          <ResumeDetails id="experience" number="04" title={t.experience.title}>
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
          </ResumeDetails>

          <ResumeDetails id="education" number="05" title={t.education.title}>
            <div className="credentials-grid">
              <article className="credential-card">
                <h3>{t.education.university}</h3>
                <p className="credential-institution">{t.education.degree}</p>
                <p className="timeline-date">{t.education.date}</p>
              </article>
              <article className="credential-card">
                <h3>{t.education.academy}</h3>
                <p className="credential-institution">{t.education.certificate}</p>
                <p className="timeline-date">{t.education.certificateDate}</p>
                <a className="case-link" href={site.certificate} target="_blank" rel="noopener noreferrer">{t.education.view}<Arrow diagonal /><span className="sr-only"> — {t.externalNotice}</span></a>
              </article>
            </div>
          </ResumeDetails>
        </div>

        <section id="contact" className="contact-section shell" aria-labelledby="contact-title">
          <p className="eyebrow"><span aria-hidden="true">06</span>{t.contact.label}</p>
          <h2 id="contact-title">{t.contact.title}</h2>
          <p className="contact-description">{t.contact.description}</p>
          <address className="contact-details">
            <div><span>{t.contact.emailLabel}</span><a href={`mailto:${site.contact.email}`}><bdi dir="ltr">{site.contact.email}</bdi></a></div>
            <div><span>{t.contact.phoneLabel}</span><a href={site.contact.phoneHref}><bdi dir="ltr">{site.contact.phone}</bdi></a></div>
            <div><span>{t.linkedinLabel}</span><a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer">{t.contact.linkedin}<Arrow diagonal /><span className="sr-only"> — {t.externalNotice}</span></a></div>
          </address>
        </section>


      </main>
      <footer className="shell footer"><span className="footer-name">{t.name}</span><p className="copyright">© {new Date().getFullYear()} <bdi>{site.name}</bdi></p><a href="#main">{t.top}<span aria-hidden="true">↑</span></a></footer>
    </>
  );
}
