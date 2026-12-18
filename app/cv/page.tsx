import type { Metadata } from "next";
import { PrintButton } from "@/components/PrintButton";
import { caseStudies, heroTags, milestones, profile, stackGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "CV",
  description: `${profile.name}, ${profile.role}.`,
};

export default function CvPage() {
  return (
    <main className="section">
      <div className="container cv">
        <header className="cv-top">
          <div>
            <p className="eyebrow">Curriculum vitae</p>
            <h1>{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
          </div>
          <PrintButton />
        </header>
        <p className="lede">{profile.summary}</p>
        <ul className="tag-row">
          {heroTags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <section>
          <h2>Experience</h2>
          <ol className="cv-list">
            {milestones.map((item) => (
              <li key={item.title}>
                <h3>
                  {item.title}
                  {item.current ? " · Current" : ""}
                </h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Selected systems</h2>
          <ol className="cv-list">
            {caseStudies.map((study) => (
              <li key={study.id}>
                <h3>{study.title}</h3>
                <p>{study.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Stack</h2>
          <ul className="cv-stack">
            {stackGroups.map((group) => (
              <li key={group.title}>
                <strong>{group.title}.</strong> {group.items.map((item) => item.name).join(", ")}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Contact</h2>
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
