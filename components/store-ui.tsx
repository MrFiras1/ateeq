"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  ChevronRight,
  Heart,
  PackageOpen,
  ShoppingBag,
  Star,
} from "lucide-react";
import { Product, formatPrice } from "@/lib/catalog";
import { catalogText, productName } from "@/lib/i18n";
import { useStore } from "@/components/store-provider";

export function Price({
  price,
  oldPrice,
  size = "default",
}: {
  price: number;
  oldPrice?: number;
  size?: "default" | "large";
}) {
  const { language } = useStore();
  const locale = language === "ar" ? "ar-SA" : "en-SA";
  return (
    <div className={`price ${size === "large" ? "price-large" : ""}`}>
      <strong>{formatPrice(price, locale)}</strong>
      {oldPrice ? <del>{formatPrice(oldPrice, locale)}</del> : null}
    </div>
  );
}

export function Rating({ product }: { product: Product }) {
  const { tr } = useStore();
  return (
    <span
      className="rating"
      aria-label={tr(
        `${product.rating} out of 5 stars`,
        `${product.rating} من 5 نجوم`,
      )}
    >
      <Star size={14} fill="currentColor" aria-hidden="true" />
      <b>{product.rating}</b>
      <span>({product.reviews})</span>
    </span>
  );
}

export function ProductCard({
  product,
  priority = false,
  compact = false,
}: {
  product: Product;
  priority?: boolean;
  compact?: boolean;
}) {
  const {
    addToCart,
    wishlist,
    toggleWishlist,
    compare,
    toggleCompare,
    language,
    tr,
  } = useStore();
  const saved = wishlist.includes(product.slug);
  const comparing = compare.includes(product.slug);

  return (
    <article className={`product-card ${compact ? "product-card-compact" : ""}`}>
      <div className="product-image-wrap">
        <Link
          href={`/product/${product.slug}`}
          aria-label={tr(`View ${product.name}`, `عرض ${product.arabicName}`)}
        >
          <Image
            src={product.image}
            alt={productName(product, language)}
            fill
            sizes="(max-width: 520px) 46vw, (max-width: 1024px) 31vw, 260px"
            className="product-image"
            priority={priority}
          />
        </Link>
        {product.badge ? <span className="product-badge">{catalogText(product.badge, language)}</span> : null}
        <button
          type="button"
          className={`heart-button ${saved ? "saved" : ""}`}
          onClick={() => toggleWishlist(product.slug)}
          aria-label={saved
            ? tr("Remove from wishlist", "إزالة من المفضلة")
            : tr("Add to wishlist", "إضافة إلى المفضلة")}
        >
          <Heart size={19} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-card-body">
        <span className="product-brand">{product.brand}</span>
        <Link href={`/product/${product.slug}`} className="product-name">
          {productName(product, language)}
        </Link>
        <Rating product={product} />
        <Price price={product.price} oldPrice={product.oldPrice} />
        <span className="split-pay">
          {tr(
            `or 4 payments from ${formatPrice(product.price / 4, "en-SA")}`,
            `أو 4 دفعات تبدأ من ${formatPrice(product.price / 4, "ar-SA")}`,
          )}
        </span>
        <span className="delivery-copy">
          <BadgeCheck size={14} /> {catalogText(product.delivery, language)}
        </span>
        <div className="product-card-actions">
          <button
            type="button"
            className="button button-primary add-button"
            onClick={() => addToCart(product.slug)}
          >
            <ShoppingBag size={17} />
            <span>{tr("Add to cart", "أضف إلى السلة")}</span>
          </button>
          <button
            type="button"
            className={`compare-button ${comparing ? "active" : ""}`}
            onClick={() => toggleCompare(product.slug)}
            aria-label={comparing
              ? tr("Remove from compare", "إزالة من المقارنة")
              : tr("Add to compare", "إضافة إلى المقارنة")}
          >
            <BarChart3 size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  href,
  linkLabel = "View all",
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  href?: string;
  linkLabel?: string;
}) {
  const { tr } = useStore();
  const finalLinkLabel = linkLabel === "View all" ? tr("View all", "عرض الكل") : linkLabel;
  return (
    <div className="section-heading">
      <div>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h2>{title}</h2>
        {copy ? <p>{copy}</p> : null}
      </div>
      {href ? (
        <Link href={href} className="text-link">
          {finalLinkLabel} <ArrowRight size={17} />
        </Link>
      ) : null}
    </div>
  );
}

export function ProductRail({ products }: { products: Product[] }) {
  return (
    <div className="product-rail">
      {products.map((product, index) => (
        <ProductCard key={product.slug} product={product} priority={index < 2} />
      ))}
    </div>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  const { tr } = useStore();
  return (
    <nav className="breadcrumbs" aria-label={tr("Breadcrumb", "مسار التنقل")}>
      <Link href="/">{tr("Home", "الرئيسية")}</Link>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`}>
          <ChevronRight size={14} aria-hidden="true" />
          {item.href ? <Link href={item.href}>{item.label}</Link> : <b>{item.label}</b>}
        </span>
      ))}
    </nav>
  );
}

export function EmptyState({
  title,
  copy,
  action = "Start shopping",
  href = "/",
}: {
  title: string;
  copy: string;
  action?: string;
  href?: string;
}) {
  const { tr } = useStore();
  const finalAction = action === "Start shopping" ? tr("Start shopping", "ابدأ التسوق") : action;
  return (
    <div className="empty-state">
      <span className="empty-icon">
        <PackageOpen size={34} />
      </span>
      <h1>{title}</h1>
      <p>{copy}</p>
      <Link href={href} className="button button-primary">
        {finalAction} <ArrowRight size={18} />
      </Link>
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  copy,
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  copy: string;
  tone?: "light" | "blue" | "navy" | "coral";
}) {
  return (
    <section className={`page-intro page-intro-${tone}`}>
      <div className="shell narrow-shell">
        <span className={`eyebrow ${tone !== "light" ? "eyebrow-light" : ""}`}>
          {eyebrow}
        </span>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
    </section>
  );
}
