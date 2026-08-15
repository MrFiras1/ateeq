"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  CircleCheck,
  CreditCard,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "@/components/store-provider";
import { formatPrice, getProduct, products } from "@/lib/catalog";
import { catalogText, productName } from "@/lib/i18n";
import {
  Breadcrumbs,
  EmptyState,
  Price,
  ProductRail,
  SectionHeading,
} from "@/components/store-ui";

export function WishlistPage() {
  const { wishlist, tr } = useStore();
  const savedProducts = wishlist.map(getProduct).filter(Boolean);

  if (!savedProducts.length) {
    return (
      <main className="shell empty-page">
        <EmptyState
          title={tr("Your wishlist is ready for ideas", "مفضلتك جاهزة لاختياراتك")}
          copy={tr("Tap the heart on anything you love and it will wait for you here.", "اضغط على القلب بجانب أي منتج يعجبك وسينتظرك هنا.")}
          action={tr("Discover customer favorites", "اكتشف مفضلات العملاء")}
          href="/search?q=featured"
        />
      </main>
    );
  }

  return (
    <main className="shell account-page">
      <Breadcrumbs items={[{ label: tr("Wishlist", "المفضلة") }]} />
      <div className="page-title-row">
        <div><span className="eyebrow">{tr("Saved for later", "محفوظ لوقت لاحق")}</span><h1>{tr("Your wishlist", "قائمة مفضلتك")}</h1><p>{tr(`${savedProducts.length} things you’re keeping an eye on.`, `${savedProducts.length} منتج تتابعه.`)}</p></div>
      </div>
      <div className="product-grid wishlist-grid">
        {savedProducts.map((product) => (
          product ? <ProductRailItem key={product.slug} product={product} /> : null
        ))}
      </div>
    </main>
  );
}

function ProductRailItem({ product }: { product: NonNullable<ReturnType<typeof getProduct>> }) {
  const { addToCart, toggleWishlist, language, tr } = useStore();
  return (
    <article className="saved-card">
      <Link href={`/product/${product.slug}`} className="saved-image">
        <Image src={product.image} alt={productName(product, language)} fill sizes="(max-width: 600px) 36vw, 180px" />
      </Link>
      <div>
        <span className="product-brand">{product.brand}</span>
        <Link href={`/product/${product.slug}`}><h2>{productName(product, language)}</h2></Link>
        <Price price={product.price} oldPrice={product.oldPrice} />
        <p className="delivery-copy"><CircleCheck size={14} /> {catalogText(product.delivery, language)}</p>
        <div className="saved-actions">
          <button type="button" className="button button-primary" onClick={() => addToCart(product.slug)}><ShoppingBag size={17} /> {tr("Add to cart", "أضف إلى السلة")}</button>
          <button type="button" className="button button-secondary" onClick={() => toggleWishlist(product.slug)}><X size={17} /> {tr("Remove", "إزالة")}</button>
        </div>
      </div>
    </article>
  );
}

export function CartPage() {
  const { cart, updateQuantity, removeFromCart, language, tr } = useStore();
  const items = Object.entries(cart)
    .map(([slug, quantity]) => ({ product: getProduct(slug), quantity }))
    .filter((item) => item.product);
  const subtotal = items.reduce(
    (total, item) => total + (item.product?.price ?? 0) * item.quantity,
    0,
  );
  const recommended = products.filter((item) => !cart[item.slug]).slice(3, 8);

  if (!items.length) {
    return (
      <main className="shell empty-page">
        <EmptyState
          title={tr("Your cart is taking a little break", "سلتك فارغة الآن")}
          copy={tr("Add something brilliant and we’ll keep it here while you continue exploring.", "أضف منتجًا رائعًا وسنحتفظ به هنا بينما تواصل الاستكشاف.")}
          action={tr("Shop featured products", "تسوّق المنتجات المميزة")}
          href="/search?q=featured"
        />
      </main>
    );
  }

  return (
    <main className="shell cart-page">
      <Breadcrumbs items={[{ label: tr("Cart", "السلة") }]} />
      <div className="page-title-row"><div><span className="eyebrow">{tr("Almost yours", "أوشكت أن تصبح لك")}</span><h1>{tr("Your cart", "سلة التسوق")}</h1><p>{tr(`${items.length} unique ${items.length === 1 ? "item" : "items"}`, `${items.length} منتج مختلف`)}</p></div></div>
      <div className="cart-layout">
        <div className="cart-items">
          <div className="cart-delivery-banner"><Truck size={21} /><span><b>{tr("You’ve unlocked free delivery", "حصلت على توصيل مجاني")}</b><small>{tr("All items in this cart qualify.", "جميع منتجات هذه السلة مؤهلة.")}</small></span></div>
          {items.map(({ product, quantity }) =>
            product ? (
              <article className="cart-row" key={product.slug}>
                <Link href={`/product/${product.slug}`} className="cart-row-image">
                  <Image src={product.image} alt={productName(product, language)} fill sizes="120px" />
                </Link>
                <div className="cart-row-copy">
                  <span className="product-brand">{product.brand}</span>
                  <Link href={`/product/${product.slug}`}><h2>{productName(product, language)}</h2></Link>
                  <p className="stock-copy"><CircleCheck size={14} /> {tr("In stock", "متوفر")} · {catalogText(product.delivery, language)}</p>
                  <Price price={product.price} oldPrice={product.oldPrice} />
                  <div className="cart-row-actions">
                    <div className="quantity-stepper">
                      <button type="button" onClick={() => updateQuantity(product.slug, quantity - 1)} aria-label={tr("Decrease quantity", "تقليل الكمية")}><Minus size={15} /></button>
                      <span>{quantity}</span>
                      <button type="button" onClick={() => updateQuantity(product.slug, quantity + 1)} aria-label={tr("Increase quantity", "زيادة الكمية")}><Plus size={15} /></button>
                    </div>
                    <button type="button" className="remove-link" onClick={() => removeFromCart(product.slug)}><Trash2 size={15} /> {tr("Remove", "إزالة")}</button>
                  </div>
                </div>
              </article>
            ) : null,
          )}
        </div>
        <OrderSummary subtotal={subtotal} />
      </div>
      <section className="section cart-recommendations">
        <SectionHeading eyebrow={tr("One more thing", "شيء إضافي")} title={tr("Popular add-ons", "إضافات شائعة")} copy={tr("Frequently picked with items like yours.", "غالبًا ما تُختار مع منتجات مشابهة لطلبك.")} />
        <ProductRail products={recommended} />
      </section>
    </main>
  );
}

function OrderSummary({ subtotal, checkout = true }: { subtotal: number; checkout?: boolean }) {
  const { language, tr } = useStore();
  const locale = language === "ar" ? "ar-SA" : "en-SA";
  return (
    <aside className="order-summary">
      <h2>{tr("Order summary", "ملخص الطلب")}</h2>
      <div className="summary-line"><span>{tr("Subtotal", "المجموع الفرعي")}</span><b>{formatPrice(subtotal, locale)}</b></div>
      <div className="summary-line"><span>{tr("Delivery", "التوصيل")}</span><b className="free-copy">{tr("Free", "مجاني")}</b></div>
      <div className="summary-line subtle"><span>{tr("VAT included", "شامل ضريبة القيمة المضافة")}</span><span>{formatPrice(subtotal * 0.15, locale)}</span></div>
      <div className="summary-total"><span>{tr("Total", "الإجمالي")}</span><strong>{formatPrice(subtotal, locale)}</strong></div>
      {checkout ? (
        <Link href="/checkout" className="button button-primary summary-checkout">{tr("Secure checkout", "الدفع الآمن")} <ArrowRight size={18} /></Link>
      ) : null}
      <div className="summary-trust"><ShieldCheck size={18} /><span><b>{tr("Secure demo checkout", "دفع تجريبي آمن")}</b><small>{tr("No payment will be processed.", "لن تُنفذ أي عملية دفع.")}</small></span></div>
      <div className="payment-badges summary-payments"><span>MADA</span><span>VISA</span><span> Pay</span><span>tamara</span></div>
    </aside>
  );
}

export function ComparePage() {
  const { compare, toggleCompare, addToCart, language, tr } = useStore();
  const compared = compare.map(getProduct).filter(Boolean);

  if (!compared.length) {
    return (
      <main className="shell empty-page">
        <EmptyState
          title={tr("Nothing to compare yet", "لا توجد منتجات للمقارنة بعد")}
          copy={tr("Use the compare button on any product card to line up features side by side.", "استخدم زر المقارنة في بطاقة أي منتج لعرض المواصفات جنبًا إلى جنب.")}
          action={tr("Browse electronics", "تصفّح الإلكترونيات")}
          href="/category/electronics"
        />
      </main>
    );
  }

  return (
    <main className="shell compare-page">
      <Breadcrumbs items={[{ label: tr("Compare", "المقارنة") }]} />
      <div className="page-title-row"><div><span className="eyebrow">{tr("Side by side", "جنبًا إلى جنب")}</span><h1>{tr("Compare products", "مقارنة المنتجات")}</h1><p>{tr("Up to three products, with the details that matter.", "قارن حتى ثلاثة منتجات بالتفاصيل التي تهمك.")}</p></div></div>
      <div className="compare-scroll">
        <div className="compare-table" style={{ "--compare-count": compared.length } as React.CSSProperties}>
          <div className="compare-label compare-top-label"><BarChart3 size={22} /><b>{tr("Your selection", "اختياراتك")}</b></div>
          {compared.map((product) => product ? (
            <div className="compare-product" key={product.slug}>
              <button type="button" onClick={() => toggleCompare(product.slug)} aria-label={tr(`Remove ${product.name}`, `إزالة ${product.arabicName}`)}><X size={17} /></button>
              <Link href={`/product/${product.slug}`}><div className="compare-image"><Image src={product.image} alt={productName(product, language)} fill sizes="220px" /></div><h2>{productName(product, language)}</h2></Link>
              <Price price={product.price} oldPrice={product.oldPrice} />
              <button type="button" className="button button-primary" onClick={() => addToCart(product.slug)}><ShoppingBag size={16} /> {tr("Add to cart", "أضف إلى السلة")}</button>
            </div>
          ) : null)}
          {["Brand", "Category", "Rating", "Delivery", ...Array.from(new Set(compared.flatMap((product) => product ? Object.keys(product.specs) : [])))].map((label) => (
            <div className="compare-row" key={label}>
              <div className="compare-label"><b>{catalogText(label, language)}</b></div>
              {compared.map((product) => product ? (
                <div key={`${product.slug}-${label}`}>
                  {label === "Brand"
                    ? product.brand
                    : label === "Category"
                      ? catalogText(product.subcategory, language)
                      : label === "Rating"
                        ? tr(`${product.rating} / 5`, `${product.rating} / 5`)
                        : label === "Delivery"
                          ? catalogText(product.delivery, language)
                          : catalogText(product.specs[label] ?? "—", language)}
                </div>
              ) : null)}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

const checkoutSteps = [
  ["Details", "البيانات"],
  ["Delivery", "التوصيل"],
  ["Payment", "الدفع"],
] as const;

export function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart, language, tr } = useStore();
  const [step, setStep] = useState(1);
  const [delivery, setDelivery] = useState<"delivery" | "collection">("delivery");
  const [payment, setPayment] = useState<"card" | "apple" | "tamara">("card");
  const items = useMemo(
    () => Object.entries(cart).map(([slug, quantity]) => ({ product: getProduct(slug), quantity })).filter((item) => item.product),
    [cart],
  );
  const subtotal = items.reduce((total, item) => total + (item.product?.price ?? 0) * item.quantity, 0);
  const locale = language === "ar" ? "ar-SA" : "en-SA";

  if (!items.length) {
    return (
      <main className="shell empty-page">
        <EmptyState title={tr("Your checkout is empty", "صفحة الدفع فارغة")} copy={tr("Add a product before starting the demo checkout.", "أضف منتجًا قبل بدء تجربة الدفع.")} action={tr("Return to the store", "العودة إلى المتجر")} />
      </main>
    );
  }

  function continueCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 3) {
      setStep((value) => value + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const order = `ATQ-${Math.floor(100000 + Math.random() * 900000)}`;
    clearCart();
    router.push(`/order-success?order=${order}`);
  }

  return (
    <main className="checkout-page shell">
      <Link href={step === 1 ? "/cart" : "#"} onClick={(event) => { if (step > 1) { event.preventDefault(); setStep((value) => value - 1); } }} className="checkout-back"><ArrowLeft size={17} /> {step === 1 ? tr("Back to cart", "العودة إلى السلة") : tr("Previous step", "الخطوة السابقة")}</Link>
      <div className="checkout-heading"><div><span className="eyebrow">{tr("Secure demo checkout", "دفع تجريبي آمن")}</span><h1>{tr("Let’s finish your order", "لنُكمل طلبك")}</h1></div><span><ShieldCheck size={19} /> {tr("No real payment", "لا يوجد دفع حقيقي")}</span></div>
      <ol className="checkout-progress">
        {checkoutSteps.map(([label, labelAr], index) => (
          <li className={step >= index + 1 ? "active" : ""} key={label}>
            <span>{step > index + 1 ? <Check size={15} /> : index + 1}</span><b>{tr(label, labelAr)}</b>
          </li>
        ))}
      </ol>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={continueCheckout}>
          {step === 1 ? (
            <div className="checkout-panel reveal">
              <div className="panel-heading"><span>1</span><div><h2>{tr("Contact & address", "التواصل والعنوان")}</h2><p>{tr("Where should we send order updates?", "أين نرسل تحديثات الطلب؟")}</p></div></div>
              <div className="form-grid">
                <label className="field full-field"><span>{tr("Email address", "البريد الإلكتروني")}</span><input type="email" placeholder="you@example.com" required /></label>
                <label className="field"><span>{tr("First name", "الاسم الأول")}</span><input type="text" placeholder={tr("First name", "الاسم الأول")} required /></label>
                <label className="field"><span>{tr("Last name", "اسم العائلة")}</span><input type="text" placeholder={tr("Last name", "اسم العائلة")} required /></label>
                <label className="field full-field"><span>{tr("Mobile number", "رقم الجوال")}</span><div className="phone-field"><b>+966</b><input type="tel" placeholder="5X XXX XXXX" required /></div></label>
                <label className="field full-field"><span>{tr("Street address", "عنوان الشارع")}</span><input type="text" placeholder={tr("Building, street and district", "المبنى والشارع والحي")} required /></label>
                <label className="field"><span>{tr("City", "المدينة")}</span><select defaultValue="Riyadh"><option value="Riyadh">{tr("Riyadh", "الرياض")}</option><option value="Jeddah">{tr("Jeddah", "جدة")}</option><option value="Dammam">{tr("Dammam", "الدمام")}</option></select></label>
                <label className="field"><span>{tr("Postal code", "الرمز البريدي")}</span><input type="text" placeholder="12345" required /></label>
              </div>
              <label className="save-check"><input type="checkbox" defaultChecked /><span>{tr("Save this address on this device", "حفظ هذا العنوان على هذا الجهاز")}</span></label>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="checkout-panel reveal">
              <div className="panel-heading"><span>2</span><div><h2>{tr("Choose fulfilment", "اختر طريقة الاستلام")}</h2><p>{tr("Both options are free for this demo order.", "الخياران مجانيان لهذا الطلب التجريبي.")}</p></div></div>
              <div className="delivery-options">
                <button type="button" className={delivery === "delivery" ? "selected" : ""} onClick={() => setDelivery("delivery")}>
                  <span className="option-radio">{delivery === "delivery" ? <i /> : null}</span><Truck size={24} /><span><b>{tr("Home delivery", "التوصيل إلى المنزل")}</b><small>{tr("Tomorrow, 10 AM–2 PM · Free", "غدًا، 10 ص–2 م · مجانًا")}</small></span><strong>{tr("FREE", "مجانًا")}</strong>
                </button>
                <button type="button" className={delivery === "collection" ? "selected" : ""} onClick={() => setDelivery("collection")}>
                  <span className="option-radio">{delivery === "collection" ? <i /> : null}</span><Store size={24} /><span><b>{tr("Collect from Ateeq", "الاستلام من عتيق")}</b><small>{tr("King Fahd Road · Ready in 2 hours", "طريق الملك فهد · جاهز خلال ساعتين")}</small></span><strong>{tr("FREE", "مجانًا")}</strong>
                </button>
              </div>
              <div className="checkout-map-placeholder"><MapPin size={24} /><div><b>{delivery === "delivery" ? tr("Delivering to Riyadh", "التوصيل إلى الرياض") : tr("Ateeq Riyadh flagship", "فرع عتيق الرئيسي في الرياض")}</b><small>{delivery === "delivery" ? tr("Exact window confirmed after order", "يُحدد الموعد الدقيق بعد الطلب") : tr("King Fahd Road, Riyadh", "طريق الملك فهد، الرياض")}</small></div></div>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="checkout-panel reveal">
              <div className="panel-heading"><span>3</span><div><h2>{tr("Payment method", "طريقة الدفع")}</h2><p>{tr("This form is for demonstration only.", "هذا النموذج للعرض فقط.")}</p></div></div>
              <div className="payment-options">
                {[
                  ["card", tr("Credit or mada card", "بطاقة ائتمانية أو مدى"), "VISA  MADA", CreditCard],
                  ["apple", "Apple Pay", tr("Fast checkout", "دفع سريع"), CreditCard],
                  ["tamara", tr("Split in 4 with Tamara", "قسّمها على 4 مع تمارا"), tr(`${formatPrice(subtotal / 4, "en-SA")} today`, `${formatPrice(subtotal / 4, "ar-SA")} اليوم`), CreditCard],
                ].map(([key, label, note, Icon]) => {
                  const PayIcon = Icon as typeof CreditCard;
                  return (
                    <button type="button" className={payment === key ? "selected" : ""} onClick={() => setPayment(key as typeof payment)} key={String(key)}>
                      <span className="option-radio">{payment === key ? <i /> : null}</span><PayIcon size={21} /><span><b>{String(label)}</b><small>{String(note)}</small></span>
                    </button>
                  );
                })}
              </div>
              {payment === "card" ? (
                <div className="form-grid card-fields">
                  <label className="field full-field"><span>{tr("Card number", "رقم البطاقة")}</span><input inputMode="numeric" placeholder="4242 4242 4242 4242" required /></label>
                  <label className="field"><span>{tr("Expiry", "تاريخ الانتهاء")}</span><input placeholder={tr("MM / YY", "شهر / سنة")} required /></label>
                  <label className="field"><span>{tr("Security code", "رمز الأمان")}</span><input inputMode="numeric" placeholder="CVC" required /></label>
                  <p className="demo-card-hint full-field"><ShieldCheck size={16} /> {tr("Use any demo-style numbers; nothing is transmitted.", "استخدم أي أرقام تجريبية؛ لن تُرسل أي بيانات.")}</p>
                </div>
              ) : null}
            </div>
          ) : null}

          <button type="submit" className="button button-primary checkout-next">
            {step === 3 ? <><PackageCheck size={19} /> {tr("Place demo order", "تأكيد الطلب التجريبي")}</> : <>{tr("Continue", "متابعة")} <ChevronRight size={19} /></>}
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>{tr("Your order", "طلبك")}</h2>
          <div className="checkout-items">
            {items.map(({ product, quantity }) => product ? (
              <div key={product.slug}>
                <span className="checkout-item-image"><Image src={product.image} alt="" fill sizes="60px" /><b>{quantity}</b></span>
                <span><b>{productName(product, language)}</b><small>{product.options?.[0] ? catalogText(product.options[0], language) : tr("Standard", "قياسي")}</small></span>
                <strong>{formatPrice(product.price * quantity, locale)}</strong>
              </div>
            ) : null)}
          </div>
          <div className="summary-line"><span>{tr("Subtotal", "المجموع الفرعي")}</span><b>{formatPrice(subtotal, locale)}</b></div>
          <div className="summary-line"><span>{tr("Delivery", "التوصيل")}</span><b className="free-copy">{tr("Free", "مجاني")}</b></div>
          <div className="summary-total"><span>{tr("Total", "الإجمالي")}</span><strong>{formatPrice(subtotal, locale)}</strong></div>
          <p className="vat-note">{tr("VAT included · Prices in Saudi Riyals", "شامل ضريبة القيمة المضافة · الأسعار بالريال السعودي")}</p>
        </aside>
      </div>
    </main>
  );
}
