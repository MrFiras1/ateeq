"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Check, X } from "lucide-react";
import { getProduct } from "@/lib/catalog";
import type { Language } from "@/lib/i18n";

type Theme = "light" | "dark";
type CartMap = Record<string, number>;

type StoreContextValue = {
  cart: CartMap;
  cartCount: number;
  wishlist: string[];
  compare: string[];
  language: Language;
  theme: Theme;
  addToCart: (slug: string, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  toggleCompare: (slug: string) => void;
  toggleLanguage: () => void;
  toggleTheme: () => void;
  tr: (english: string, arabic: string) => string;
  notify: (message: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEY = "ateeq-demo-store";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartMap>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [language, setLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<Theme>("light");
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<{ message: string; id: number } | null>(
    null,
  );

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as {
            cart?: CartMap;
            wishlist?: string[];
            compare?: string[];
            language?: Language;
            theme?: Theme;
          };
          setCart(parsed.cart ?? {});
          setWishlist(parsed.wishlist ?? []);
          setCompare(parsed.compare ?? []);
          setLanguage(parsed.language ?? "en");
          setTheme(
            parsed.theme ??
              (window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light"),
          );
        } else {
          setTheme(
            window.matchMedia("(prefers-color-scheme: dark)").matches
              ? "dark"
              : "light",
          );
        }
      } catch {
        // A blocked or invalid local store should never stop the shopping demo.
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ cart, wishlist, compare, language, theme }),
    );
  }, [cart, wishlist, compare, language, theme, hydrated]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [language, theme]);

  const tr = useCallback(
    (english: string, arabic: string) =>
      language === "ar" ? arabic : english,
    [language],
  );

  const notify = useCallback((message: string) => {
    setToast({ message, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const addToCart = useCallback(
    (slug: string, quantity = 1) => {
      setCart((current) => ({
        ...current,
        [slug]: (current[slug] ?? 0) + quantity,
      }));
      const product = getProduct(slug);
      notify(
        language === "ar"
          ? `تمت إضافة ${product?.arabicName ?? "المنتج"} إلى السلة`
          : `${product?.name ?? "Item"} added to cart`,
      );
    },
    [language, notify],
  );

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    setCart((current) => {
      if (quantity <= 0) {
        const next = { ...current };
        delete next[slug];
        return next;
      }
      return { ...current, [slug]: quantity };
    });
  }, []);

  const removeFromCart = useCallback(
    (slug: string) => {
      setCart((current) => {
        const next = { ...current };
        delete next[slug];
        return next;
      });
      notify(tr("Item removed from cart", "تمت إزالة المنتج من السلة"));
    },
    [notify, tr],
  );

  const clearCart = useCallback(() => setCart({}), []);

  const toggleWishlist = useCallback(
    (slug: string) => {
      setWishlist((current) => {
        const exists = current.includes(slug);
        notify(
          exists
            ? tr("Removed from wishlist", "تمت الإزالة من المفضلة")
            : tr("Saved to wishlist", "تم الحفظ في المفضلة"),
        );
        return exists
          ? current.filter((item) => item !== slug)
          : [...current, slug];
      });
    },
    [notify, tr],
  );

  const toggleCompare = useCallback(
    (slug: string) => {
      setCompare((current) => {
        if (current.includes(slug)) {
          notify(tr("Removed from compare", "تمت الإزالة من المقارنة"));
          return current.filter((item) => item !== slug);
        }
        if (current.length >= 3) {
          notify(
            tr(
              "You can compare up to 3 products",
              "يمكنك مقارنة 3 منتجات كحد أقصى",
            ),
          );
          return current;
        }
        notify(tr("Added to compare", "تمت الإضافة إلى المقارنة"));
        return [...current, slug];
      });
    },
    [notify, tr],
  );

  const value = useMemo(
    () => ({
      cart,
      cartCount: Object.values(cart).reduce((total, count) => total + count, 0),
      wishlist,
      compare,
      language,
      theme,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      toggleCompare,
      toggleLanguage: () => setLanguage((value) => (value === "en" ? "ar" : "en")),
      toggleTheme: () => setTheme((value) => (value === "light" ? "dark" : "light")),
      tr,
      notify,
    }),
    [
      cart,
      wishlist,
      compare,
      language,
      theme,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      toggleCompare,
      tr,
      notify,
    ],
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast ? (
        <div className="toast" role="status" key={toast.id}>
          <span className="toast-icon">
            <Check size={16} strokeWidth={2.5} />
          </span>
          <span>{toast.message}</span>
          <button
            type="button"
            aria-label={tr("Dismiss notification", "إغلاق الإشعار")}
            onClick={() => setToast(null)}
          >
            <X size={16} />
          </button>
        </div>
      ) : null}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return context;
}
