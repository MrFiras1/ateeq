"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  BadgePercent,
  Check,
  ChevronDown,
  CircleHelp,
  Gift,
  HeartHandshake,
  LifeBuoy,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  PackageSearch,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
  UserRound,
  Wrench,
} from "lucide-react";
import {
  brands,
  dealProducts,
  products,
} from "@/lib/catalog";
import {
  Breadcrumbs,
  PageIntro,
  ProductRail,
  SectionHeading,
} from "@/components/store-ui";

export function OffersPage() {
  const deepest = [...dealProducts].sort(
    (a, b) => (b.oldPrice ?? b.price) - b.price - ((a.oldPrice ?? a.price) - a.price),
  );
  return (
    <main>
      <PageIntro
        tone="coral"
        eyebrow="Ateeq offers"
        title="Good prices. No treasure hunt required."
        copy="All of our current demo offers in one place, with the old price and saving clearly shown."
      />
      <section className="offer-coupons shell">
        <div><BadgePercent size={25} /><span><small>Demo code</small><b>WELCOME10</b></span><p>10% off selected accessories</p></div>
        <div><Truck size={25} /><span><small>Automatic</small><b>FREE DELIVERY</b></span><p>On orders over SAR 200</p></div>
        <div><Gift size={25} /><span><small>Weekend</small><b>TOY BUNDLE</b></span><p>Save more when you pick two</p></div>
      </section>
      <section className="section shell">
        <SectionHeading eyebrow="Limited time" title="Offers worth a closer look" copy={`${dealProducts.length} demo prices across mobiles, electronics and play.`} />
        <div className="product-grid offers-grid">
          {deepest.map((product) => (
            <OfferProduct key={product.slug} product={product} />
          ))}
        </div>
      </section>
      <section className="offer-rules shell">
        <ShieldCheck size={28} />
        <div><h2>Price promises, explained.</h2><p>Demo discounts are illustrative and not live commercial offers. Production pricing will connect to inventory and promotion rules.</p></div>
        <Link href="/help">Offer help <ArrowRight size={17} /></Link>
      </section>
    </main>
  );
}

function OfferProduct({ product }: { product: (typeof products)[number] }) {
  const saving = (product.oldPrice ?? product.price) - product.price;
  return (
    <div className="offer-product-wrap">
      <span className="saving-banner">Save {saving > 0 ? `${saving} SAR` : "today"}</span>
      <ProductRail products={[product]} />
    </div>
  );
}

const brandDescriptions: Record<string, string> = {
  Apple: "Designed to work beautifully together.",
  Samsung: "Bold screens and connected everyday tech.",
  Sony: "Sound, play and picture with serious detail.",
  LEGO: "Build imagination one brick at a time.",
  JBL: "Portable sound made for every plan.",
  PlayStation: "New worlds, right from the sofa.",
  Fujifilm: "Instant memories in joyful color.",
  "Hot Wheels": "Big-speed stories in small packages.",
  Makeblock: "Hands-on coding for curious minds.",
  "Ateeq Play": "Thoughtful play, selected locally.",
};

export function BrandsPage() {
  const [activeBrand, setActiveBrand] = useState("Apple");
  const matches = products.filter((product) => product.brand === activeBrand);
  return (
    <main>
      <PageIntro eyebrow="Brands we trust" title="The names you know, with local support." copy="Explore genuine products from global favorites and carefully chosen play brands." tone="navy" />
      <section className="section shell">
        <div className="brand-directory">
          {brands.map((brand) => (
            <button type="button" className={activeBrand === brand ? "active" : ""} onClick={() => setActiveBrand(brand)} key={brand}>
              <span>{brand.slice(0, 1)}</span><b>{brand}</b><small>{brandDescriptions[brand]}</small>
            </button>
          ))}
        </div>
      </section>
      <section className="section brand-products">
        <div className="shell">
          <SectionHeading eyebrow="Selected brand" title={`Shop ${activeBrand}`} copy={brandDescriptions[activeBrand]} />
          {matches.length ? <ProductRail products={matches} /> : (
            <div className="brand-coming-soon"><Sparkles size={26} /><div><h3>Products arriving soon</h3><p>This brand is part of the future catalog. Try another name to explore the current demo products.</p></div></div>
          )}
        </div>
      </section>
    </main>
  );
}

const faqs = [
  ["delivery", "How fast is delivery?", "Eligible Riyadh orders can arrive the same day when ordered before 2 PM. Other demo orders show a 1–3 business-day promise."],
  ["returns", "Can I return an item?", "Unopened products can be returned within 14 days. Faulty-item support follows the warranty terms shown on the product page."],
  ["warranty", "Are electronics genuine and covered?", "Yes. The demo presents every item as genuine and shows its warranty period on the product page."],
  ["toys", "How do I choose an age-appropriate toy?", "Toy cards and product pages include a recommended age. Safety notes appear next to specifications."],
  ["payment", "Does this demo take real payments?", "No. Checkout fields are only a visual demonstration and no values are transmitted or stored."],
];

export function HelpPage() {
  const [open, setOpen] = useState("delivery");
  const [query, setQuery] = useState("");
  const visible = faqs.filter((item) => item.join(" ").toLowerCase().includes(query.toLowerCase()));
  return (
    <main>
      <PageIntro eyebrow="Ateeq care" title="How can we help?" copy="Quick answers, clear policies and friendly ways to reach a real local team." tone="blue" />
      <div className="help-search shell"><Search size={20} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search help topics" /><span>{visible.length} answers</span></div>
      <section className="help-shortcuts shell">
        {[
          [PackageSearch, "Track an order", "See the demo delivery journey", "/track-order"],
          [Truck, "Delivery", "Times, fees and collection", "/policies/delivery"],
          [Wrench, "Warranty", "Coverage and repair support", "/policies/warranty"],
          [HeartHandshake, "Returns", "Simple return guidance", "/policies/returns"],
        ].map(([Icon, title, copy, href]) => {
          const ItemIcon = Icon as typeof Truck;
          return <Link href={String(href)} key={String(title)}><ItemIcon size={24} /><span><b>{String(title)}</b><small>{String(copy)}</small></span><ArrowRight size={17} /></Link>;
        })}
      </section>
      <section className="help-content shell section">
        <div className="faq-list">
          <span className="eyebrow">Common questions</span><h2>Answers without the small print.</h2>
          {visible.map(([key, question, answer]) => (
            <div className="faq-item" key={key}>
              <button type="button" onClick={() => setOpen((value) => value === key ? "" : key)} aria-expanded={open === key}><b>{question}</b><ChevronDown size={19} /></button>
              {open === key ? <p>{answer}</p> : null}
            </div>
          ))}
          {!visible.length ? <p className="no-faqs">No exact answer. Try “delivery”, “returns” or “payment”.</p> : null}
        </div>
        <aside className="contact-card">
          <span><LifeBuoy size={26} /></span><h2>Still need a hand?</h2><p>Our demo team is available Saturday–Thursday, 9 AM–9 PM.</p>
          <a href="https://wa.me/966115550144" className="button button-primary"><MessageCircle size={18} /> Chat on WhatsApp</a>
          <a href="mailto:hello@ateeq.store" className="button button-secondary"><Mail size={18} /> Send an email</a>
          <small>Demo contact details for interface preview.</small>
        </aside>
      </section>
    </main>
  );
}

export function TrackOrderPage() {
  const [submitted, setSubmitted] = useState(false);
  const [order, setOrder] = useState("ATQ-248610");
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSubmitted(true); }
  return (
    <main className="track-page shell">
      <Breadcrumbs items={[{ label: "Track order" }]} />
      <section className="track-card">
        <div className="track-form-wrap">
          <span className="eyebrow">Delivery, made visible</span><h1>Track your order</h1><p>Enter a demo order number to see the full delivery journey.</p>
          <form onSubmit={submit}><label><span>Order number</span><div><PackageSearch size={19} /><input value={order} onChange={(event) => setOrder(event.target.value)} placeholder="ATQ-123456" required /></div></label><button type="submit" className="button button-primary">Track order <ArrowRight size={17} /></button></form>
          <small>Try the prefilled sample number for this demo.</small>
        </div>
        <div className="track-visual"><PackageCheck size={76} /><span>Every step,<br />clearly shared.</span></div>
      </section>
      {submitted ? (
        <section className="tracking-result reveal">
          <div className="tracking-result-head"><div><span className="status-dot" /><span><small>Order {order.toUpperCase()}</small><h2>Out for delivery</h2></span></div><b>Arriving today, 4–7 PM</b></div>
          <div className="tracking-timeline">
            {[
              [Check, "Order confirmed", "Yesterday · 10:32 AM", true],
              [Store, "Packed at Ateeq", "Yesterday · 4:18 PM", true],
              [Truck, "Out for delivery", "Today · 1:07 PM", true],
              [MapPin, "Delivered", "Expected by 7 PM", false],
            ].map(([Icon, label, time, done]) => { const StepIcon = Icon as typeof Check; return <div className={done ? "done" : ""} key={String(label)}><span><StepIcon size={18} /></span><div><b>{String(label)}</b><small>{String(time)}</small></div></div>; })}
          </div>
          <div className="tracking-support"><CircleHelp size={19} /><span><b>Need to change something?</b><small>Contact Ateeq care with your order number.</small></span><Link href="/help">Get help</Link></div>
        </section>
      ) : null}
    </main>
  );
}

export function AccountPage() {
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [complete, setComplete] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setComplete(true); }
  return (
    <main className="account-auth-page shell">
      <div className="auth-card">
        <div className="auth-visual"><span className="auth-icon"><UserRound size={32} /></span><span className="eyebrow eyebrow-light">Your Ateeq space</span><h1>Orders, saved finds and faster checkout.</h1><ul><li><PackageCheck size={18} /> Keep every order in one place</li><li><HeartHandshake size={18} /> Save favorites across devices</li><li><LockKeyhole size={18} /> Secure and simple</li></ul></div>
        <div className="auth-form-wrap">
          {complete ? (
            <div className="auth-success"><span><Check size={27} /></span><h2>Demo complete</h2><p>That’s the full account flow. No details were saved or transmitted.</p><Link href="/" className="button button-primary">Return home <ArrowRight size={17} /></Link></div>
          ) : (
            <>
              <div className="auth-tabs"><button type="button" className={mode === "signin" ? "active" : ""} onClick={() => setMode("signin")}>Sign in</button><button type="button" className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}>Create account</button></div>
              <h2>{mode === "signin" ? "Welcome back" : "Nice to meet you"}</h2><p>{mode === "signin" ? "Sign in to continue your demo journey." : "Create a demo profile in a few seconds."}</p>
              <form onSubmit={submit}>
                {mode === "register" ? <label className="field"><span>Full name</span><input type="text" placeholder="Your name" required /></label> : null}
                <label className="field"><span>Email address</span><input type="email" placeholder="you@example.com" required /></label>
                <label className="field"><span>Password</span><input type="password" placeholder="At least 8 characters" minLength={8} required /></label>
                <div className="auth-options"><label><input type="checkbox" /><span>Remember me</span></label><button type="button">Forgot password?</button></div>
                <button type="submit" className="button button-primary auth-submit">{mode === "signin" ? "Sign in" : "Create demo account"} <ArrowRight size={17} /></button>
              </form>
              <small className="auth-note"><ShieldCheck size={15} /> Demo only—credentials never leave this page.</small>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const order = searchParams.get("order") ?? "ATQ-248610";
  return (
    <main className="order-success-page shell">
      <div className="success-check"><Check size={37} /></div><span className="eyebrow">Order confirmed</span><h1>That’s on its way.</h1><p>Thanks for trying the Ateeq checkout demo. No payment was taken and no personal details were saved.</p>
      <div className="success-order-card"><div><span><small>Demo order</small><b>{order}</b></span><span><small>Estimated arrival</small><b>Tomorrow, 10 AM–2 PM</b></span></div><div className="success-route"><span className="done"><Check size={15} /></span><i /><span className="active"><PackageCheck size={17} /></span><i /><span><Truck size={17} /></span></div><p><b>Confirmed</b><span>We’re preparing your imaginary parcel.</span></p></div>
      <div className="success-actions"><Link href={`/track-order`} className="button button-primary">Track demo order <PackageSearch size={18} /></Link><Link href="/" className="button button-secondary">Continue shopping</Link></div>
    </main>
  );
}

export function AboutPage() {
  return (
    <main>
      <PageIntro eyebrow="Built around the neighborhood" title="A local store with a wider view." copy="Ateeq brings today’s technology and the joy of play together, with help that feels human." tone="navy" />
      <section className="about-story shell section">
        <div><span className="eyebrow">Our idea</span><h2>Make the exciting stuff easier to choose.</h2><p>Buying a phone should not require a spreadsheet. Finding a safe birthday gift should not take an afternoon. Ateeq is imagined as the local place that gives you clear answers, genuine products and enough room to enjoy the decision.</p><p>This storefront demo translates that idea into a mobile-first shopping experience for Saudi families.</p></div>
        <div className="about-stat-grid"><span><b>3</b><small>departments, one simple experience</small></span><span><b>2 yr</b><small>clear care on key electronics</small></span><span><b>14 d</b><small>straightforward return window</small></span><span><b>1 team</b><small>local support from start to finish</small></span></div>
      </section>
      <section className="values-section"><div className="shell"><SectionHeading eyebrow="What guides us" title="Useful principles, every screen." /><div className="values-grid">{[
        [BadgeCheck, "Be clear", "Show the real price, delivery promise, age guidance and warranty before checkout."],
        [HeartHandshake, "Stay human", "Use plain language and keep local help within easy reach."],
        [Sparkles, "Keep the joy", "Technology and toys are exciting. The experience should feel that way too."],
      ].map(([Icon, title, copy]) => { const ValueIcon = Icon as typeof BadgeCheck; return <div key={String(title)}><ValueIcon size={26} /><h3>{String(title)}</h3><p>{String(copy)}</p></div>; })}</div></div></section>
      <section className="store-visit shell"><div><span className="eyebrow eyebrow-light">Come say hello</span><h2>Ateeq Riyadh</h2><p>King Fahd Road · Saturday–Thursday · 9 AM–10 PM</p><Link href="/help" className="button button-light">Contact the store <ArrowRight size={17} /></Link></div><div><MapPin size={34} /><span><b>Riyadh flagship</b><small>Demo location for the storefront concept</small></span></div></section>
    </main>
  );
}
