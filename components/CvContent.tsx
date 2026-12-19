"use client";

import { textDir } from "@/lib/dir";
import { PrintButton } from "./PrintButton";
import { useLang } from "./LanguageProvider";

export function CvContent() {
  const { c, t } = useLang();
  const { profile } = c;
  return (
    <main className="section">
      <div className="container cv">
        <header className="cv-top">
          <div>
            <p className="eyebrow">{t.cvEyebrow}</p>
            <h1>{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
          </div>
          <PrintButton />
        </header>
        <p className="lede">{profile.summary}</p>
        <ul className="tag-row">
          {c.heroTags.map((tag) => (
            <li key={tag} dir={textDir(tag)}>
              {tag}
            </li>
          ))}
        </ul>

        <section>
          <h2>{t.cvExperience}</h2>
          <ol className="cv-list">
            {c.milestones.map((item, i) => (
              <li key={i}>
                <h3>
                  {item.title}
                  {item.current ? ` · ${t.current}` : ""}
                </h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>{t.cvSystems}</h2>
          <ol className="cv-list">
            {c.caseStudies.map((study) => (
              <li key={study.id}>
                <h3>{study.title}</h3>
                <p>{study.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>{t.cvStack}</h2>
          <ul className="cv-stack">
            {c.stackGroups.map((group, i) => (
              <li key={i}>
                <strong>{group.title}:</strong> {group.items.map((item) => item.name).join(", ")}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t.cvContact}</h2>
          <p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <p>
            <a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a>
          </p>
        </section>
      </div>
    </main>
  );
}
