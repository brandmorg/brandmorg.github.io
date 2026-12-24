import Link from 'next/link';
import { chapters, placeholder } from '../content';
import { LegacyLinks } from './legacy-links';

export default function HomePage() {
  return (
    <>
      <LegacyLinks />
      <section className="intro">
        <h1>Branden Morgan</h1>
        <p className="subtitle">Software Engineer. Aspiring Author. Tabletop Enthusiast.</p>
        <p className="intro-copy">{placeholder}</p>
        <Link className="text-link" href="/about/">About me <span aria-hidden="true">↗</span></Link>
      </section>
      <section className="collections" id="chapters" aria-labelledby="collections-title">
        <h2 className="mb-7" id="collections-title">Chapters</h2>
        <div className="collection-list">
          {chapters.map(({ number, title, slug, description }) => (
            <Link className="collection" href={`/${slug}/`} key={slug}>
              <span className="collection-number" aria-hidden="true">{number}.</span>
              <span className="collection-body"><strong>{title}</strong><span>{description}</span></span>
              <span className="chapter-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
