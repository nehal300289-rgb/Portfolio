import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import {
  certifications,
  education,
  experience,
  links,
  navItems,
  processSteps,
  projects,
  projectsIntro,
  skills,
  volunteering,
  type Project,
} from "@/data/sketchbook";
import {
  CrossingGround,
  DiscoveryMark,
  GlassBackdrop,
  IdeaDoodle,
  PaperPlane,
  PencilDoodle,
  Signpost,
  SketchDefs,
  SkySketch,
  WelcomeScene,
} from "@/components/sketchbook/illustrations";
import IdeaSketch from "@/components/sketchbook/IdeaSketch";
import PostcardFlip from "@/components/sketchbook/PostcardFlip";
import SketchbookStage from "@/components/sketchbook/SketchbookStage";
import { POSES, poseSizes } from "@/components/sketchbook/poses";
import { TourButton } from "@/components/sketchbook/tour";

// Rebuilt on 24 Dec 2026 from the last rendered page (20 Nov 2026).

function NewTab() {
  return <span className="sb-visually-hidden"> (opens in a new tab)</span>;
}

/** "SAIT · 2026 · Team project", where each part stays on one line. */
function Meta({ parts }: { parts: string[] }) {
  return (
    <p className="sb-context sb-meta">
      {parts.map((part, i) => (
        <Fragment key={part}>
          {i > 0 && " "}
          <span className="sb-meta-part">
            {part}
            {i < parts.length - 1 && "\u00a0·"}
          </span>
        </Fragment>
      ))}
    </p>
  );
}

/** A page section, with the margin trail the avatar walks along. */
function Section({
  id,
  label,
  title,
  lede,
  doodles,
  children,
}: {
  id: string;
  label: string;
  title: string;
  lede: string;
  doodles?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      className="sb-section sb-wrap"
      data-trail="left"
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="sb-trail" aria-hidden="true">
        <span
          className="sb-waypoint sb-trail-a"
          data-waypoint
          data-section={id}
        />
        <span
          className="sb-waypoint sb-trail-b"
          data-waypoint
          data-perch
          data-section={id}
        />
        <span className="sb-waypoint sb-trail-c" data-waypoint />
        <span className="sb-waypoint sb-trail-d" data-waypoint />
        {doodles}
      </div>
      <div className="sb-section-body">
        <header className="sb-section-head">
          <p className="sb-label">{label}</p>
          <h2 className="sb-h2" id={`${id}-title`}>
            {title}
          </h2>
          <p className="sb-lede">{lede}</p>
        </header>
        {children}
      </div>
    </section>
  );
}

function BehindTheScenes({
  details,
}: {
  details: NonNullable<Project["details"]>;
}) {
  return (
    <details className="sb-behind">
      <summary className="sb-behind-toggle">
        <span className="sb-tape sb-tape-pink" aria-hidden="true" />
        <DiscoveryMark />
        <span className="sb-behind-label">Behind the scenes</span>
        <span className="sb-behind-hint" aria-hidden="true">
          <span className="sb-behind-hint-closed">unfold</span>
          <span className="sb-behind-hint-open">fold back</span>
        </span>
        <span className="sb-behind-chevron" aria-hidden="true" />
      </summary>
      <div className="sb-behind-panel">
        <dl className="sb-fields">
          {details.map((field) => (
            <div className="sb-field" key={field.label}>
              <dt>{field.label}</dt>
              <dd>
                {field.body && <p>{field.body}</p>}
                {field.items && (
                  <ul className="sb-list">
                    {field.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </details>
  );
}

/** Backdrop scenery behind each glass project card. */
const BACKDROPS: Record<string, string> = {
  tagmatic: "meadow",
  coachgg: "dusk",
};

function ProjectCard({ project }: { project: Project }) {
  const glass = project.surface === "glass";
  return (
    <li
      className={`sb-project sb-project-${project.surface}`}
      id={`project-${project.id}`}
    >
      {glass && <GlassBackdrop variant={BACKDROPS[project.id] ?? "meadow"} />}
      <article
        className={`sb-panel sb-${project.surface}`}
        aria-labelledby={`${project.id}-title`}
      >
        {!glass && (
          <span className="sb-tape sb-tape-lilac" aria-hidden="true" />
        )}
        {project.featured && <p className="sb-featured">{project.featured}</p>}
        <p className="sb-kind">{project.kind}</p>
        <h3 className="sb-h3" id={`${project.id}-title`}>
          {project.name}
        </h3>
        <Meta parts={project.context} />
        <p className="sb-summary">{project.summary}</p>
        {project.contribution && (
          <p className="sb-contribution">
            <strong>My contribution</strong> {project.contribution}
          </p>
        )}
        {project.facts && (
          <ul className="sb-stickers" aria-label="Reported results">
            {project.facts.map((fact) => (
              <li key={fact.label}>
                <strong>{fact.value}</strong> {fact.label}
              </li>
            ))}
          </ul>
        )}
        {project.tools && (
          <ul className="sb-chips" aria-label={project.toolsLabel}>
            {project.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        )}
        {project.links && (
          <ul className="sb-project-links">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  className="sb-link sb-link-out"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                  <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                    <path d="M4 2.5 H9.5 V8 M9.5 2.5 L2.5 9.5" />
                  </svg>
                  <NewTab />
                </a>
              </li>
            ))}
          </ul>
        )}
        {project.details && <BehindTheScenes details={project.details} />}
      </article>
    </li>
  );
}

function PlainList({ items }: { items: { title: string; meta: string }[] }) {
  return (
    <ul className="sb-plain">
      {items.map((item) => (
        <li key={item.title}>
          {item.title} <span>{item.meta}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SketchbookPage() {
  return (
    <>
      <a className="sb-skip" href="#sb-main">
        Skip to content
      </a>
      <SketchDefs />
      <div className="sb-sky" aria-hidden="true">
        <SkySketch />
      </div>
      <header className="sb-header">
        <nav className="sb-nav" aria-label="Primary">
          <a
            href="#welcome"
            className="sb-nav-logo"
            aria-label="Nehal Gadhavi — back to top"
          >
            Nehal <span>Gadhavi</span>
          </a>
          <ul className="sb-nav-links">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <SketchbookStage>
        <main className="sb-main" id="sb-main">
          <section
            className="sb-welcome sb-wrap"
            id="welcome"
            aria-labelledby="welcome-title"
          >
            <div className="sb-welcome-text">
              <p className="sb-hand sb-hello">
                hello, and welcome to my sketchbook
              </p>
              <h1 className="sb-h1" id="welcome-title">
                I’m Nehal. I bring <em>creative</em> product thinking and
                practical AI together to solve everyday workflow problems.
              </h1>
              <p className="sb-lede">
                I’m a Forward Deployed Product Manager at Thrive Creative in
                Calgary, working alongside clients to turn business problems
                into clear product requirements. I hold postgraduate
                certificates in Product Management and Integrated Artificial
                Intelligence from SAIT, and a Bachelor of Commerce in
                Statistics.
              </p>
              <div className="sb-cta">
                <a className="sb-btn sb-btn-primary" href="#projects">
                  View my work
                </a>
                <TourButton />
                <a className="sb-btn" href="#contact">
                  Say hello
                </a>
              </div>
            </div>
            <div className="sb-scene">
              <WelcomeScene />
              {/* Stands in for the moving avatar when JavaScript is off. */}
              <Image
                className="sb-static-avatar"
                src={POSES.wave.src}
                alt="Illustration of Nehal waving, wearing a maroon sweater and holding a sketchbook"
                sizes={poseSizes(POSES.wave)}
                loading="eager"
              />
              <span
                className="sb-waypoint sb-perch-welcome"
                data-waypoint
                data-perch
                data-section="welcome"
              />
            </div>
          </section>

          <div
            className="sb-band sb-wrap"
            data-variant="cross"
            aria-hidden="true"
          >
            <CrossingGround />
            <span className="sb-waypoint sb-band-hold" data-waypoint />
            <span className="sb-waypoint sb-band-out" data-waypoint />
            <div className="sb-band-sign">
              <Signpost label="Projects" />
            </div>
            <p className="sb-hand sb-band-note">this way to the workshop</p>
          </div>

          <Section
            id="projects"
            label="Projects"
            title="The project workshop"
            lede={projectsIntro}
            doodles={
              <>
                <div className="sb-trail-doodle sb-trail-doodle-1">
                  <PencilDoodle />
                </div>
                <div className="sb-trail-doodle sb-trail-doodle-2">
                  <IdeaDoodle />
                </div>
              </>
            }
          >
            <ul className="sb-projects">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </ul>
          </Section>

          <div
            className="sb-band sb-wrap"
            data-variant="descend"
            data-side="left"
            aria-hidden="true"
          >
            <span className="sb-waypoint sb-band-mid" data-waypoint />
            <div className="sb-band-plane">
              <PaperPlane />
            </div>
            <div className="sb-band-sign">
              <Signpost label="Process" />
            </div>
            <p className="sb-hand sb-band-note">from making to thinking</p>
          </div>

          <Section
            id="process"
            label="Process"
            title="Ideas & process"
            lede="How I like to approach a product problem. It is a way of working rather than a checklist — not every project needs every step."
          >
            <div className="sb-backed">
              <GlassBackdrop variant="garden" />
              <ol className="sb-steps sb-panel sb-glass">
                {processSteps.map((step, i) => (
                  <li className="sb-step" key={step.title}>
                    <span className="sb-step-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="sb-step-title">{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <IdeaSketch />
          </Section>

          <Section
            id="about"
            label="About"
            title="My journey"
            lede="I work in product management where AI, data and customer needs meet. Away from the desk I sketch, paint and watch anime, and I led my college art club — which is how a portfolio ends up looking like a sketchbook."
          >
            <nav className="sb-onpage" aria-label="On this page">
              <p className="sb-onpage-label">On this page</p>
              <ul>
                {["Experience", "Education", "Skills", "Volunteering"].map(
                  (name) => (
                    <li key={name}>
                      <a href={`#${name.toLowerCase()}`}>{name}</a>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <section
              className="sb-sub"
              id="experience"
              aria-labelledby="experience-title"
            >
              <h3 className="sb-block-title" id="experience-title">
                Experience
              </h3>
              <div className="sb-backed">
                <GlassBackdrop variant="shore" />
                <article
                  className="sb-panel sb-glass"
                  aria-labelledby="experience-role"
                >
                  <p className="sb-kind">Professional experience</p>
                  <h4 className="sb-h3" id="experience-role">
                    {experience.role}
                  </h4>
                  <Meta parts={experience.meta} />
                  {experience.body.map((text) => (
                    <p className="sb-summary" key={text}>
                      {text}
                    </p>
                  ))}
                </article>
              </div>
            </section>

            <section
              className="sb-sub"
              id="education"
              aria-labelledby="education-title"
            >
              <h3 className="sb-block-title" id="education-title">
                Education
              </h3>
              <ul className="sb-timeline">
                {education.map((item) => (
                  <li key={item.title}>
                    <p className="sb-timeline-meta">{item.meta}</p>
                    <div>
                      <h4 className="sb-timeline-title">{item.title}</h4>
                      <p className="sb-timeline-place">{item.place}</p>
                      <p>{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section
              className="sb-sub"
              id="skills"
              aria-labelledby="skills-title"
            >
              <h3 className="sb-block-title" id="skills-title">
                Skills
              </h3>
              <div className="sb-skills">
                {skills.map((group) => (
                  <div key={group.title}>
                    <h4 className="sb-skills-title">{group.title}</h4>
                    <ul className="sb-chips">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <div className="sb-sub sb-two">
              <section
                id="certifications"
                aria-labelledby="certifications-title"
              >
                <h3 className="sb-block-title" id="certifications-title">
                  Certifications
                </h3>
                <PlainList items={certifications} />
              </section>
              <section id="volunteering" aria-labelledby="volunteering-title">
                <h3 className="sb-block-title" id="volunteering-title">
                  Volunteering
                </h3>
                <PlainList items={volunteering} />
              </section>
            </div>
          </Section>

          <Section
            id="contact"
            label="Contact"
            title="Postcard corner"
            lede="Thanks for wandering through. If something here sparked an idea or a question, send a note — I’d love to hear from you."
          >
            <div className="sb-contact">
              <PostcardFlip />
              <div className="sb-direct sb-paper">
                <p className="sb-hand">say hello —</p>
                <p>
                  LinkedIn is the best place to say hello—whether you have a
                  product question, an AI idea, or just want to connect.
                </p>
                <ul className="sb-direct-links">
                  <li>
                    <a
                      className="sb-btn sb-btn-primary"
                      href={links.linkedin}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Say hello on LinkedIn
                      <NewTab />
                    </a>
                  </li>
                  <li>
                    <a
                      className="sb-btn"
                      href={links.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub
                      <NewTab />
                    </a>
                  </li>
                </ul>
                <p className="sb-direct-email">
                  Prefer email?
                  <br />
                  <a className="sb-link" href={`mailto:${links.email}`}>
                    {links.email}
                  </a>
                </p>
              </div>
            </div>
          </Section>
        </main>
      </SketchbookStage>

      <footer className="sb-footer sb-wrap">
        <span>Nehal Gadhavi · Calgary, Alberta</span>
        <span>Product · AI · Data</span>
      </footer>
    </>
  );
}
