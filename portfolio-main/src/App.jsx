import { useState } from "react";
import { profile, skills, projects, contacts } from "./data.js";

// Names shown in the top navigation (each matches a section id)
const sections = ["About", "Skills", "Projects", "Contact"];

/* ==========================================================
   COMPONENT: Picture
   1. Shows the image file if it exists.
   2. If the file is missing, shows a clickable placeholder
      where you can pick a picture from your computer.
      (A picked picture lasts until you refresh the page;
      to keep it, save the file in public/images.)
   ========================================================== */
function Picture({ src, alt, className }) {
  const [failed, setFailed] = useState(false); // true when the file can't load
  const [local, setLocal] = useState(null);    // picture chosen in the UI

  // Runs when you choose a file in the placeholder
  function handleFile(e) {
    const file = e.target.files[0];
    if (file) setLocal(URL.createObjectURL(file));
  }

  if (local) return <img className={className} src={local} alt={alt} />;

  if (failed) {
    return (
      <label className={`placeholder ${className}`}>
        <span>
          Click to add a picture
          <small>or save it as public/{src}</small>
        </span>
        <input type="file" accept="image/*" className="file-input" onChange={handleFile} />
      </label>
    );
  }
  return <img className={className} src={src} alt={alt} onError={() => setFailed(true)} />;
}

/* ==========================================================
   COMPONENT: Section
   Reusable wrapper: a titled block with an id for navigation.
   ========================================================== */
function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/* ==========================================================
   COMPONENT: ProjectRow
   One project: preview picture, text, tech used, and links.
   ========================================================== */
function ProjectRow({ project }) {
  return (
    <li className="project">
      {/* Visual preview of the project */}
      <Picture
        src={project.image}
        alt={`Preview of ${project.title}`}
        className="project-image"
      />

      {/* Title and description */}
      <div className="project-main">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>

      {/* Technologies and links */}
      <div className="project-side">
        <p className="tech">{project.tech.join(", ")}</p>
        <p className="links">
          <a href={project.repo} target="_blank" rel="noreferrer">GitHub</a>
          {/* Only show the demo link if one exists */}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">Live demo</a>
          )}
        </p>
      </div>
    </li>
  );
}

/* ==========================================================
   MAIN COMPONENT: App
   Builds the whole page from the data in data.js
   ========================================================== */
export default function App() {
  // STATE: which skill tab is selected
  const [activeGroup, setActiveGroup] = useState(skills[0].group);
  const current = skills.find((s) => s.group === activeGroup);

  return (
    <>
      {/* ===== NAVIGATION BAR ===== */}
      <header className="nav">
        <a href="#top" className="brand">{profile.name}</a>
        <nav aria-label="Main">
          {sections.map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`}>{s}</a>
          ))}
        </nav>
      </header>

      <main id="top">
        {/* ===== HERO SECTION: name and professional title ===== */}
        <section className="hero">
          <h1>{profile.name}</h1>
          <p className="role">{profile.title}</p>
        </section>

        {/* ===== ABOUT ME: photo, summary, resume link ===== */}
        <Section id="about" title="About">
          <div className="about">
            <Picture
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              className="profile-photo"
            />
            <div>
              <p className="lead">{profile.summary}</p>
              <a className="button" href={profile.resume} target="_blank" rel="noreferrer">
                View my resume
              </a>
            </div>
          </div>
        </Section>

        {/* ===== SKILLS: tabs switch the visible group ===== */}
        <Section id="skills" title="Skills">
          <div className="tabs" role="tablist" aria-label="Skill groups">
            {skills.map((s) => (
              <button
                key={s.group}
                role="tab"
                aria-selected={s.group === activeGroup}
                className={s.group === activeGroup ? "tab active" : "tab"}
                onClick={() => setActiveGroup(s.group)}
              >
                {s.group}
              </button>
            ))}
          </div>
          <ul className="chips">
            {current.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        {/* ===== PROJECTS SHOWCASE ===== */}
        <Section id="projects" title="Projects">
          <ul className="projects">
            {projects.map((p) => (
              <ProjectRow key={p.title} project={p} />
            ))}
          </ul>
        </Section>


        {/* ===== CONTACT LINKS: GitHub, LinkedIn, Email ===== */}
        <Section id="contact" title="Contact">
          <p className="lead">
            Feel free to reach out using the details below for any questions or opportunities.
          </p>

          {/* Email and phone, each on its own line */}
          <div className="contact-details">
            <p>
              <a href="https://mail.google.com/mail/?view=cm&to=clauijaniola@gmail.com" target="_blank" rel="noreferrer">
                clauijaniola@gmail.com
              </a>
            </p>
            <p>
              My Contact Number: <a href="tel:+639920286484">0992 028 6484</a>
            </p>
          </div>

          {/* GitHub and LinkedIn links */}
          <ul className="contacts">
            {contacts.map((c) => (
              <li key={c.label}>
                <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </>
  );
}
