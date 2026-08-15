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
import {
  Breadcrumbs,
  EmptyState,
  Price,
  ProductRail,
  SectionHeading,
} from "@/components/store-ui";

export function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = wishlist.map(getProduct).filter(Boolean);

  if (!savedProducts.length) {
    return (
      <main className="shell empty-page">
        <EmptyState
          title="Your wishlist is ready for ideas"
          copy="Tap the heart on anything you love and it will wait for you here."
          action="Discover customer favorites"
          href="/search?q=featured"
        />
      </main>
    );
  }

  return (
    <main className="shell account-page">
      <Breadcrumbs items={[{ label: "Wishlist" }]} />
      <div className="page-title-row">
        <div><span className="eyebrow">Saved for later</span><h1>Your wishlist</h1><p>{savedProducts.length} things you’re keeping an eye on.</p></div>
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
  const { addToCart, toggleWishlist } = useStore();
  return (
    <article className="saved-card">
      <Link href={`/product/${product.slug}`} className="saved-image">
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 600px) 36vw, 180px" />
      </Link>
      <div>
        <span className="product-brand">{product.brand}</span>
        <Link href={`/product/${product.slug}`}><h2>{product.name}</h2></Link>
        <Price price={product.price} oldPrice={product.oldPrice} />
        <p className="delivery-copy"><CircleCheck size={14} /> {product.delivery}</p>
        <div className="saved-actions">
          <button type="button" className="button button-primary" onClick={() => addToCart(product.slug)}><ShoppingBag size={17} /> Add to cart</button>
          <button type="button" className="button button-secondary" onClick={() => toggleWishlist(product.slug)}><X size={17} /> Remove</button>
        </div>
      </div>
    </article>
  );
}

export function CartPage() {
  const { cart, updateQuantity, removeFromCart } = useStore();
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
          title="Your cart is taking a little break"
          copy="Add something brilliant and we’ll keep it here while you continue exploring."
          action="Shop featured products"
          href="/search?q=featured"
        />
      </main>
    );
  }

  return (
    <main className="shell cart-page">
      <Breadcrumbs items={[{ label: "Cart" }]} />
      <div className="page-title-row"><div><span className="eyebrow">Almost yours</span><h1>Your cart</h1><p>{items.length} unique {items.length === 1 ? "item" : "items"}</p></div></div>
      <div className="cart-layout">
        <div className="cart-items">
          <div className="cart-delivery-banner"><Truck size={21} /><span><b>You’ve unlocked free delivery</b><small>All items in this cart qualify.</small></span></div>
          {items.map(({ product, quantity }) =>
            product ? (
              <article className="cart-row" key={product.slug}>
                <Link href={`/product/${product.slug}`} className="cart-row-image">
                  <Image src={product.image} alt={product.name} fill sizes="120px" />
                </Link>
                <div className="cart-row-copy">
                  <span className="product-brand">{product.brand}</span>
                  <Link href={`/product/${product.slug}`}><h2>{product.name}</h2></Link>
                  <p className="stock-copy"><CircleCheck size={14} /> In stock · {product.delivery}</p>
                  <Price price={product.price} oldPrice={product.oldPrice} />
                  <div className="cart-row-actions">
                    <div className="quantity-stepper">
                      <button type="button" onClick={() => updateQuantity(product.slug, quantity - 1)} aria-label="Decrease quantity"><Minus size={15} /></button>
                      <span>{quantity}</span>
                      <button type="button" onClick={() => updateQuantity(product.slug, quantity + 1)} aria-label="Increase quantity"><Plus size={15} /></button>
                    </div>
                    <button type="button" className="remove-link" onClick={() => removeFromCart(product.slug)}><Trash2 size={15} /> Remove</button>
                  </div>
                </div>
              </article>
            ) : null,
          )}
        </div>
        <OrderSummary subtotal={subtotal} />
      </div>
      <section className="section cart-recommendations">
        <SectionHeading eyebrow="One more thing" title="Popular add-ons" copy="Frequently picked with items like yours." />
        <ProductRail products={recommended} />
      </section>
    </main>
  );
}

function OrderSummary({ subtotal, checkout = true }: { subtotal: number; checkout?: boolean }) {
  return (
    <aside className="order-summary">
      <h2>Order summary</h2>
      <div className="summary-line"><span>Subtotal</span><b>{formatPrice(subtotal)}</b></div>
      <div className="summary-line"><span>Delivery</span><b className="free-copy">Free</b></div>
      <div className="summary-line subtle"><span>VAT included</span><span>{formatPrice(subtotal * 0.15)}</span></div>
      <div className="summary-total"><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
      {checkout ? (
        <Link href="/checkout" className="button button-primary summary-checkout">Secure checkout <ArrowRight size={18} /></Link>
      ) : null}
      <div className="summary-trust"><ShieldCheck size={18} /><span><b>Secure demo checkout</b><small>No payment will be processed.</small></span></div>
      <div className="payment-badges summary-payments"><span>MADA</span><span>VISA</span><span> Pay</span><span>tamara</span></div>
    </aside>
  );
}

export function ComparePage() {
  const { compare, toggleCompare, addToCart } = useStore();
  const compared = compare.map(getProduct).filter(Boolean);

  if (!compared.length) {
    return (
      <main className="shell empty-page">
        <EmptyState
          title="Nothing to compare yet"
          copy="Use the compare button on any product card to line up features side by side."
          action="Browse electronics"
          href="/category/electronics"
        />
      </main>
    );
  }

  return (
    <main className="shell compare-page">
      <Breadcrumbs items={[{ label: "Compare" }]} />
      <div className="page-title-row"><div><span className="eyebrow">Side by side</span><h1>Compare products</h1><p>Up to three products, with the details that matter.</p></div></div>
      <div className="compare-scroll">
        <div className="compare-table" style={{ "--compare-count": compared.length } as React.CSSProperties}>
          <div className="compare-label compare-top-label"><BarChart3 size={22} /><b>Your selection</b></div>
          {compared.map((product) => product ? (
            <div className="compare-product" key={product.slug}>
              <button type="button" onClick={() => toggleCompare(product.slug)} aria-label={`Remove ${product.name}`}><X size={17} /></button>
              <Link href={`/product/${product.slug}`}><div className="compare-image"><Image src={product.image} alt={product.name} fill sizes="220px" /></div><h2>{product.name}</h2></Link>
              <Price price={product.price} oldPrice={product.oldPrice} />
              <button type="button" className="button button-primary" onClick={() => addToCart(product.slug)}><ShoppingBag size={16} /> Add to cart</button>
            </div>
          ) : null)}
          {["Brand", "Category", "Rating", "Delivery", ...Array.from(new Set(compared.flatMap((product) => product ? Object.keys(product.specs) : [])))].map((label) => (
            <div className="compare-row" key={label}>
              <div className="compare-label"><b>{label}</b></div>
              {compared.map((product) => product ? (
                <div key={`${product.slug}-${label}`}>
                  {label === "Brand" ? product.brand : label === "Category" ? product.subcategory : label === "Rating" ? `${product.rating} / 5` : label === "Delivery" ? product.delivery : product.specs[label] ?? "—"}
                </div>
              ) : null)}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

const checkoutSteps = ["Details", "Delivery", "Payment"];

export function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart } = useStore();
  const [step, setStep] = useState(1);
  const [delivery, setDelivery] = useState<"delivery" | "collection">("delivery");
  const [payment, setPayment] = useState<"card" | "apple" | "tamara">("card");
  const items = useMemo(
    () => Object.entries(cart).map(([slug, quantity]) => ({ product: getProduct(slug), quantity })).filter((item) => item.product),
    [cart],
  );
  const subtotal = items.reduce((total, item) => total + (item.product?.price ?? 0) * item.quantity, 0);

  if (!items.length) {
    return (
      <main className="shell empty-page">
        <EmptyState title="Your checkout is empty" copy="Add a product before starting the demo checkout." action="Return to the store" />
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
      <Link href={step === 1 ? "/cart" : "#"} onClick={(event) => { if (step > 1) { event.preventDefault(); setStep((value) => value - 1); } }} className="checkout-back"><ArrowLeft size={17} /> {step === 1 ? "Back to cart" : "Previous step"}</Link>
      <div className="checkout-heading"><div><span className="eyebrow">Secure demo checkout</span><h1>Let’s finish your order</h1></div><span><ShieldCheck size={19} /> No real payment</span></div>
      <ol className="checkout-progress">
        {checkoutSteps.map((label, index) => (
          <li className={step >= index + 1 ? "active" : ""} key={label}>
            <span>{step > index + 1 ? <Check size={15} /> : index + 1}</span><b>{label}</b>
          </li>
        ))}
      </ol>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={continueCheckout}>
          {step === 1 ? (
            <div className="checkout-panel reveal">
              <div className="panel-heading"><span>1</span><div><h2>Contact & address</h2><p>Where should we send order updates?</p></div></div>
              <div className="form-grid">
                <label className="field full-field"><span>Email address</span><input type="email" placeholder="you@example.com" required /></label>
                <label className="field"><span>First name</span><input type="text" placeholder="First name" required /></label>
                <label className="field"><span>Last name</span><input type="text" placeholder="Last name" required /></label>
                <label className="field full-field"><span>Mobile number</span><div className="phone-field"><b>+966</b><input type="tel" placeholder="5X XXX XXXX" required /></div></label>
                <label className="field full-field"><span>Street address</span><input type="text" placeholder="Building, street and district" required /></label>
                <label className="field"><span>City</span><select defaultValue="Riyadh"><option>Riyadh</option><option>Jeddah</option><option>Dammam</option></select></label>
                <label className="field"><span>Postal code</span><input type="text" placeholder="12345" required /></label>
              </div>
              <label className="save-check"><input type="checkbox" defaultChecked /><span>Save this address on this device</span></label>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="checkout-panel reveal">
              <div className="panel-heading"><span>2</span><div><h2>Choose fulfilment</h2><p>Both options are free for this demo order.</p></div></div>
              <div className="delivery-options">
                <button type="button" className={delivery === "delivery" ? "selected" : ""} onClick={() => setDelivery("delivery")}>
                  <span className="option-radio">{delivery === "delivery" ? <i /> : null}</span><Truck size={24} /><span><b>Home delivery</b><small>Tomorrow, 10 AM–2 PM · Free</small></span><strong>FREE</strong>
                </button>
                <button type="button" className={delivery === "collection" ? "selected" : ""} onClick={() => setDelivery("collection")}>
                  <span className="option-radio">{delivery === "collection" ? <i /> : null}</span><Store size={24} /><span><b>Collect from Ateeq</b><small>King Fahd Road · Ready in 2 hours</small></span><strong>FREE</strong>
                </button>
              </div>
              <div className="checkout-map-placeholder"><MapPin size={24} /><div><b>{delivery === "delivery" ? "Delivering to Riyadh" : "Ateeq Riyadh flagship"}</b><small>{delivery === "delivery" ? "Exact window confirmed after order" : "King Fahd Road, Riyadh"}</small></div></div>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="checkout-panel reveal">
              <div className="panel-heading"><span>3</span><div><h2>Payment method</h2><p>This form is for demonstration only.</p></div></div>
              <div className="payment-options">
                {[
                  ["card", "Credit or mada card", "VISA  MADA", CreditCard],
                  ["apple", "Apple Pay", "Fast checkout", CreditCard],
                  ["tamara", "Split in 4 with Tamara", `${formatPrice(subtotal / 4)} today`, CreditCard],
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
                  <label className="field full-field"><span>Card number</span><input inputMode="numeric" placeholder="4242 4242 4242 4242" required /></label>
                  <label className="field"><span>Expiry</span><input placeholder="MM / YY" required /></label>
                  <label className="field"><span>Security code</span><input inputMode="numeric" placeholder="CVC" required /></label>
                  <p className="demo-card-hint full-field"><ShieldCheck size={16} /> Use any demo-style numbers; nothing is transmitted.</p>
                </div>
              ) : null}
            </div>
          ) : null}

          <button type="submit" className="button button-primary checkout-next">
            {step === 3 ? <><PackageCheck size={19} /> Place demo order</> : <>Continue <ChevronRight size={19} /></>}
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>Your order</h2>
          <div className="checkout-items">
            {items.map(({ product, quantity }) => product ? (
              <div key={product.slug}>
                <span className="checkout-item-image"><Image src={product.image} alt="" fill sizes="60px" /><b>{quantity}</b></span>
                <span><b>{product.name}</b><small>{product.options?.[0] ?? "Standard"}</small></span>
                <strong>{formatPrice(product.price * quantity)}</strong>
              </div>
            ) : null)}
          </div>
          <div className="summary-line"><span>Subtotal</span><b>{formatPrice(subtotal)}</b></div>
          <div className="summary-line"><span>Delivery</span><b className="free-copy">Free</b></div>
          <div className="summary-total"><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
          <p className="vat-note">VAT included · Prices in Saudi Riyals</p>
        </aside>
      </div>
    </main>
  );
}
