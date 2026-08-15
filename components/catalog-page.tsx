"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Filter,
  Grid2X2,
  List,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import {
  CategorySlug,
  Product,
  categoryDetails,
} from "@/lib/catalog";
import { ProductCard, Breadcrumbs } from "@/components/store-ui";
import { useStore } from "@/components/store-provider";

type SortKey = "featured" | "price-low" | "price-high" | "rating";

export function CatalogPage({
  category,
  products,
}: {
  category: CategorySlug;
  products: Product[];
}) {
  const detail = categoryDetails[category];
  const { compare } = useStore();
  const [sort, setSort] = useState<SortKey>("featured");
  const [subcategory, setSubcategory] = useState<string>("All");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceBand, setPriceBand] = useState("All prices");
  const [filterOpen, setFilterOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  const subcategories = ["All", ...new Set(products.map((item) => item.subcategory))];
  const brands = [...new Set(products.map((item) => item.brand))];

  const filtered = useMemo(() => {
    const result = products.filter((product) => {
      const subcategoryMatch =
        subcategory === "All" || product.subcategory === subcategory;
      const brandMatch =
        !selectedBrands.length || selectedBrands.includes(product.brand);
      const priceMatch =
        priceBand === "All prices" ||
        (priceBand === "Under SAR 500" && product.price < 500) ||
        (priceBand === "SAR 500–1,999" &&
          product.price >= 500 &&
          product.price < 2000) ||
        (priceBand === "SAR 2,000+" && product.price >= 2000);
      return subcategoryMatch && brandMatch && priceMatch;
    });

    return [...result].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [priceBand, products, selectedBrands, sort, subcategory]);

  function toggleBrand(brand: string) {
    setSelectedBrands((current) =>
      current.includes(brand)
        ? current.filter((item) => item !== brand)
        : [...current, brand],
    );
  }

  function clearFilters() {
    setSubcategory("All");
    setSelectedBrands([]);
    setPriceBand("All prices");
  }

  const filters = (
    <>
      <div className="filter-section">
        <h3>Category</h3>
        <div className="filter-radio-list">
          {subcategories.map((item) => (
            <button
              type="button"
              className={subcategory === item ? "selected" : ""}
              onClick={() => setSubcategory(item)}
              key={item}
            >
              <span className="radio-dot">{subcategory === item ? <i /> : null}</span>
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-section">
        <h3>Brand</h3>
        <div className="filter-check-list">
          {brands.map((brand) => (
            <button
              type="button"
              className={selectedBrands.includes(brand) ? "selected" : ""}
              onClick={() => toggleBrand(brand)}
              key={brand}
            >
              <span className="check-box">
                {selectedBrands.includes(brand) ? <Check size={13} /> : null}
              </span>
              {brand}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-section">
        <h3>Price</h3>
        <div className="filter-radio-list">
          {["All prices", "Under SAR 500", "SAR 500–1,999", "SAR 2,000+"].map(
            (band) => (
              <button
                type="button"
                className={priceBand === band ? "selected" : ""}
                onClick={() => setPriceBand(band)}
                key={band}
              >
                <span className="radio-dot">{priceBand === band ? <i /> : null}</span>
                {band}
              </button>
            ),
          )}
        </div>
      </div>
    </>
  );

  return (
    <main>
      <div className="shell">
        <Breadcrumbs items={[{ label: detail.name }]} />
      </div>
      <section className={`catalog-hero catalog-${detail.color}`}>
        <div className="shell catalog-hero-inner">
          <div>
            <span className="eyebrow eyebrow-light">{detail.eyebrow}</span>
            <h1>{detail.name}</h1>
            <p>{detail.description}</p>
          </div>
          <span className="catalog-arabic">{detail.arabicName}</span>
        </div>
      </section>

      <div className="shell catalog-quick-links">
        {subcategories.slice(1).map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => setSubcategory(item)}
            className={subcategory === item ? "active" : ""}
          >
            <span>{item.slice(0, 2).toUpperCase()}</span>
            <b>{item}</b>
          </button>
        ))}
      </div>

      <section className="catalog-layout shell section-small">
        <aside className="desktop-filters">
          <div className="filter-title">
            <span><SlidersHorizontal size={18} /> Filters</span>
            <button type="button" onClick={clearFilters}>Clear</button>
          </div>
          {filters}
        </aside>

        <div className="catalog-results">
          <div className="catalog-toolbar">
            <div>
              <h2>{subcategory === "All" ? `All ${detail.name}` : subcategory}</h2>
              <p>{filtered.length} products</p>
            </div>
            <div className="toolbar-actions">
              <button
                type="button"
                className="mobile-filter-button"
                onClick={() => setFilterOpen(true)}
              >
                <Filter size={17} /> Filter
              </button>
              <label className="sort-select">
                <span className="sr-only">Sort products</span>
                <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="rating">Top rated</option>
                </select>
                <ChevronDown size={15} />
              </label>
              <div className="view-toggle">
                <button
                  type="button"
                  className={!compact ? "active" : ""}
                  onClick={() => setCompact(false)}
                  aria-label="Comfortable grid"
                >
                  <Grid2X2 size={17} />
                </button>
                <button
                  type="button"
                  className={compact ? "active" : ""}
                  onClick={() => setCompact(true)}
                  aria-label="Compact grid"
                >
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>

          {(subcategory !== "All" || selectedBrands.length || priceBand !== "All prices") ? (
            <div className="active-filters">
              {subcategory !== "All" ? (
                <button type="button" onClick={() => setSubcategory("All")}>
                  {subcategory} <X size={13} />
                </button>
              ) : null}
              {selectedBrands.map((brand) => (
                <button type="button" onClick={() => toggleBrand(brand)} key={brand}>
                  {brand} <X size={13} />
                </button>
              ))}
              {priceBand !== "All prices" ? (
                <button type="button" onClick={() => setPriceBand("All prices")}>
                  {priceBand} <X size={13} />
                </button>
              ) : null}
            </div>
          ) : null}

          {filtered.length ? (
            <div className={`product-grid ${compact ? "compact-grid" : ""}`}>
              {filtered.map((product, index) => (
                <ProductCard
                  product={product}
                  compact={compact}
                  priority={index < 4}
                  key={product.slug}
                />
              ))}
            </div>
          ) : (
            <div className="inline-empty">
              <Sparkles size={30} />
              <h3>No exact matches</h3>
              <p>Try removing a filter to see more of the collection.</p>
              <button className="button button-primary" type="button" onClick={clearFilters}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <div className={`filter-drawer-backdrop ${filterOpen ? "open" : ""}`} onClick={() => setFilterOpen(false)} />
      <aside className={`filter-drawer ${filterOpen ? "open" : ""}`} aria-hidden={!filterOpen}>
        <div className="filter-drawer-head">
          <div><b>Filters</b><span>{filtered.length} products</span></div>
          <button type="button" onClick={() => setFilterOpen(false)} aria-label="Close filters"><X size={21} /></button>
        </div>
        <div className="filter-drawer-body">{filters}</div>
        <div className="filter-drawer-actions">
          <button type="button" className="button button-secondary" onClick={clearFilters}>Clear</button>
          <button type="button" className="button button-primary" onClick={() => setFilterOpen(false)}>
            Show {filtered.length} products
          </button>
        </div>
      </aside>

      {compare.length ? (
        <Link href="/compare" className="compare-float">
          <BarChart3 size={18} /> Compare {compare.length}
          <ArrowRight size={16} />
        </Link>
      ) : null}
    </main>
  );
}
