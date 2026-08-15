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
import { catalogText } from "@/lib/i18n";

type SortKey = "featured" | "price-low" | "price-high" | "rating";

const categoryCopy: Record<CategorySlug, { eyebrow: string; description: string }> = {
  mobiles: {
    eyebrow: "ابقَ على اتصال",
    description: "هواتف رائدة وخيارات يومية وساعات ذكية وإكسسوارات، مع تفاصيل واضحة للضمان والتوصيل.",
  },
  electronics: {
    eyebrow: "تقنية تناسب يومك",
    description: "مختارات للصوت والألعاب والكمبيوتر والمنزل الذكي، للعمل والترفيه وكل ما بينهما.",
  },
  toys: {
    eyebrow: "مرح كبير في لحظات صغيرة",
    description: "ألعاب إبداعية وتعليمية وحركية مرتبة حسب العمر لتجد الهدية المناسبة بسهولة.",
  },
};

function priceBandLabel(band: string, language: "en" | "ar") {
  if (language === "en") return band;
  const labels: Record<string, string> = {
    "All prices": "كل الأسعار",
    "Under SAR 500": "أقل من 500 ر.س",
    "SAR 500–1,999": "من 500 إلى 1,999 ر.س",
    "SAR 2,000+": "2,000 ر.س فأكثر",
  };
  return labels[band] ?? band;
}

export function CatalogPage({
  category,
  products,
}: {
  category: CategorySlug;
  products: Product[];
}) {
  const detail = categoryDetails[category];
  const { compare, language, tr } = useStore();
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
        <h3>{tr("Category", "الفئة")}</h3>
        <div className="filter-radio-list">
          {subcategories.map((item) => (
            <button
              type="button"
              className={subcategory === item ? "selected" : ""}
              onClick={() => setSubcategory(item)}
              key={item}
            >
              <span className="radio-dot">{subcategory === item ? <i /> : null}</span>
              {item === "All" ? tr("All", "الكل") : catalogText(item, language)}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-section">
        <h3>{tr("Brand", "العلامة التجارية")}</h3>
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
        <h3>{tr("Price", "السعر")}</h3>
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
                {priceBandLabel(band, language)}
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
        <Breadcrumbs items={[{ label: tr(detail.name, detail.arabicName) }]} />
      </div>
      <section className={`catalog-hero catalog-${detail.color}`}>
        <div className="shell catalog-hero-inner">
          <div>
            <span className="eyebrow eyebrow-light">{tr(detail.eyebrow, categoryCopy[category].eyebrow)}</span>
            <h1>{tr(detail.name, detail.arabicName)}</h1>
            <p>{tr(detail.description, categoryCopy[category].description)}</p>
          </div>
          <span className="catalog-arabic">{tr(detail.arabicName, detail.name)}</span>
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
            <b>{catalogText(item, language)}</b>
          </button>
        ))}
      </div>

      <section className="catalog-layout shell section-small">
        <aside className="desktop-filters">
          <div className="filter-title">
            <span><SlidersHorizontal size={18} /> {tr("Filters", "عوامل التصفية")}</span>
            <button type="button" onClick={clearFilters}>{tr("Clear", "مسح")}</button>
          </div>
          {filters}
        </aside>

        <div className="catalog-results">
          <div className="catalog-toolbar">
            <div>
              <h2>{subcategory === "All"
                ? tr(`All ${detail.name}`, `كل ${detail.arabicName}`)
                : catalogText(subcategory, language)}</h2>
              <p>{tr(`${filtered.length} products`, `${filtered.length} منتج`)}</p>
            </div>
            <div className="toolbar-actions">
              <button
                type="button"
                className="mobile-filter-button"
                onClick={() => setFilterOpen(true)}
              >
                <Filter size={17} /> {tr("Filter", "تصفية")}
              </button>
              <label className="sort-select">
                <span className="sr-only">{tr("Sort products", "ترتيب المنتجات")}</span>
                <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
                  <option value="featured">{tr("Featured", "المميزة")}</option>
                  <option value="price-low">{tr("Price: low to high", "السعر: من الأقل إلى الأعلى")}</option>
                  <option value="price-high">{tr("Price: high to low", "السعر: من الأعلى إلى الأقل")}</option>
                  <option value="rating">{tr("Top rated", "الأعلى تقييمًا")}</option>
                </select>
                <ChevronDown size={15} />
              </label>
              <div className="view-toggle">
                <button
                  type="button"
                  className={!compact ? "active" : ""}
                  onClick={() => setCompact(false)}
                  aria-label={tr("Comfortable grid", "شبكة عرض مريحة")}
                >
                  <Grid2X2 size={17} />
                </button>
                <button
                  type="button"
                  className={compact ? "active" : ""}
                  onClick={() => setCompact(true)}
                  aria-label={tr("Compact grid", "شبكة عرض مختصرة")}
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
                  {catalogText(subcategory, language)} <X size={13} />
                </button>
              ) : null}
              {selectedBrands.map((brand) => (
                <button type="button" onClick={() => toggleBrand(brand)} key={brand}>
                  {brand} <X size={13} />
                </button>
              ))}
              {priceBand !== "All prices" ? (
                <button type="button" onClick={() => setPriceBand("All prices")}>
                  {priceBandLabel(priceBand, language)} <X size={13} />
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
              <h3>{tr("No exact matches", "لا توجد نتائج مطابقة")}</h3>
              <p>{tr("Try removing a filter to see more of the collection.", "جرّب إزالة أحد عوامل التصفية لرؤية مزيد من المنتجات.")}</p>
              <button className="button button-primary" type="button" onClick={clearFilters}>
                {tr("Clear filters", "مسح عوامل التصفية")}
              </button>
            </div>
          )}
        </div>
      </section>

      <div className={`filter-drawer-backdrop ${filterOpen ? "open" : ""}`} onClick={() => setFilterOpen(false)} />
      <aside className={`filter-drawer ${filterOpen ? "open" : ""}`} aria-hidden={!filterOpen}>
        <div className="filter-drawer-head">
          <div><b>{tr("Filters", "عوامل التصفية")}</b><span>{tr(`${filtered.length} products`, `${filtered.length} منتج`)}</span></div>
          <button type="button" onClick={() => setFilterOpen(false)} aria-label={tr("Close filters", "إغلاق عوامل التصفية")}><X size={21} /></button>
        </div>
        <div className="filter-drawer-body">{filters}</div>
        <div className="filter-drawer-actions">
          <button type="button" className="button button-secondary" onClick={clearFilters}>{tr("Clear", "مسح")}</button>
          <button type="button" className="button button-primary" onClick={() => setFilterOpen(false)}>
            {tr(`Show ${filtered.length} products`, `عرض ${filtered.length} منتج`)}
          </button>
        </div>
      </aside>

      {compare.length ? (
        <Link href="/compare" className="compare-float">
          <BarChart3 size={18} /> {tr(`Compare ${compare.length}`, `مقارنة ${compare.length}`)}
          <ArrowRight size={16} />
        </Link>
      ) : null}
    </main>
  );
}
