// GENERATED from src/components/sections/Projects.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { getProjects } from '@/lib/site';
import ScrollWords from '@/components/ScrollWords';
import Icon from '@/components/Icon';

export default async function Projects() {
  const projects = await getProjects();

  return (
    <>
      <section id="featured-projects" className="fp-section container">
        <div className="fp-header">
          <p className="body muted">MY WORK</p>
          <ScrollWords as="h2" className="h2 balance" text="Featured Projects" />
        </div>
        <div className="fp-grid">
          {projects.map((project) => {
            const p = project.data;
            return (
              <article className="fp-card">
                <a className="fp-media" href={`/projects/${project.id}`} aria-label={`View ${p.title} case study`}>
                  <img src={p.cover} alt={p.coverAlt} loading="lazy" />
                </a>
                <div className="fp-body">
                  <div className="fp-meta">
                    <span className="caption muted">{p.category}</span>
                    <span className="caption muted">{p.year}</span>
                  </div>
                  <h3 className="h4 balance">
                    <a href={`/projects/${project.id}`}>{p.title}</a>
                  </h3>
                  <p className="body muted fp-desc">{p.overview}</p>
                  <div className="fp-actions">
                    <a className="fp-pill fp-pill-primary" href={`/projects/${project.id}`}>
                      <span className="caption">Case Study</span>
                      <Icon name="arrow-up-right" size={14} stroke={2} />
                    </a>
                    {p.liveUrl && (
                      <a className="fp-pill" href={p.liveUrl} target="_blank" rel="noreferrer">
                        <span className="caption">Preview</span>
                        <Icon name="arrow-up-right" size={14} stroke={2} />
                      </a>
                    )}
                    {p.repoUrl && (
                      <a className="fp-pill" href={p.repoUrl} target="_blank" rel="noreferrer">
                        <span className="caption">Source Code</span>
                        <Icon name="arrow-up-right" size={14} stroke={2} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
