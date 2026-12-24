import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { chapters, placeholder } from '../../content';

type SectionProps = { params: Promise<{ section: string }> };

export function generateStaticParams() {
  return [...chapters.map(({ slug }) => ({ section: slug })), { section: 'about' }];
}

export const dynamicParams = false;

async function getSection(params: SectionProps['params']) {
  const { section } = await params;
  const chapter = chapters.find(({ slug }) => slug === section);

  if (chapter) return chapter;
  if (section === 'about') return { title: 'About', number: undefined, description: undefined };
  notFound();
}

export async function generateMetadata({ params }: SectionProps): Promise<Metadata> {
  const { title, description } = await getSection(params);
  return description ? { title, description } : { title };
}

export default async function SectionPage({ params }: SectionProps) {
  const { title, number, description } = await getSection(params);

  return (
    <section className="intro">
      {number && <p className="kicker">Chapter {number}</p>}
      <h1>{title}</h1>
      {description && <p className="subtitle">{description}</p>}
      <p className="intro-copy">{placeholder}</p>
      <Link className="text-link" href="/#chapters">Back to the chapters</Link>
    </section>
  );
}
