import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyPage } from "@/components/policy-page";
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
  return <PolicyPage slug={slug as PolicySlug} />;
}
