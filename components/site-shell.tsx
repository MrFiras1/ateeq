"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  BadgePercent,
  ChevronDown,
  CircleHelp,
  Heart,
  Home,
  Languages,
  MapPin,
  Menu,
  PackageSearch,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  UserRound,
  X,
  Gamepad2,
  Laptop,
} from "lucide-react";
import { useStore } from "@/components/store-provider";

const primaryLinks = [
  { href: "/category/mobiles", label: "Mobiles", icon: Smartphone },
  { href: "/category/electronics", label: "Electronics", icon: Laptop },
  { href: "/category/toys", label: "Kids' toys", icon: Gamepad2 },
  { href: "/offers", label: "Offers", icon: BadgePercent },
  { href: "/brands", label: "Brands", icon: Sparkles },
];

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Ateeq home">
      <span className="brand-mark">
        <Image
          src="/brand/ateeq-mark.png"
          alt=""
          width={40}
          height={46}
          priority
        />
      </span>
      <span className="brand-copy">
        <strong>ATEEQ</strong>
        <small>TECH & PLAY</small>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, language, toggleLanguage } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  }

  return (
    <>
      <div className="announcement">
        <p>
          <span>Free delivery over SAR 200</span>
          <span className="announcement-divider" aria-hidden="true" />
          <Link href="/track-order">Track your order</Link>
        </p>
      </div>
      <header className="site-header">
        <div className="header-main shell">
          <button
            type="button"
            className="icon-button menu-trigger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={23} />
          </button>
          <Brand />
          <form className="desktop-search" onSubmit={search} role="search">
            <Search size={19} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search phones, toys, headphones..."
              aria-label="Search products"
            />
            <button type="submit">Search</button>
          </form>
          <div className="header-actions">
            <button
              type="button"
              className="header-action mobile-search-trigger"
              onClick={() => setSearchOpen((value) => !value)}
              aria-label="Search"
            >
              <Search size={21} />
            </button>
            <button
              type="button"
              className="header-action language-button"
              onClick={toggleLanguage}
              aria-label="Switch language"
            >
              <Languages size={20} />
              <span>{language === "en" ? "العربية" : "English"}</span>
            </button>
            <Link href="/account" className="header-action account-link">
              <UserRound size={20} />
              <span>Account</span>
            </Link>
            <Link href="/wishlist" className="header-action desktop-only-action">
              <Heart size={20} />
              <span>Wishlist</span>
              {wishlist.length ? (
                <b className="action-count">{wishlist.length}</b>
              ) : null}
            </Link>
            <Link href="/cart" className="header-action cart-action">
              <ShoppingBag size={21} />
              <span className="desktop-action-label">Cart</span>
              {cartCount ? <b className="action-count">{cartCount}</b> : null}
            </Link>
          </div>
        </div>

        {searchOpen ? (
          <form className="mobile-search shell" onSubmit={search} role="search">
            <Search size={19} />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="What are you looking for?"
              aria-label="Search products"
            />
            <button type="submit">Go</button>
          </form>
        ) : null}

        <div className="header-nav-wrap">
          <nav className="header-nav shell" aria-label="Main navigation">
            <button type="button" className="delivery-pill">
              <MapPin size={16} />
              <span>Deliver to Riyadh</span>
              <ChevronDown size={14} />
            </button>
            <div className="nav-links">
              {primaryLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={pathname.startsWith(item.href) ? "active" : ""}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link href="/help" className="nav-help">
              <CircleHelp size={16} /> Help
            </Link>
          </nav>
        </div>
      </header>

      <div
        className={`drawer-backdrop ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <aside
        className={`mobile-drawer ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="drawer-head">
          <Brand />
          <button
            type="button"
            className="icon-button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>
        <div className="drawer-location">
          <MapPin size={18} />
          <div>
            <small>Your delivery area</small>
            <strong>Riyadh, Saudi Arabia</strong>
          </div>
        </div>
        <nav className="drawer-nav" aria-label="Mobile navigation">
          {primaryLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
                <span>
                  <Icon size={20} /> {item.label}
                </span>
                <span aria-hidden="true">›</span>
              </Link>
            );
          })}
        </nav>
        <div className="drawer-secondary">
          <Link href="/account">
            <UserRound size={18} /> My demo account
          </Link>
          <Link href="/track-order">
            <PackageSearch size={18} /> Track an order
          </Link>
          <Link href="/help">
            <CircleHelp size={18} /> Help & support
          </Link>
          <button type="button" onClick={toggleLanguage}>
            <Languages size={18} />
            {language === "en" ? "التصفح بالعربية" : "Browse in English"}
          </button>
        </div>
      </aside>
    </>
  );
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, wishlist } = useStore();
  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/category/mobiles", label: "Shop", icon: Smartphone },
    { href: "/search", label: "Search", icon: Search },
    { href: "/wishlist", label: "Saved", icon: Heart, count: wishlist.length },
    { href: "/cart", label: "Cart", icon: ShoppingBag, count: cartCount },
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Quick navigation">
      {links.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link href={item.href} className={active ? "active" : ""} key={item.href}>
            <span className="mobile-nav-icon">
              <Icon size={20} />
              {item.count ? <b>{item.count}</b> : null}
            </span>
            <small>{item.label}</small>
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="newsletter shell">
        <div>
          <span className="eyebrow eyebrow-light">Good things, first</span>
          <h2>Offers worth opening.</h2>
          <p>New tech, birthday ideas and weekend deals—twice a month.</p>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <input id="newsletter-email" type="email" placeholder="you@example.com" />
          <button type="submit">Join the list</button>
        </form>
      </div>
      <div className="footer-grid shell">
        <div className="footer-brand">
          <Brand />
          <p>
            Local service, genuine products and a better way to shop tech and
            toys for every generation.
          </p>
          <div className="footer-contact">
            <a href="tel:+966115550144">+966 11 555 0144</a>
            <a href="mailto:hello@ateeq.store">hello@ateeq.store</a>
          </div>
        </div>
        <div>
          <h3>Shop</h3>
          <Link href="/category/mobiles">Mobiles</Link>
          <Link href="/category/electronics">Electronics</Link>
          <Link href="/category/toys">Kids&apos; toys</Link>
          <Link href="/offers">Offers</Link>
        </div>
        <div>
          <h3>Support</h3>
          <Link href="/help">Help center</Link>
          <Link href="/track-order">Track order</Link>
          <Link href="/policies/delivery">Delivery</Link>
          <Link href="/policies/returns">Returns</Link>
        </div>
        <div>
          <h3>About</h3>
          <Link href="/about">Our story</Link>
          <Link href="/brands">Brands</Link>
          <Link href="/policies/warranty">Warranty</Link>
          <Link href="/policies/privacy">Privacy</Link>
        </div>
      </div>
      <div className="footer-bottom shell">
        <p>© 2026 Ateeq Tech & Play. Demo storefront.</p>
        <div className="payment-badges" aria-label="Accepted payment methods">
          <span>MADA</span>
          <span>VISA</span>
          <span> Pay</span>
          <span>tamara</span>
        </div>
      </div>
    </footer>
  );
}
