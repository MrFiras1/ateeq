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
import { Product, categoryDetails, formatPrice } from "@/lib/catalog";
import { catalogText, productName } from "@/lib/i18n";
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
    language,
    tr,
  } = useStore();
  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedOption, setSelectedOption] = useState(product.options?.[0] ?? "Standard");
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openInfo, setOpenInfo] = useState("delivery");
  const saved = wishlist.includes(product.slug);
  const comparing = compare.includes(product.slug);
  const displayName = productName(product, language);
  const secondaryName = language === "ar" ? product.name : product.arabicName;
  const category = categoryDetails[product.category];

  return (
    <main>
      <div className="shell">
        <Breadcrumbs
          items={[
            {
              label: tr(category.name, category.arabicName),
              href: `/category/${product.category}`,
            },
            { label: displayName },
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
                aria-label={tr(`View product image ${index + 1}`, `عرض صورة المنتج ${index + 1}`)}
              >
                <Image src={image} alt="" fill sizes="72px" />
              </button>
            ))}
          </div>
          <div className="gallery-main">
            {product.badge ? <span className="product-detail-badge">{catalogText(product.badge, language)}</span> : null}
            <Image
              src={activeImage}
              alt={displayName}
              fill
              sizes="(max-width: 800px) 92vw, 50vw"
              priority
            />
            <button
              type="button"
              className={`gallery-heart ${saved ? "saved" : ""}`}
              onClick={() => toggleWishlist(product.slug)}
              aria-label={saved
                ? tr("Remove from wishlist", "إزالة من المفضلة")
                : tr("Add to wishlist", "إضافة إلى المفضلة")}
            >
              <Heart size={21} fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
        </div>

        <div className="product-buy-panel">
          <span className="product-brand">{product.brand}</span>
          <h1>{displayName}</h1>
          <p className="product-arabic-name">{secondaryName}</p>
          <div className="detail-rating">
            <span>
              <Star size={16} fill="currentColor" />
              <b>{product.rating}</b>
            </span>
            <button type="button">{tr(`${product.reviews} verified reviews`, `${product.reviews} تقييم موثّق`)}</button>
            <span className="sku">{tr("SKU", "رمز المنتج")} ATE-{String(product.id).padStart(4, "0")}</span>
          </div>
          <Price price={product.price} oldPrice={product.oldPrice} size="large" />
          {product.oldPrice ? (
            <span className="saving-copy">
              {tr(
                `You save ${formatPrice(product.oldPrice - product.price, "en-SA")}`,
                `وفّرت ${formatPrice(product.oldPrice - product.price, "ar-SA")}`,
              )}
            </span>
          ) : null}
          <div className="payment-callout">
            <CreditCard size={20} />
            <span>
              <b>{tr("Split it into 4.", "قسّمها على 4 دفعات.")}</b>{" "}
              {tr(
                `Pay ${formatPrice(product.price / 4, "en-SA")} today with no extra fees.`,
                `ادفع ${formatPrice(product.price / 4, "ar-SA")} اليوم من دون رسوم إضافية.`,
              )}
            </span>
            <span className="tamara-mark">tamara</span>
          </div>

          {product.options?.length ? (
            <div className="product-option-group">
              <div className="option-title"><b>{tr("Choose option", "اختر السعة")}</b><span>{catalogText(selectedOption, language)}</span></div>
              <div className="option-buttons">
                {product.options.map((option) => (
                  <button
                    type="button"
                    className={selectedOption === option ? "active" : ""}
                    onClick={() => setSelectedOption(option)}
                    key={option}
                  >
                    {catalogText(option, language)}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="product-option-group">
            <div className="option-title"><b>{tr("Color", "اللون")}</b><span>{tr(`Option ${selectedColor + 1}`, `الخيار ${selectedColor + 1}`)}</span></div>
            <div className="color-options">
              {product.colors.map((color, index) => (
                <button
                  type="button"
                  className={selectedColor === index ? "active" : ""}
                  style={{ "--swatch": color } as React.CSSProperties}
                  onClick={() => setSelectedColor(index)}
                  key={`${color}-${index}`}
                  aria-label={tr(`Select color ${index + 1}`, `اختيار اللون ${index + 1}`)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>

          {product.age ? (
            <div className="age-safety-note">
              <ShieldCheck size={20} />
              <span><b>{tr(`Recommended for ${product.age}`, `مناسب لعمر ${catalogText(product.age, language)}`)}</b>{tr("Safety guidance is shown in specifications.", "تظهر إرشادات السلامة في المواصفات.")}</span>
            </div>
          ) : null}

          <div className={`stock-line ${product.stock}`}>
            <CircleCheck size={17} />
            <span>
              <b>{product.stock === "in-stock" ? tr("In stock", "متوفر") : tr("Only a few left", "بقيت كمية محدودة")}</b>
              {catalogText(product.delivery, language)}
            </span>
          </div>

          <div className="buy-actions">
            <div className="quantity-stepper">
              <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label={tr("Decrease quantity", "تقليل الكمية")}><Minus size={16} /></button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((value) => value + 1)} aria-label={tr("Increase quantity", "زيادة الكمية")}><Plus size={16} /></button>
            </div>
            <button type="button" className="button button-primary main-add" onClick={() => addToCart(product.slug, quantity)}>
              <ShoppingBag size={19} /> {tr("Add to cart", "أضف إلى السلة")}
            </button>
          </div>
          <button
            type="button"
            className={`compare-wide ${comparing ? "active" : ""}`}
            onClick={() => toggleCompare(product.slug)}
          >
            <BarChart3 size={17} />
            {comparing ? tr("Added to comparison", "مضاف إلى المقارنة") : tr("Compare this product", "قارن هذا المنتج")}
          </button>

          <div className="fulfilment-options">
            <button type="button">
              <Truck size={22} />
              <span><b>{tr("Delivery", "التوصيل")}</b><small>{tr("Tomorrow, free", "غدًا، مجانًا")}</small></span>
              <ChevronDown size={16} />
            </button>
            <button type="button">
              <Store size={22} />
              <span><b>{tr("Collect in store", "الاستلام من المتجر")}</b><small>{tr("Ready in about 2 hours", "جاهز خلال ساعتين تقريبًا")}</small></span>
              <ChevronDown size={16} />
            </button>
          </div>
          <button type="button" className="location-check">
            <MapPin size={16} /> {tr("Checking availability for Riyadh", "التحقق من التوفر في الرياض")} <b>{tr("Change", "تغيير")}</b>
          </button>
        </div>
      </section>

      <section className="product-info shell section">
        <div className="product-highlights">
          <span className="eyebrow">{tr("Why you’ll love it", "لماذا ستحبه")}</span>
          <h2>{tr("Built for the moments that matter.", "صُمم للحظات التي تهمك.")}</h2>
          <ul>
            {product.highlights.map((highlight) => (
              <li key={highlight}><CircleCheck size={18} />{catalogText(highlight, language)}</li>
            ))}
          </ul>
        </div>
        <div className="spec-table-wrap">
          <h2>{tr("Key specifications", "المواصفات الرئيسية")}</h2>
          <dl className="spec-table">
            {Object.entries(product.specs).map(([label, value]) => (
              <div key={label}><dt>{catalogText(label, language)}</dt><dd>{catalogText(value, language)}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="product-accordion shell">
        {[
          ["delivery", tr("Delivery & collection", "التوصيل والاستلام"), Truck, tr("Free delivery on this item. Riyadh same-day eligibility is confirmed at checkout.", "توصيل هذا المنتج مجاني، ويُؤكد توفر التوصيل في اليوم نفسه داخل الرياض عند الدفع.")],
          ["returns", tr("Returns", "الإرجاع"), RotateCcw, tr("Return unopened products within 14 days. Faulty products are covered by our care team.", "يمكن إرجاع المنتجات غير المفتوحة خلال 14 يومًا، ويتولى فريق العناية المنتجات المعيبة.")],
          ["warranty", tr("Warranty", "الضمان"), ShieldCheck, tr("This product includes the warranty period shown in the specifications above.", "يشمل هذا المنتج مدة الضمان الموضحة في المواصفات أعلاه.")],
          ["box", tr("What’s in the box", "محتويات الصندوق"), PackageCheck, tr(`One ${product.name}, standard accessories and quick-start information.`, `قطعة واحدة من ${product.arabicName} مع الإكسسوارات الأساسية ودليل البدء السريع.`)],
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
          eyebrow={tr("Keep exploring", "واصل الاستكشاف")}
          title={tr("You may also like", "قد يعجبك أيضًا")}
          copy={tr("More favorites from the same department.", "مزيد من المنتجات المفضلة في القسم نفسه.")}
          href={`/category/${product.category}`}
        />
        <ProductRail products={related} />
      </section>

      <div className="mobile-buy-bar">
        <div><Price price={product.price} /><small>{product.stock === "in-stock" ? tr("In stock", "متوفر") : tr("Low stock", "كمية محدودة")}</small></div>
        <button type="button" className="button button-primary" onClick={() => addToCart(product.slug, quantity)}>
          <ShoppingBag size={18} /> {tr("Add to cart", "أضف إلى السلة")}
        </button>
      </div>
    </main>
  );
}
