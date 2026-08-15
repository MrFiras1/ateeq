"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Sparkles, X } from "lucide-react";
import { products } from "@/lib/catalog";
import { ProductCard } from "@/components/store-ui";
import { useStore } from "@/components/store-provider";
import { catalogText } from "@/lib/i18n";

function getMatches(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return products;
  if (normalized === "featured") return products.filter((item) => item.featured);
  if (normalized === "new") return products.filter((item) => item.newArrival);
  if (normalized === "under-500") return products.filter((item) => item.price < 500);
  if (normalized.startsWith("age-")) return products.filter((item) => item.category === "toys");
  if (normalized === "audio") return products.filter((item) => item.subcategory === "Audio");
  if (normalized === "gaming") return products.filter((item) => item.subcategory === "Gaming");
  if (normalized === "wearables") return products.filter((item) => item.subcategory === "Wearables");
  if (normalized === "building") return products.filter((item) => item.subcategory === "Building Sets");
  if (normalized === "outdoor") return products.filter((item) => item.subcategory === "Outdoor Play");
  if (normalized === "early") return products.filter((item) => item.category === "toys");

  return products.filter((item) =>
    [
      item.name,
      item.arabicName,
      item.brand,
      item.category,
      item.subcategory,
      catalogText(item.subcategory, "ar"),
      ...item.highlights,
      ...item.highlights.map((highlight) => catalogText(highlight, "ar")),
      item.category === "mobiles" ? "جوالات هواتف" : item.category === "electronics" ? "إلكترونيات تقنية" : "ألعاب أطفال",
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalized),
  );
}

export function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { tr } = useStore();
  const query = searchParams.get("q") ?? "";
  const [value, setValue] = useState(query);
  const results = useMemo(() => getMatches(query), [query]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(value.trim() ? `/search?q=${encodeURIComponent(value.trim())}` : "/search");
  }

  return (
    <main className="search-page shell">
      <div className="search-hero">
        <span className="eyebrow">{tr("Find it faster", "اعثر عليه أسرع")}</span>
        <h1>{query
          ? tr(`Results for “${query.replaceAll("-", " ")}”`, `نتائج البحث عن «${query.replaceAll("-", " ")}»`)
          : tr("Search the whole store", "ابحث في المتجر بالكامل")}</h1>
        <p>{tr("Phones, playtime, audio, gaming and everything in between.", "جوالات وألعاب وصوتيات وألعاب إلكترونية وكل ما بينها.")}</p>
        <form onSubmit={submit} className="search-page-form">
          <Search size={21} />
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={tr("Try “headphones” or “LEGO”", "جرّب «سماعات» أو «ليغو»")}
            aria-label={tr("Search products", "البحث عن المنتجات")}
            autoFocus
          />
          {value ? (
            <button type="button" className="clear-search" onClick={() => setValue("")} aria-label={tr("Clear search", "مسح البحث")}>
              <X size={18} />
            </button>
          ) : null}
          <button type="submit" className="button button-primary">{tr("Search", "بحث")}</button>
        </form>
        <div className="popular-searches">
          <span>{tr("Popular:", "الأكثر بحثًا:")}</span>
          {[
            ["iPhone", "آيفون"],
            ["LEGO", "ليغو"],
            ["Audio", "الصوتيات"],
            ["Gaming", "الألعاب الإلكترونية"],
            ["Under 500", "أقل من 500"],
          ].map(([term, termAr]) => (
            <button
              type="button"
              key={term}
              onClick={() => router.push(`/search?q=${encodeURIComponent(term.toLowerCase().replace(" ", "-"))}`)}
            >
              {tr(term, termAr)}
            </button>
          ))}
        </div>
      </div>

      <section className="section-small">
        <div className="search-results-head">
          <div><h2>{query ? tr("Matching products", "المنتجات المطابقة") : tr("All products", "كل المنتجات")}</h2><p>{tr(`${results.length} results`, `${results.length} نتيجة`)}</p></div>
        </div>
        {results.length ? (
          <div className="product-grid search-grid">
            {results.map((product, index) => (
              <ProductCard product={product} priority={index < 4} key={product.slug} />
            ))}
          </div>
        ) : (
          <div className="inline-empty search-empty">
            <Sparkles size={30} />
            <h2>{tr("We couldn’t find that yet", "لم نعثر على ذلك بعد")}</h2>
            <p>{tr("Check the spelling, try a broader word, or explore a popular search.", "تحقق من الإملاء أو جرّب كلمة أوسع أو استكشف عمليات البحث الشائعة.")}</p>
            <button type="button" className="button button-primary" onClick={() => router.push("/search")}>
              {tr("Browse everything", "تصفّح كل المنتجات")}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
