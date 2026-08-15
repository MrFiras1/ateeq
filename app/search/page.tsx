import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchPage } from "@/components/search-page";

export const metadata: Metadata = { title: "Search" };
export default function Page() {
  return <Suspense fallback={<main className="shell route-loading"><div className="loading-hero" /></main>}><SearchPage /></Suspense>;
}
