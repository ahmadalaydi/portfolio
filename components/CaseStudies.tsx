"use client";

import { useMemo, useState } from "react";
import { caseStudies, filters, type CaseStudy, type FilterId } from "@/lib/content";
import { ClusterGlyph, GatewayDiagram, Sparkline } from "./diagrams";
import { IconArrow } from "./icons";

function matches(study: CaseStudy, filter: FilterId) {
  return filter === "all" || study.categories.includes(filter);
}

function Visual({ study }: { study: CaseStudy }) {
  if (study.visual === "gateway") return <GatewayDiagram />;
  if (study.visual === "telemetry") return <Sparkline trend="up" />;
  if (study.visual === "cache") return <Sparkline trend="down" />;
  return <ClusterGlyph />;
}

function Metrics({ study }: { study: CaseStudy }) {
  return (
    <dl className="metric-row">
      {study.metrics.map((metric) => (
        <div key={metric.label}>
          <dt>{metric.label}</dt>
          <dd>{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const filterLabel = Object.fromEntries(filters.map((f) => [f.id, f.label])) as Record<FilterId, string>;

function countFor(id: FilterId) {
  return caseStudies.filter((study) => matches(study, id)).length;
}

function FilterBar({ value, onChange }: { value: FilterId; onChange: (id: FilterId) => void }) {
  return (
    <div className="filters" role="tablist" aria-label="Filter case studies">
      {filters.map((filter) => {
        const count = countFor(filter.id);
        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={value === filter.id}
            className={value === filter.id ? "filter is-active" : "filter"}
            onClick={() => onChange(filter.id)}
            disabled={count === 0}
          >
            {filter.label}
            <span className="filter-count">{count}</span>
          </button>
        );
      })}
    </div>
  );
}

function CategoryTags({ study, active }: { study: CaseStudy; active: FilterId }) {
  return (
    <ul className="cat-tags" aria-label="Categories">
      {study.categories.map((cat) => (
        <li key={cat} className={cat === active ? "is-match" : undefined}>
          {filterLabel[cat]}
        </li>
      ))}
    </ul>
  );
}

export function HomeCases() {
  const [filter, setFilter] = useState<FilterId>("all");
  const visible = useMemo(
    () =>
      caseStudies
        .filter((study) => matches(study, filter))
        // Featured systems first, then the rest.
        .sort((a, b) => Number(b.featured) - Number(a.featured)),
    [filter],
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Production systems</p>
          <h2>Featured case studies & production systems</h2>
          <p className="lede">Patterns taken from payment, telemetry, cache, and migration work.</p>
        </header>
        <FilterBar value={filter} onChange={setFilter} />
        <p className="filter-status" aria-live="polite">
          Showing {visible.length} of {caseStudies.length} systems
          {filter === "all" ? "" : ` · ${filterLabel[filter]}`}
        </p>
        {visible.length === 0 ? (
          <p className="empty">No systems in this view.</p>
        ) : (
          <div className="card-grid" key={filter}>
            {visible.map((study, index) => (
              <article
                key={study.id}
                id={study.id}
                className="panel study-card card-enter"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <CategoryTags study={study} active={filter} />
                <h3>{study.title}</h3>
                <p>{study.summary}</p>
                <div className="study-visual">
                  <Visual study={study} />
                </div>
                <Metrics study={study} />
                <ul className="tag-row study-stack" aria-label="Stack">
                  {study.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
        <p className="section-more">
          <a href="#blueprint" className="text-link">
            Explore the architectural deep dive <IconArrow />
          </a>
        </p>
      </div>
    </section>
  );
}
