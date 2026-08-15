"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type RevealStyle = "up" | "zoom" | "inline-start" | "inline-end";

const revealGroups: Array<{
  selector: string;
  style: RevealStyle;
  stagger: number;
}> = [
  { selector: ".home-hero .hero-copy > *", style: "up", stagger: 75 },
  { selector: ".home-hero .hero-visual", style: "zoom", stagger: 0 },
  { selector: ".trust-grid > span", style: "up", stagger: 65 },
  { selector: ".section-heading > *", style: "up", stagger: 90 },
  { selector: ".category-tile", style: "zoom", stagger: 70 },
  { selector: ".product-rail > .product-card", style: "up", stagger: 65 },
  { selector: ".deal-head > *", style: "up", stagger: 100 },
  { selector: ".need-card", style: "up", stagger: 95 },
  { selector: ".age-finder > *:first-child", style: "inline-start", stagger: 0 },
  { selector: ".age-finder > *:last-child", style: "inline-end", stagger: 0 },
  { selector: ".page-intro .narrow-shell > *", style: "up", stagger: 85 },
  { selector: ".catalog-quick-links > *", style: "zoom", stagger: 60 },
  { selector: ".catalog-toolbar", style: "up", stagger: 0 },
  { selector: ".product-grid > .product-card", style: "up", stagger: 55 },
  { selector: ".product-detail > *:first-child", style: "inline-start", stagger: 0 },
  { selector: ".product-detail > *:last-child", style: "inline-end", stagger: 0 },
  { selector: ".product-info > *", style: "up", stagger: 110 },
  { selector: ".product-accordion > *", style: "up", stagger: 65 },
  { selector: ".page-title-row > *", style: "up", stagger: 0 },
  { selector: ".saved-card", style: "up", stagger: 70 },
  { selector: ".cart-delivery-banner, .cart-row, .order-summary", style: "up", stagger: 75 },
  { selector: ".compare-scroll", style: "up", stagger: 0 },
  { selector: ".checkout-heading > *, .checkout-progress > *", style: "up", stagger: 70 },
  { selector: ".checkout-panel, .checkout-summary", style: "up", stagger: 100 },
  { selector: ".offer-coupons > *, .offer-product-wrap", style: "up", stagger: 65 },
  { selector: ".brand-directory > *", style: "zoom", stagger: 55 },
  { selector: ".help-search, .help-shortcuts > *", style: "up", stagger: 65 },
  { selector: ".faq-item, .contact-card", style: "up", stagger: 55 },
  { selector: ".track-card > *, .tracking-result", style: "up", stagger: 100 },
  { selector: ".auth-card > *:first-child", style: "inline-start", stagger: 0 },
  { selector: ".auth-card > *:last-child", style: "inline-end", stagger: 0 },
  { selector: ".success-order-card, .success-actions", style: "up", stagger: 85 },
  { selector: ".about-story > *:first-child, .store-visit > *:first-child", style: "inline-start", stagger: 0 },
  { selector: ".about-story > *:last-child, .store-visit > *:last-child", style: "inline-end", stagger: 0 },
  { selector: ".values-grid > *", style: "up", stagger: 90 },
  { selector: ".policy-layout > *", style: "up", stagger: 100 },
];

export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("scroll-motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-scroll-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" },
    );

    const register = () => {
      revealGroups.forEach((group) => {
        document.querySelectorAll<HTMLElement>(group.selector).forEach((element, index) => {
          if (element.dataset.scrollReveal) return;
          element.dataset.scrollReveal = group.style;
          element.style.setProperty(
            "--scroll-delay",
            `${Math.min((index % 6) * group.stagger, 360)}ms`,
          );
          observer.observe(element);
        });
      });
    };

    const frame = window.requestAnimationFrame(register);
    const mutations = new MutationObserver(register);
    const main = document.querySelector("main");
    if (main) mutations.observe(main, { childList: true, subtree: true });

    return () => {
      window.cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
