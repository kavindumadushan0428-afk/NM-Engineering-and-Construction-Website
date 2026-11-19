"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/ui/Arrow";
import { projects } from "@/lib/data";

const categories = ["All", "New Build", "Design & Build", "Renovation"] as const;
const statuses = ["All", "Completed", "Ongoing"] as const;

export default function PortfolioCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const filtered = projects.filter((p) => {
    const matchCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchStatus = selectedStatus === "All" || p.status === selectedStatus;
    return matchCategory && matchStatus;
  });

  return (
    <div>
      <div className="portfolio-toolbar" aria-label="Filter projects">
        <div className="filter-group" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={
                "filter-pill " + (selectedCategory === cat ? "is-active" : "")
              }
              aria-pressed={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="filter-group" role="group" aria-label="Filter by status">
          {statuses.map((st) => (
            <button
              key={st}
              type="button"
              className={
                "filter-pill status-pill " +
                (selectedStatus === st ? "is-active" : "")
              }
              aria-pressed={selectedStatus === st}
              onClick={() => setSelectedStatus(st)}
            >
              {st === "All" ? "All Statuses" : st}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="portfolio-empty">
          <p>No projects match the selected filters.</p>
          <button
            type="button"
            className="button outline mt-4"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedStatus("All");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="project-list">
          {filtered.map((p) => (
            <div key={p.id}>
              <article
                id={"project-" + p.id}
                className="project-card scroll-mt-28"
              >
                <Image
                  src={p.image}
                  alt={p.title + " — architectural project image"}
                  fill
                  sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1440px) 48vw, 680px"
                />
                <div className="project-badges">
                  <span
                    className={
                      "project-status-badge " +
                      (p.status === "Completed" ? "is-completed" : "is-ongoing")
                    }
                  >
                    <span className="status-dot" aria-hidden="true" />
                    {p.status}
                  </span>
                </div>
                <div className="project-caption">
                  <p className="meta">
                    {p.location} · {p.category}
                  </p>
                  <h3>{p.title}</h3>
                  {p.scope && <p className="project-scope">{p.scope}</p>}
                  <p className="project-description">{p.description}</p>
                  <Link
                    href={`/book-consultation?service=${encodeURIComponent(p.category === "New Build" ? "House Plans" : p.category)}`}
                    className="text-link"
                  >
                    Discuss a similar project <Arrow size={14} />
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
