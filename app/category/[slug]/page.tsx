import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogPage } from "@/components/catalog-page";
import { CategorySlug, categoryDetails, getProductsByCategory } from "@/lib/catalog";

const categories: CategorySlug[] = ["mobiles", "electronics", "toys"];

export function generateStaticParams() {
  return categories.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!categories.includes(slug as CategorySlug)) return {};
  const detail = categoryDetails[slug as CategorySlug];
  return { title: detail.name, description: detail.description };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!categories.includes(slug as CategorySlug)) notFound();
  const category = slug as CategorySlug;
  return <CatalogPage category={category} products={getProductsByCategory(category)} />;
}
