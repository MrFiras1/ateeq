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
  Moon,
  PackageSearch,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Sun,
  UserRound,
  X,
  Gamepad2,
  Laptop,
} from "lucide-react";
import { useStore } from "@/components/store-provider";

const primaryLinks = [
  { href: "/category/mobiles", label: "Mobiles", labelAr: "الجوالات", icon: Smartphone },
  { href: "/category/electronics", label: "Electronics", labelAr: "الإلكترونيات", icon: Laptop },
  { href: "/category/toys", label: "Kids' toys", labelAr: "ألعاب الأطفال", icon: Gamepad2 },
  { href: "/offers", label: "Offers", labelAr: "العروض", icon: BadgePercent },
  { href: "/brands", label: "Brands", labelAr: "العلامات التجارية", icon: Sparkles },
];

function Brand() {
  const { tr } = useStore();
  return (
    <Link href="/" className="brand" aria-label={tr("Ateeq home", "الصفحة الرئيسية لعتيق")}>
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
  const {
    cartCount,
    wishlist,
    language,
    theme,
    toggleLanguage,
    toggleTheme,
    tr,
  } = useStore();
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
          <span>{tr("Free delivery over SAR 200", "توصيل مجاني للطلبات فوق 200 ر.س")}</span>
          <span className="announcement-divider" aria-hidden="true" />
          <Link href="/track-order">{tr("Track your order", "تتبّع طلبك")}</Link>
        </p>
      </div>
      <header className="site-header">
        <div className="header-main shell">
          <button
            type="button"
            className="icon-button menu-trigger"
            onClick={() => setMenuOpen(true)}
            aria-label={tr("Open menu", "فتح القائمة")}
          >
            <Menu size={23} />
          </button>
          <Brand />
          <form className="desktop-search" onSubmit={search} role="search">
            <Search size={19} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={tr("Search phones, toys, headphones...", "ابحث عن جوالات أو ألعاب أو سماعات...")}
              aria-label={tr("Search products", "البحث عن المنتجات")}
            />
            <button type="submit">{tr("Search", "بحث")}</button>
          </form>
          <div className="header-actions">
            <button
              type="button"
              className="header-action mobile-search-trigger"
              onClick={() => setSearchOpen((value) => !value)}
              aria-label={tr("Search", "بحث")}
            >
              <Search size={21} />
            </button>
            <button
              type="button"
              className="header-action language-button"
              onClick={toggleLanguage}
              aria-label={tr("Switch language", "تبديل اللغة")}
            >
              <Languages size={20} />
              <span>{language === "en" ? "العربية" : "English"}</span>
            </button>
            <button
              type="button"
              className="header-action theme-button"
              onClick={toggleTheme}
              aria-label={tr(
                theme === "dark" ? "Use light mode" : "Use dark mode",
                theme === "dark" ? "استخدام الوضع الفاتح" : "استخدام الوضع الداكن",
              )}
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              <span>{tr(theme === "dark" ? "Light" : "Dark", theme === "dark" ? "فاتح" : "داكن")}</span>
            </button>
            <Link href="/account" className="header-action account-link">
              <UserRound size={20} />
              <span>{tr("Account", "الحساب")}</span>
            </Link>
            <Link href="/wishlist" className="header-action desktop-only-action">
              <Heart size={20} />
              <span>{tr("Wishlist", "المفضلة")}</span>
              {wishlist.length ? (
                <b className="action-count">{wishlist.length}</b>
              ) : null}
            </Link>
            <Link href="/cart" className="header-action cart-action">
              <ShoppingBag size={21} />
              <span className="desktop-action-label">{tr("Cart", "السلة")}</span>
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
              placeholder={tr("What are you looking for?", "عمّ تبحث؟")}
              aria-label={tr("Search products", "البحث عن المنتجات")}
            />
            <button type="submit">{tr("Go", "اذهب")}</button>
          </form>
        ) : null}

        <div className="header-nav-wrap">
          <nav className="header-nav shell" aria-label={tr("Main navigation", "التنقل الرئيسي")}>
            <button type="button" className="delivery-pill">
              <MapPin size={16} />
              <span>{tr("Deliver to Riyadh", "التوصيل إلى الرياض")}</span>
              <ChevronDown size={14} />
            </button>
            <div className="nav-links">
              {primaryLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={pathname.startsWith(item.href) ? "active" : ""}
                >
                  {tr(item.label, item.labelAr)}
                </Link>
              ))}
            </div>
            <Link href="/help" className="nav-help">
              <CircleHelp size={16} /> {tr("Help", "المساعدة")}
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
            aria-label={tr("Close menu", "إغلاق القائمة")}
          >
            <X size={22} />
          </button>
        </div>
        <div className="drawer-location">
          <MapPin size={18} />
          <div>
            <small>{tr("Your delivery area", "منطقة التوصيل")}</small>
            <strong>{tr("Riyadh, Saudi Arabia", "الرياض، المملكة العربية السعودية")}</strong>
          </div>
        </div>
        <nav className="drawer-nav" aria-label={tr("Mobile navigation", "التنقل عبر الجوال")}>
          {primaryLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
                <span>
                  <Icon size={20} /> {tr(item.label, item.labelAr)}
                </span>
                <span aria-hidden="true">›</span>
              </Link>
            );
          })}
        </nav>
        <div className="drawer-secondary">
          <Link href="/account">
            <UserRound size={18} /> {tr("My demo account", "حسابي التجريبي")}
          </Link>
          <Link href="/track-order">
            <PackageSearch size={18} /> {tr("Track an order", "تتبّع طلبًا")}
          </Link>
          <Link href="/help">
            <CircleHelp size={18} /> {tr("Help & support", "المساعدة والدعم")}
          </Link>
          <button type="button" onClick={toggleLanguage}>
            <Languages size={18} />
            {language === "en" ? "التصفح بالعربية" : "Browse in English"}
          </button>
          <button type="button" onClick={toggleTheme}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            {tr(
              theme === "dark" ? "Use light mode" : "Use dark mode",
              theme === "dark" ? "استخدام الوضع الفاتح" : "استخدام الوضع الداكن",
            )}
          </button>
        </div>
      </aside>
    </>
  );
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, wishlist, tr } = useStore();
  const links = [
    { href: "/", label: tr("Home", "الرئيسية"), icon: Home },
    { href: "/category/mobiles", label: tr("Shop", "تسوّق"), icon: Smartphone },
    { href: "/search", label: tr("Search", "بحث"), icon: Search },
    { href: "/wishlist", label: tr("Saved", "المفضلة"), icon: Heart, count: wishlist.length },
    { href: "/cart", label: tr("Cart", "السلة"), icon: ShoppingBag, count: cartCount },
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label={tr("Quick navigation", "التنقل السريع")}>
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
  const { tr } = useStore();
  return (
    <footer className="site-footer">
      <div className="newsletter shell">
        <div>
          <span className="eyebrow eyebrow-light">{tr("Good things, first", "الجديد يصلك أولًا")}</span>
          <h2>{tr("Offers worth opening.", "عروض تستحق الاطلاع.")}</h2>
          <p>{tr("New tech, birthday ideas and weekend deals—twice a month.", "تقنيات جديدة وأفكار للهدايا وعروض نهاية الأسبوع، مرتين شهريًا.")}</p>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <label className="sr-only" htmlFor="newsletter-email">
            {tr("Email address", "البريد الإلكتروني")}
          </label>
          <input id="newsletter-email" type="email" placeholder="you@example.com" />
          <button type="submit">{tr("Join the list", "اشترك الآن")}</button>
        </form>
      </div>
      <div className="footer-grid shell">
        <div className="footer-brand">
          <Brand />
          <p>
            {tr(
              "Local service, genuine products and a better way to shop tech and toys for every generation.",
              "خدمة محلية ومنتجات أصلية وطريقة أفضل لشراء التقنية والألعاب لكل الأجيال.",
            )}
          </p>
          <div className="footer-contact">
            <a href="tel:+966115550144">+966 11 555 0144</a>
            <a href="mailto:hello@ateeq.store">hello@ateeq.store</a>
          </div>
        </div>
        <div>
          <h3>{tr("Shop", "تسوّق")}</h3>
          <Link href="/category/mobiles">{tr("Mobiles", "الجوالات")}</Link>
          <Link href="/category/electronics">{tr("Electronics", "الإلكترونيات")}</Link>
          <Link href="/category/toys">{tr("Kids' toys", "ألعاب الأطفال")}</Link>
          <Link href="/offers">{tr("Offers", "العروض")}</Link>
        </div>
        <div>
          <h3>{tr("Support", "الدعم")}</h3>
          <Link href="/help">{tr("Help center", "مركز المساعدة")}</Link>
          <Link href="/track-order">{tr("Track order", "تتبّع الطلب")}</Link>
          <Link href="/policies/delivery">{tr("Delivery", "التوصيل")}</Link>
          <Link href="/policies/returns">{tr("Returns", "الإرجاع")}</Link>
        </div>
        <div>
          <h3>{tr("About", "عن عتيق")}</h3>
          <Link href="/about">{tr("Our story", "قصتنا")}</Link>
          <Link href="/brands">{tr("Brands", "العلامات التجارية")}</Link>
          <Link href="/policies/warranty">{tr("Warranty", "الضمان")}</Link>
          <Link href="/policies/privacy">{tr("Privacy", "الخصوصية")}</Link>
        </div>
      </div>
      <div className="footer-bottom shell">
        <p>{tr("© 2026 Ateeq Tech & Play. Demo storefront.", "© 2026 عتيق للتقنية واللعب. متجر تجريبي.")}</p>
        <div className="payment-badges" aria-label={tr("Accepted payment methods", "طرق الدفع المقبولة")}>
          <span>MADA</span>
          <span>VISA</span>
          <span> Pay</span>
          <span>tamara</span>
        </div>
      </div>
    </footer>
  );
}
