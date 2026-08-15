"use client";

import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { useStore } from "@/components/store-provider";

export default function NotFound() {
  const { tr } = useStore();
  return (
    <main className="shell not-found-page"><span><SearchX size={36} /></span><p className="eyebrow">{tr("404 · Lost aisle", "404 · صفحة مفقودة")}</p><h1>{tr("We couldn’t find that page.", "لم نتمكن من العثور على هذه الصفحة.")}</h1><p>{tr("The product may have moved, or the link might be taking a day off.", "ربما انتقل المنتج أو لم يعد الرابط متاحًا.")}</p><Link href="/" className="button button-primary"><ArrowLeft size={17} /> {tr("Return home", "العودة للرئيسية")}</Link></main>
  );
}
