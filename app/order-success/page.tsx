import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderSuccessPage } from "@/components/content-pages";

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };
export default function Page() { return <Suspense fallback={<main className="shell route-loading"><div className="loading-hero" /></main>}><OrderSuccessPage /></Suspense>; }
