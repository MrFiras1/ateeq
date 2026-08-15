import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/store-ui";
import { PolicySlug, policyPages } from "@/lib/catalog";

const slugs = Object.keys(policyPages) as PolicySlug[];
export function generateStaticParams() { return slugs.map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const policy = policyPages[slug as PolicySlug];
  return policy ? { title: policy.title, description: policy.intro } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = policyPages[slug as PolicySlug];
  if (!policy) notFound();
  return (
    <main className="policy-page shell">
      <Breadcrumbs items={[{ label: policy.title }]} />
      <div className="policy-layout">
        <header><span className="eyebrow">Ateeq policy</span><h1>{policy.title}</h1><p>{policy.intro}</p><small>Demo policy · Last reviewed August 2026</small></header>
        <article>{policy.sections.map(([title, copy], index) => <section key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{title}</h2><p>{copy}</p></div></section>)}</article>
      </div>
    </main>
  );
}
