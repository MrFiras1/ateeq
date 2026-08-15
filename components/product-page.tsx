"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BarChart3,
  ChevronDown,
  CircleCheck,
  CreditCard,
  Heart,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  Truck,
} from "lucide-react";
import { Product, formatPrice } from "@/lib/catalog";
import { useStore } from "@/components/store-provider";
import {
  Breadcrumbs,
  Price,
  ProductRail,
  SectionHeading,
} from "@/components/store-ui";

export function ProductPage({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const {
    addToCart,
    wishlist,
    toggleWishlist,
    compare,
    toggleCompare,
  } = useStore();
  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedOption, setSelectedOption] = useState(product.options?.[0] ?? "Standard");
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openInfo, setOpenInfo] = useState("delivery");
  const saved = wishlist.includes(product.slug);
  const comparing = compare.includes(product.slug);

  return (
    <main>
      <div className="shell">
        <Breadcrumbs
          items={[
            {
              label: product.category[0].toUpperCase() + product.category.slice(1),
              href: `/category/${product.category}`,
            },
            { label: product.name },
          ]}
        />
      </div>

      <section className="product-detail shell">
        <div className="product-gallery">
          <div className="gallery-thumbs">
            {[product.image, product.secondaryImage].map((image, index) => (
              <button
                type="button"
                className={activeImage === image ? "active" : ""}
                onClick={() => setActiveImage(image)}
                key={image}
                aria-label={`View product image ${index + 1}`}
              >
                <Image src={image} alt="" fill sizes="72px" />
              </button>
            ))}
          </div>
          <div className="gallery-main">
            {product.badge ? <span className="product-detail-badge">{product.badge}</span> : null}
            <Image
              src={activeImage}
              alt={product.name}
              fill
              sizes="(max-width: 800px) 92vw, 50vw"
              priority
            />
            <button
              type="button"
              className={`gallery-heart ${saved ? "saved" : ""}`}
              onClick={() => toggleWishlist(product.slug)}
              aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart size={21} fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
        </div>

        <div className="product-buy-panel">
          <span className="product-brand">{product.brand}</span>
          <h1>{product.name}</h1>
          <p className="product-arabic-name">{product.arabicName}</p>
          <div className="detail-rating">
            <span>
              <Star size={16} fill="currentColor" />
              <b>{product.rating}</b>
            </span>
            <button type="button">{product.reviews} verified reviews</button>
            <span className="sku">SKU ATE-{String(product.id).padStart(4, "0")}</span>
          </div>
          <Price price={product.price} oldPrice={product.oldPrice} size="large" />
          {product.oldPrice ? (
            <span className="saving-copy">
              You save {formatPrice(product.oldPrice - product.price)}
            </span>
          ) : null}
          <div className="payment-callout">
            <CreditCard size={20} />
            <span>
              <b>Split it into 4.</b> Pay {formatPrice(product.price / 4)} today with
              no extra fees.
            </span>
            <span className="tamara-mark">tamara</span>
          </div>

          {product.options?.length ? (
            <div className="product-option-group">
              <div className="option-title"><b>Choose option</b><span>{selectedOption}</span></div>
              <div className="option-buttons">
                {product.options.map((option) => (
                  <button
                    type="button"
                    className={selectedOption === option ? "active" : ""}
                    onClick={() => setSelectedOption(option)}
                    key={option}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="product-option-group">
            <div className="option-title"><b>Color</b><span>Option {selectedColor + 1}</span></div>
            <div className="color-options">
              {product.colors.map((color, index) => (
                <button
                  type="button"
                  className={selectedColor === index ? "active" : ""}
                  style={{ "--swatch": color } as React.CSSProperties}
                  onClick={() => setSelectedColor(index)}
                  key={`${color}-${index}`}
                  aria-label={`Select color ${index + 1}`}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>

          {product.age ? (
            <div className="age-safety-note">
              <ShieldCheck size={20} />
              <span><b>Recommended for {product.age}</b>Safety guidance is shown in specifications.</span>
            </div>
          ) : null}

          <div className={`stock-line ${product.stock}`}>
            <CircleCheck size={17} />
            <span>
              <b>{product.stock === "in-stock" ? "In stock" : "Only a few left"}</b>
              {product.delivery}
            </span>
          </div>

          <div className="buy-actions">
            <div className="quantity-stepper">
              <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
            </div>
            <button type="button" className="button button-primary main-add" onClick={() => addToCart(product.slug, quantity)}>
              <ShoppingBag size={19} /> Add to cart
            </button>
          </div>
          <button
            type="button"
            className={`compare-wide ${comparing ? "active" : ""}`}
            onClick={() => toggleCompare(product.slug)}
          >
            <BarChart3 size={17} />
            {comparing ? "Added to comparison" : "Compare this product"}
          </button>

          <div className="fulfilment-options">
            <button type="button">
              <Truck size={22} />
              <span><b>Delivery</b><small>Tomorrow, free</small></span>
              <ChevronDown size={16} />
            </button>
            <button type="button">
              <Store size={22} />
              <span><b>Collect in store</b><small>Ready in about 2 hours</small></span>
              <ChevronDown size={16} />
            </button>
          </div>
          <button type="button" className="location-check">
            <MapPin size={16} /> Checking availability for Riyadh <b>Change</b>
          </button>
        </div>
      </section>

      <section className="product-info shell section">
        <div className="product-highlights">
          <span className="eyebrow">Why you’ll love it</span>
          <h2>Built for the moments that matter.</h2>
          <ul>
            {product.highlights.map((highlight) => (
              <li key={highlight}><CircleCheck size={18} />{highlight}</li>
            ))}
          </ul>
        </div>
        <div className="spec-table-wrap">
          <h2>Key specifications</h2>
          <dl className="spec-table">
            {Object.entries(product.specs).map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="product-accordion shell">
        {[
          ["delivery", "Delivery & collection", Truck, "Free delivery on this item. Riyadh same-day eligibility is confirmed at checkout."],
          ["returns", "Returns", RotateCcw, "Return unopened products within 14 days. Faulty products are covered by our care team."],
          ["warranty", "Warranty", ShieldCheck, "This product includes the warranty period shown in the specifications above."],
          ["box", "What’s in the box", PackageCheck, `One ${product.name}, standard accessories and quick-start information.`],
        ].map(([key, title, Icon, copy]) => {
          const ItemIcon = Icon as typeof Truck;
          return (
            <div className="accordion-item" key={String(key)}>
              <button type="button" onClick={() => setOpenInfo((current) => current === key ? "" : String(key))} aria-expanded={openInfo === key}>
                <span><ItemIcon size={20} /><b>{String(title)}</b></span>
                <ChevronDown size={18} />
              </button>
              {openInfo === key ? <p>{String(copy)}</p> : null}
            </div>
          );
        })}
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow="Keep exploring"
          title="You may also like"
          copy="More favorites from the same department."
          href={`/category/${product.category}`}
        />
        <ProductRail products={related} />
      </section>

      <div className="mobile-buy-bar">
        <div><Price price={product.price} /><small>{product.stock === "in-stock" ? "In stock" : "Low stock"}</small></div>
        <button type="button" className="button button-primary" onClick={() => addToCart(product.slug, quantity)}>
          <ShoppingBag size={18} /> Add to cart
        </button>
      </div>
    </main>
  );
}
