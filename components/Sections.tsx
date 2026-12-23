"use client";

import { textDir } from "@/lib/dir";
import { HeroScene } from "./HeroScene";
import { useLang } from "./LanguageProvider";
import { TechIcon } from "./TechIcon";
import { IconArrow, IconBolt, IconChart, IconCloud, IconNodes, IconShield } from "./icons";

const pillarIcons = {
  nodes: IconNodes,
  cloud: IconCloud,
  chart: IconChart,
  shield: IconShield,
};

export function Hero() {
  const { c, t } = useLang();
  const [first, ...rest] = c.profile.name.split(" ");
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <IconBolt /> {c.profile.eyebrow}
          </p>
          <h1>
            {first} <span className="accent">{rest.join(" ")}</span>
          </h1>
          <p className="hero-role">{c.profile.role}</p>
          <ul className="tag-row">
            {c.heroTags.map((tag) => (
              <li key={tag} dir={textDir(tag)}>
                {tag}
              </li>
            ))}
          </ul>
          <p className="lede">{c.profile.summary}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#architecture">
              {t.exploreArchitecture} <IconArrow />
            </a>
            <a className="btn btn-ghost" href="#projects">
              {t.viewCaseStudies}
            </a>
          </div>
          <dl className="stats">
            {c.heroStats.map((stat) => (
              <div key={stat.value}>
                <dt>{stat.label}</dt>
                <dd dir="ltr">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroScene />
      </div>
    </section>
  );
}

export function Pillars() {
  const { c, t } = useLang();
  return (
    <section className="section" id="methodology">
      <div className="container">
        <header className="section-head">
          <h2>{t.pillarsTitle}</h2>
          <p className="lede">{t.pillarsLede}</p>
        </header>
        <div className="pillar-grid">
          {c.pillars.map((pillar) => {
            const Icon = pillarIcons[pillar.icon];
            return (
              <article key={pillar.icon} className="panel pillar">
                <span className="pillar-icon">
                  <Icon />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Architecture() {
  const { c, t } = useLang();
  return (
    <section className="section" id="architecture">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{t.blueprintsEyebrow}</p>
          <h2>{t.architectureTitle}</h2>
          <p className="lede">{t.architectureLede}</p>
        </header>
        <div className="panel blueprint">
          <ol className="blueprint-flow">
            {c.blueprintNodes.map((node, index) => (
              <li key={index}>
                <span>0{index + 1}</span>
                <strong>{node.title}</strong>
                <em>{node.detail}</em>
              </li>
            ))}
          </ol>
          <dl className="blueprint-readout">
            <div>
              <dt>{t.uptimeTarget}</dt>
              <dd dir="ltr">99.99%</dd>
            </div>
            <div>
              <dt>{t.throughput}</dt>
              <dd dir="ltr">12,000 tx/s</dd>
            </div>
            <div>
              <dt>{t.patterns}</dt>
              <dd>{t.patternsValue}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  const { c, t } = useLang();
  return (
    <section className="section" id="stack">
      <div className="container">
        <header className="section-head">
          <h2>{t.stackTitle}</h2>
          <p className="lede">{t.stackLede}</p>
        </header>
        <div className="stack-grid">
          {c.stackGroups.map((group, i) => (
            <article key={i} className="panel stack-card">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <TechIcon name={item.name} icon={item.icon} tile={item.tile} mark={item.mark} color={item.color} />
                    <span dir="ltr">{item.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Timeline() {
  const { c, t } = useLang();
  return (
    <section className="section" id="experience">
      <div className="container">
        <header className="section-head">
          <h2>{t.experienceTitle}</h2>
        </header>
        <ol className="timeline">
          {c.milestones.map((item, i) => (
            <li key={i}>
              <h3>
                {item.title}
                {/* "Currently" badge hidden for now — kept for possible reuse.
                {item.current ? <span className="badge">{t.current}</span> : null} */}
              </h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function BlueprintDetail() {
  const { t } = useLang();
  return (
    <section className="section" id="blueprint">
      <div className="container">
        <header className="section-head left">
          <p className="eyebrow">{t.deepDiveEyebrow}</p>
          <h2>{t.deepDiveTitle}</h2>
          <p className="lede">{t.deepDiveLede}</p>
        </header>
        <div className="blueprint-detail">
          {t.deepDive.map((item, i) => (
            <article className="panel" key={i}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
