import { blueprintNodes, heroStats, heroTags, milestones, pillars, profile, stackGroups } from "@/lib/content";
import { HeroScene } from "./HeroScene";
import { TechIcon } from "./TechIcon";
import { IconArrow, IconBolt, IconChart, IconCloud, IconNodes, IconShield } from "./icons";

const pillarIcons = {
  nodes: IconNodes,
  cloud: IconCloud,
  chart: IconChart,
  shield: IconShield,
};

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <IconBolt /> {profile.eyebrow}
          </p>
          <h1>
            Ahmad <span className="accent">Alaydi</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <ul className="tag-row">
            {heroTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <p className="lede">{profile.summary}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#architecture">
              Explore Architecture <IconArrow />
            </a>
            <a className="btn btn-ghost" href="#projects">
              View Case Studies
            </a>
          </div>
          <dl className="stats">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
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
  return (
    <section className="section" id="methodology">
      <div className="container">
        <header className="section-head">
          <h2>Architectural pillars & methodology</h2>
          <p className="lede">How the systems are shaped before a line of infrastructure is committed.</p>
        </header>
        <div className="pillar-grid">
          {pillars.map((pillar) => {
            const Icon = pillarIcons[pillar.icon];
            return (
              <article key={pillar.title} className="panel pillar">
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
  return (
    <section className="section" id="architecture">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Blueprints</p>
          <h2>System architecture & blueprints</h2>
          <p className="lede">
            Requests pass a gateway, land on stateless .NET services, and fan out through an event bus. Redis keeps hot reads close. PostgreSQL keeps the record.
          </p>
        </header>
        <div className="panel blueprint">
          <ol className="blueprint-flow">
            {blueprintNodes.map((node, index) => (
              <li key={node.title}>
                <span>0{index + 1}</span>
                <strong>{node.title}</strong>
                <em>{node.detail}</em>
              </li>
            ))}
          </ol>
          <dl className="blueprint-readout">
            <div>
              <dt>Uptime target</dt>
              <dd>99.99%</dd>
            </div>
            <div>
              <dt>Throughput</dt>
              <dd>12,000 tx/s</dd>
            </div>
            <div>
              <dt>Patterns</dt>
              <dd>CQRS · Event sourcing</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <header className="section-head">
          <h2>Core engineering stack & ecosystem</h2>
          <p className="lede">The tools used to build, ship, and operate the systems on this site.</p>
        </header>
        <div className="stack-grid">
          {stackGroups.map((group) => (
            <article key={group.title} className="panel stack-card">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <TechIcon name={item.name} icon={item.icon} tile={item.tile} mark={item.mark} color={item.color} />
                    <span>{item.name}</span>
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
  return (
    <section className="section" id="experience">
      <div className="container">
        <header className="section-head">
          <h2>Professional experience timeline</h2>
        </header>
        <ol className="timeline">
          {milestones.map((item) => (
            <li key={item.title}>
              <h3>
                {item.title}
                {item.current ? <span className="badge">Current</span> : null}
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
  return (
    <section className="section" id="blueprint">
      <div className="container">
        <header className="section-head left">
          <p className="eyebrow">Deep dive</p>
          <h2>Architectural blueprint</h2>
          <p className="lede">
            The financial gateway is the reference layout. The same seams show up in the telemetry pipeline, the cache sync bus, and the monolith migration.
          </p>
        </header>
        <div className="blueprint-detail">
          <article className="panel">
            <h3>Ingress</h3>
            <p>Clients hit a thin gateway. Authentication, request limits, and routing stay here so the services behind it can stay stateless.</p>
          </article>
          <article className="panel">
            <h3>Command path</h3>
            <p>.NET services take writes, publish facts to Kafka, and return once the event is durable. Consumers build the read models at their own pace.</p>
          </article>
          <article className="panel">
            <h3>Read path</h3>
            <p>Redis sits in front of the hot keys. PostgreSQL remains the system of record when the cache misses or a consumer needs to rebuild.</p>
          </article>
          <article className="panel">
            <h3>Runtime</h3>
            <p>Docker images ship to Kubernetes. Each service scales on its own replica count, with health checks and a budget for tail latency.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
