"use client";

import { Breadcrumbs } from "@/components/store-ui";
import { useStore } from "@/components/store-provider";
import { policyPages, type PolicySlug } from "@/lib/catalog";
import { policyPagesAr } from "@/lib/i18n";

export function PolicyPage({ slug }: { slug: PolicySlug }) {
  const { language, tr } = useStore();
  const policy = language === "ar" ? policyPagesAr[slug] : policyPages[slug];

  return (
    <main className="policy-page shell">
      <Breadcrumbs items={[{ label: policy.title }]} />
      <div className="policy-layout">
        <header>
          <span className="eyebrow">{tr("Ateeq policy", "سياسة عتيق")}</span>
          <h1>{policy.title}</h1>
          <p>{policy.intro}</p>
          <small>{tr("Demo policy · Last reviewed August 2026", "سياسة تجريبية · آخر مراجعة في أغسطس 2026")}</small>
        </header>
        <article>
          {policy.sections.map(([title, copy], index) => (
            <section key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h2>{title}</h2><p>{copy}</p></div>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
