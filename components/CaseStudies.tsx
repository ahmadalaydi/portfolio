"use client";

import { useMemo, useState } from "react";
import { type CaseStudy, type FilterId } from "@/lib/content";
import { textDir } from "@/lib/dir";
import { useLang } from "./LanguageProvider";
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
        <div key={metric.value + metric.label}>
          <dt>{metric.label}</dt>
          <dd dir="auto">{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function useFilterLabels() {
  const { c } = useLang();
  return Object.fromEntries(c.filters.map((f) => [f.id, f.label])) as Record<FilterId, string>;
}

function FilterBar({ value, onChange }: { value: FilterId; onChange: (id: FilterId) => void }) {
  const { c, t } = useLang();
  return (
    <div className="filters" role="tablist" aria-label={t.filterLabel}>
      {c.filters.map((filter) => {
        const count = c.caseStudies.filter((study) => matches(study, filter.id)).length;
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
  const { t } = useLang();
  const filterLabel = useFilterLabels();
  return (
    <ul className="cat-tags" aria-label={t.categories}>
      {study.categories.map((cat) => (
        <li key={cat} className={cat === active ? "is-match" : undefined} dir={textDir(filterLabel[cat])}>
          {filterLabel[cat]}
        </li>
      ))}
    </ul>
  );
}

export function HomeCases() {
  const { c, t } = useLang();
  const filterLabel = useFilterLabels();
  const caseStudies = c.caseStudies;
  const [filter, setFilter] = useState<FilterId>("all");
  const visible = useMemo(
    () =>
      caseStudies
        .filter((study) => matches(study, filter))
        // Featured systems first, then the rest.
        .sort((a, b) => Number(b.featured) - Number(a.featured)),
    [filter, caseStudies],
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{t.projectsEyebrow}</p>
          <h2>{t.projectsTitle}</h2>
          <p className="lede">{t.projectsLede}</p>
        </header>
        <FilterBar value={filter} onChange={setFilter} />
        <p className="filter-status" aria-live="polite">
          {t.showing(visible.length, caseStudies.length)}
          {filter === "all" ? "" : ` · ${filterLabel[filter]}`}
        </p>
        {visible.length === 0 ? (
          <p className="empty">{t.noSystems}</p>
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
                <ul className="tag-row study-stack" aria-label={t.stack}>
                  {study.stack.map((item) => (
                    <li key={item} dir="ltr">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
        <p className="section-more">
          <a href="#blueprint" className="text-link">
            {t.exploreDeepDive} <IconArrow />
          </a>
        </p>
      </div>
    </section>
  );
}
