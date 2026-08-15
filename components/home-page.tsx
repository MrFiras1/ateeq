"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Baby,
  BadgeCheck,
  Bike,
  Blocks,
  BookOpenCheck,
  Box,
  Gamepad2,
  Gift,
  Headphones,
  Laptop,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Watch,
} from "lucide-react";
import {
  dealProducts,
  featuredProducts,
  newProducts,
  products,
} from "@/lib/catalog";
import { ProductRail, SectionHeading } from "@/components/store-ui";

const categoryTiles = [
  { label: "Smartphones", href: "/category/mobiles", icon: Smartphone, tone: "blue" },
  { label: "Laptops", href: "/category/electronics", icon: Laptop, tone: "mint" },
  { label: "Audio", href: "/search?q=audio", icon: Headphones, tone: "orange" },
  { label: "Wearables", href: "/search?q=wearables", icon: Watch, tone: "lavender" },
  { label: "Gaming", href: "/search?q=gaming", icon: Gamepad2, tone: "navy" },
  { label: "Building sets", href: "/search?q=building", icon: Blocks, tone: "yellow" },
  { label: "Early years", href: "/search?q=early", icon: Baby, tone: "pink" },
  { label: "Outdoor play", href: "/search?q=outdoor", icon: Bike, tone: "green" },
];

const needCards = [
  {
    eyebrow: "Smart value",
    title: "Brilliant picks under SAR 500",
    copy: "Speakers, instant cameras and gifts that feel bigger than the budget.",
    href: "/search?q=under-500",
    image: products[8].image,
    tone: "sky",
  },
  {
    eyebrow: "Family ready",
    title: "Tech for every shared moment",
    copy: "Easy setups for movie nights, study time and keeping in touch.",
    href: "/category/electronics",
    image: products[5].image,
    tone: "sand",
  },
  {
    eyebrow: "Learn through play",
    title: "Curious minds start here",
    copy: "Age-clear STEM, building and make-believe favorites.",
    href: "/category/toys",
    image: products[10].image,
    tone: "peach",
  },
];

function DealWindow() {
  return (
    <div className="deal-window">
      <Sparkles size={20} />
      <span><small>Weekend edit</small><b>Prices marked clearly</b></span>
    </div>
  );
}

export function HomePage() {
  return (
    <main>
      <section className="home-hero shell reveal">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-light">Tech for life. Play for joy.</span>
          <h1>Everything your family is excited about.</h1>
          <p>
            Genuine mobiles, electronics and toys—with local service and clear
            delivery promises from a store you can talk to.
          </p>
          <div className="hero-actions">
            <Link href="/category/mobiles" className="button button-light">
              Shop new tech <ArrowRight size={18} />
            </Link>
            <Link href="/category/toys" className="button button-ghost-light">
              Find a great toy
            </Link>
          </div>
          <div className="hero-proof">
            <span><BadgeCheck size={17} /> 100% genuine</span>
            <span><Truck size={17} /> Same-day in Riyadh</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-product hero-product-main">
            <span>Latest arrival</span>
            <Image
              src={products[1].image}
              alt="Featured smartphone"
              fill
              sizes="(max-width: 800px) 78vw, 520px"
              priority
            />
          </div>
          <Link href="/product/lego-classic-creative-box" className="hero-mini-card hero-mini-toy">
            <Blocks size={24} />
            <span><small>Creative pick</small><b>790-piece LEGO box</b></span>
          </Link>
          <Link href="/product/sony-wh-1000xm5" className="hero-mini-card hero-mini-audio">
            <Headphones size={24} />
            <span><small>Quiet, upgraded</small><b>Sony XM5</b></span>
          </Link>
        </div>
      </section>

      <section className="trust-strip">
        <div className="shell trust-grid">
          <span><PackageCheck size={21} /><b>Free delivery</b><small>over SAR 200</small></span>
          <span><RotateCcw size={21} /><b>Easy returns</b><small>within 14 days</small></span>
          <span><ShieldCheck size={21} /><b>Local warranty</b><small>help when you need it</small></span>
          <span><Box size={21} /><b>Click & collect</b><small>from our Riyadh store</small></span>
        </div>
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow="Start exploring"
          title="What are you shopping for?"
          copy="Jump straight to the things your family needs today."
        />
        <div className="category-scroller">
          {categoryTiles.map((item) => {
            const Icon = item.icon;
            return (
              <Link href={item.href} className={`category-tile tone-${item.tone}`} key={item.label}>
                <span><Icon size={28} strokeWidth={1.8} /></span>
                <b>{item.label}</b>
                <small>Explore <ArrowRight size={13} /></small>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow="Most wanted"
          title="Customer favorites"
          copy="The products getting the most love this week."
          href="/search?q=featured"
        />
        <ProductRail products={featuredProducts.slice(0, 6)} />
      </section>

      <section className="deal-section">
        <div className="shell">
          <div className="deal-head">
            <div>
              <span className="eyebrow eyebrow-light">Today only</span>
              <h2>Clear savings. Zero guesswork.</h2>
              <p>Every deal shows the old price and exactly what you save.</p>
            </div>
            <DealWindow />
          </div>
          <ProductRail products={dealProducts.slice(0, 5)} />
          <Link href="/offers" className="button button-light deal-view-all">
            View all offers <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow="Shop your way"
          title="Made for real life"
          copy="A few easier routes into a big catalog."
        />
        <div className="need-grid">
          {needCards.map((card) => (
            <Link href={card.href} className={`need-card need-${card.tone}`} key={card.title}>
              <div>
                <span className="eyebrow">{card.eyebrow}</span>
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
                <b>Shop the edit <ArrowRight size={16} /></b>
              </div>
              <div className="need-image">
                <Image src={card.image} alt="" fill sizes="(max-width: 700px) 42vw, 260px" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow="Just landed"
          title="Fresh from the boxes"
          copy="New arrivals selected for better days at home and on the go."
          href="/search?q=new"
        />
        <ProductRail products={newProducts} />
      </section>

      <section className="age-finder shell">
        <div className="age-copy">
          <span className="eyebrow eyebrow-light">A better birthday starts here</span>
          <h2>Find the right toy without the guesswork.</h2>
          <p>Shop by age, interest or play style—every product includes clear safety guidance.</p>
          <Link href="/category/toys" className="button button-light">
            Open the toy finder <Sparkles size={17} />
          </Link>
        </div>
        <div className="age-options">
          {[
            ["0–2", "First discoveries", Baby],
            ["3–5", "Imagine & create", Gift],
            ["6–8", "Build new skills", BookOpenCheck],
            ["9+", "Bigger challenges", Gamepad2],
          ].map(([age, label, Icon]) => {
            const AgeIcon = Icon as typeof Baby;
            return (
              <Link href={`/search?q=age-${age}`} key={String(age)}>
                <AgeIcon size={22} />
                <span><b>{String(age)} yrs</b><small>{String(label)}</small></span>
                <ArrowRight size={16} />
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
