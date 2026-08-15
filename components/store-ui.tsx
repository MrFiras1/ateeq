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
  return (
    <div className={`price ${size === "large" ? "price-large" : ""}`}>
      <strong>{formatPrice(price)}</strong>
      {oldPrice ? <del>{formatPrice(oldPrice)}</del> : null}
    </div>
  );
}

export function Rating({ product }: { product: Product }) {
  return (
    <span className="rating" aria-label={`${product.rating} out of 5 stars`}>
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
  } = useStore();
  const saved = wishlist.includes(product.slug);
  const comparing = compare.includes(product.slug);

  return (
    <article className={`product-card ${compact ? "product-card-compact" : ""}`}>
      <div className="product-image-wrap">
        <Link href={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 520px) 46vw, (max-width: 1024px) 31vw, 260px"
            className="product-image"
            priority={priority}
          />
        </Link>
        {product.badge ? <span className="product-badge">{product.badge}</span> : null}
        <button
          type="button"
          className={`heart-button ${saved ? "saved" : ""}`}
          onClick={() => toggleWishlist(product.slug)}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={19} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-card-body">
        <span className="product-brand">{product.brand}</span>
        <Link href={`/product/${product.slug}`} className="product-name">
          {product.name}
        </Link>
        <Rating product={product} />
        <Price price={product.price} oldPrice={product.oldPrice} />
        <span className="split-pay">or 4 payments from {formatPrice(product.price / 4)}</span>
        <span className="delivery-copy">
          <BadgeCheck size={14} /> {product.delivery}
        </span>
        <div className="product-card-actions">
          <button
            type="button"
            className="button button-primary add-button"
            onClick={() => addToCart(product.slug)}
          >
            <ShoppingBag size={17} />
            <span>Add to cart</span>
          </button>
          <button
            type="button"
            className={`compare-button ${comparing ? "active" : ""}`}
            onClick={() => toggleCompare(product.slug)}
            aria-label={comparing ? "Remove from compare" : "Add to compare"}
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
  return (
    <div className="section-heading">
      <div>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h2>{title}</h2>
        {copy ? <p>{copy}</p> : null}
      </div>
      {href ? (
        <Link href={href} className="text-link">
          {linkLabel} <ArrowRight size={17} />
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
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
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
  return (
    <div className="empty-state">
      <span className="empty-icon">
        <PackageOpen size={34} />
      </span>
      <h1>{title}</h1>
      <p>{copy}</p>
      <Link href={href} className="button button-primary">
        {action} <ArrowRight size={18} />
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
