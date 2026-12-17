// GENERATED from src/components/sections/Awards.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { site } from '@/lib/site';
import ScrollWords from '@/components/ScrollWords';

export default function Awards() {
  return (
    <>
      <section id="experience" className="awards container" data-awards="">
        <div className="awards-card">
          <ScrollWords as="h2" className="h2 balance" text="My Experience" />
          <div className="awards-rows">
            {site.experience.map((r, i) => (
              <>
                {i > 0 && <div className="divider" aria-hidden="true"></div>}
                <div className="award-row" data-row={i}>
                  <p className="body award-year">{r.period}</p>
                  <div className="award-right">
                    <h4 className="h4 balance">{r.role}</h4>
                    <p className="body exp-org">{r.org}</p>
                    <p className="body muted exp-summary">{r.summary}</p>
                    {r.highlights.length > 0 && (
                      <ul className="exp-list">
                        {r.highlights.map((h) => <li className="caption">{h}</li>)}
                      </ul>
                    )}
                  </div>
                  <div className="award-preview"><img src={r.cover} alt={r.alt} loading="lazy" /></div>
                </div>
              </>
            ))}
          </div>
        </div>
        <div className="award-cursor" aria-hidden="true" data-cursor="">
          <div className="award-cursor-inner">
            {site.experience.map((r) => <img src={r.cover} alt="" loading="lazy" />)}
          </div>
        </div>
      </section>
    </>
  );
}
