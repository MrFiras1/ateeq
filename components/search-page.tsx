"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Sparkles, X } from "lucide-react";
import { products } from "@/lib/catalog";
import { ProductCard } from "@/components/store-ui";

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
      ...item.highlights,
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalized),
  );
}

export function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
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
        <span className="eyebrow">Find it faster</span>
        <h1>{query ? `Results for “${query.replaceAll("-", " ")}”` : "Search the whole store"}</h1>
        <p>Phones, playtime, audio, gaming and everything in between.</p>
        <form onSubmit={submit} className="search-page-form">
          <Search size={21} />
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Try “headphones” or “LEGO”"
            aria-label="Search products"
            autoFocus
          />
          {value ? (
            <button type="button" className="clear-search" onClick={() => setValue("")} aria-label="Clear search">
              <X size={18} />
            </button>
          ) : null}
          <button type="submit" className="button button-primary">Search</button>
        </form>
        <div className="popular-searches">
          <span>Popular:</span>
          {["iPhone", "LEGO", "Audio", "Gaming", "Under 500"].map((term) => (
            <button
              type="button"
              key={term}
              onClick={() => router.push(`/search?q=${encodeURIComponent(term.toLowerCase().replace(" ", "-"))}`)}
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      <section className="section-small">
        <div className="search-results-head">
          <div><h2>{query ? "Matching products" : "All products"}</h2><p>{results.length} results</p></div>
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
            <h2>We couldn’t find that yet</h2>
            <p>Check the spelling, try a broader word, or explore a popular search.</p>
            <button type="button" className="button button-primary" onClick={() => router.push("/search")}>
              Browse everything
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
