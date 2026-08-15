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
import { useStore } from "@/components/store-provider";

export function OffersPage() {
  const { tr } = useStore();
  const deepest = [...dealProducts].sort(
    (a, b) => (b.oldPrice ?? b.price) - b.price - ((a.oldPrice ?? a.price) - a.price),
  );
  return (
    <main>
      <PageIntro
        tone="coral"
        eyebrow={tr("Ateeq offers", "عروض عتيق")}
        title={tr("Good prices. No treasure hunt required.", "أسعار جيدة من دون عناء البحث.")}
        copy={tr("All of our current demo offers in one place, with the old price and saving clearly shown.", "كل عروضنا التجريبية الحالية في مكان واحد، مع عرض السعر السابق وقيمة التوفير بوضوح.")}
      />
      <section className="offer-coupons shell">
        <div><BadgePercent size={25} /><span><small>{tr("Demo code", "رمز تجريبي")}</small><b>WELCOME10</b></span><p>{tr("10% off selected accessories", "خصم 10٪ على إكسسوارات مختارة")}</p></div>
        <div><Truck size={25} /><span><small>{tr("Automatic", "تلقائي")}</small><b>{tr("FREE DELIVERY", "توصيل مجاني")}</b></span><p>{tr("On orders over SAR 200", "للطلبات فوق 200 ر.س")}</p></div>
        <div><Gift size={25} /><span><small>{tr("Weekend", "نهاية الأسبوع")}</small><b>{tr("TOY BUNDLE", "باقة ألعاب")}</b></span><p>{tr("Save more when you pick two", "وفّر أكثر عند اختيار لعبتين")}</p></div>
      </section>
      <section className="section shell">
        <SectionHeading eyebrow={tr("Limited time", "لفترة محدودة")} title={tr("Offers worth a closer look", "عروض تستحق نظرة أقرب")} copy={tr(`${dealProducts.length} demo prices across mobiles, electronics and play.`, `${dealProducts.length} أسعار تجريبية على الجوالات والإلكترونيات والألعاب.`)} />
        <div className="product-grid offers-grid">
          {deepest.map((product) => (
            <OfferProduct key={product.slug} product={product} />
          ))}
        </div>
      </section>
      <section className="offer-rules shell">
        <ShieldCheck size={28} />
        <div><h2>{tr("Price promises, explained.", "وعود الأسعار، بكل وضوح.")}</h2><p>{tr("Demo discounts are illustrative and not live commercial offers. Production pricing will connect to inventory and promotion rules.", "الخصومات التجريبية توضيحية وليست عروضًا تجارية فعلية. ستتصل أسعار الإطلاق بالمخزون وقواعد العروض.")}</p></div>
        <Link href="/help">{tr("Offer help", "مساعدة العروض")} <ArrowRight size={17} /></Link>
      </section>
    </main>
  );
}

function OfferProduct({ product }: { product: (typeof products)[number] }) {
  const { tr } = useStore();
  const saving = (product.oldPrice ?? product.price) - product.price;
  return (
    <div className="offer-product-wrap">
      <span className="saving-banner">{saving > 0 ? tr(`Save ${saving} SAR`, `وفّر ${saving} ر.س`) : tr("Save today", "وفّر اليوم")}</span>
      <ProductRail products={[product]} />
    </div>
  );
}

const brandDescriptions: Record<string, [string, string]> = {
  Apple: ["Designed to work beautifully together.", "صُممت أجهزتها لتعمل معًا بانسجام."],
  Samsung: ["Bold screens and connected everyday tech.", "شاشات جريئة وتقنية يومية متصلة."],
  Sony: ["Sound, play and picture with serious detail.", "صوت ولعب وصورة بتفاصيل مذهلة."],
  LEGO: ["Build imagination one brick at a time.", "ابنِ الخيال قطعة بعد قطعة."],
  JBL: ["Portable sound made for every plan.", "صوت محمول يناسب كل خططك."],
  PlayStation: ["New worlds, right from the sofa.", "عوالم جديدة تبدأ من أريكتك."],
  Fujifilm: ["Instant memories in joyful color.", "ذكريات فورية بألوان مبهجة."],
  "Hot Wheels": ["Big-speed stories in small packages.", "حكايات سرعة كبيرة في سيارات صغيرة."],
  Makeblock: ["Hands-on coding for curious minds.", "برمجة عملية للعقول الفضولية."],
  "Ateeq Play": ["Thoughtful play, selected locally.", "ألعاب مدروسة ومختارة محليًا."],
};

export function BrandsPage() {
  const { tr } = useStore();
  const [activeBrand, setActiveBrand] = useState("Apple");
  const matches = products.filter((product) => product.brand === activeBrand);
  return (
    <main>
      <PageIntro eyebrow={tr("Brands we trust", "علامات نثق بها")} title={tr("The names you know, with local support.", "أسماء تعرفها مع دعم محلي.")} copy={tr("Explore genuine products from global favorites and carefully chosen play brands.", "استكشف منتجات أصلية من علامات عالمية محبوبة وعلامات ألعاب مختارة بعناية.")} tone="navy" />
      <section className="section shell">
        <div className="brand-directory">
          {brands.map((brand) => (
            <button type="button" className={activeBrand === brand ? "active" : ""} onClick={() => setActiveBrand(brand)} key={brand}>
              <span>{brand.slice(0, 1)}</span><b>{brand}</b><small>{tr(...brandDescriptions[brand])}</small>
            </button>
          ))}
        </div>
      </section>
      <section className="section brand-products">
        <div className="shell">
          <SectionHeading eyebrow={tr("Selected brand", "العلامة المختارة")} title={tr(`Shop ${activeBrand}`, `تسوّق ${activeBrand}`)} copy={tr(...brandDescriptions[activeBrand])} />
          {matches.length ? <ProductRail products={matches} /> : (
            <div className="brand-coming-soon"><Sparkles size={26} /><div><h3>{tr("Products arriving soon", "منتجات تصل قريبًا")}</h3><p>{tr("This brand is part of the future catalog. Try another name to explore the current demo products.", "هذه العلامة جزء من التشكيلة المستقبلية. جرّب اسمًا آخر لاستكشاف المنتجات التجريبية الحالية.")}</p></div></div>
          )}
        </div>
      </section>
    </main>
  );
}

const faqs = [
  ["delivery", "How fast is delivery?", "Eligible Riyadh orders can arrive the same day when ordered before 2 PM. Other demo orders show a 1–3 business-day promise.", "ما سرعة التوصيل؟", "يمكن أن تصل طلبات الرياض المؤهلة في اليوم نفسه عند الطلب قبل الساعة الثانية ظهرًا. وتظهر للطلبات الأخرى مدة من يوم إلى 3 أيام عمل."],
  ["returns", "Can I return an item?", "Unopened products can be returned within 14 days. Faulty-item support follows the warranty terms shown on the product page.", "هل يمكنني إرجاع منتج؟", "يمكن إرجاع المنتجات غير المفتوحة خلال 14 يومًا. ويخضع دعم المنتجات المعيبة لشروط الضمان في صفحة المنتج."],
  ["warranty", "Are electronics genuine and covered?", "Yes. The demo presents every item as genuine and shows its warranty period on the product page.", "هل الإلكترونيات أصلية ومشمولة بالضمان؟", "نعم. تعرض النسخة التجريبية كل منتج على أنه أصلي وتوضح مدة ضمانه في صفحة المنتج."],
  ["toys", "How do I choose an age-appropriate toy?", "Toy cards and product pages include a recommended age. Safety notes appear next to specifications.", "كيف أختار لعبة مناسبة للعمر؟", "تتضمن بطاقات الألعاب وصفحات المنتجات العمر الموصى به، وتظهر ملاحظات السلامة بجوار المواصفات."],
  ["payment", "Does this demo take real payments?", "No. Checkout fields are only a visual demonstration and no values are transmitted or stored.", "هل تقبل النسخة التجريبية مدفوعات حقيقية؟", "لا. حقول الدفع للعرض فقط ولا تُرسل أو تُحفظ أي قيم."],
];

export function HelpPage() {
  const { language, tr } = useStore();
  const [open, setOpen] = useState("delivery");
  const [query, setQuery] = useState("");
  const visible = faqs.filter((item) => item.join(" ").toLowerCase().includes(query.toLowerCase()));
  return (
    <main>
      <PageIntro eyebrow={tr("Ateeq care", "عناية عتيق")} title={tr("How can we help?", "كيف يمكننا مساعدتك؟")} copy={tr("Quick answers, clear policies and friendly ways to reach a real local team.", "إجابات سريعة وسياسات واضحة وطرق سهلة للتواصل مع فريق محلي حقيقي.")} tone="blue" />
      <div className="help-search shell"><Search size={20} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={tr("Search help topics", "ابحث في موضوعات المساعدة")} /><span>{tr(`${visible.length} answers`, `${visible.length} إجابات`)}</span></div>
      <section className="help-shortcuts shell">
        {[
          [PackageSearch, "Track an order", "تتبّع طلبًا", "See the demo delivery journey", "شاهد رحلة التوصيل التجريبية", "/track-order"],
          [Truck, "Delivery", "التوصيل", "Times, fees and collection", "المواعيد والرسوم والاستلام", "/policies/delivery"],
          [Wrench, "Warranty", "الضمان", "Coverage and repair support", "التغطية ودعم الإصلاح", "/policies/warranty"],
          [HeartHandshake, "Returns", "الإرجاع", "Simple return guidance", "إرشادات إرجاع بسيطة", "/policies/returns"],
        ].map(([Icon, title, titleAr, copy, copyAr, href]) => {
          const ItemIcon = Icon as typeof Truck;
          return <Link href={String(href)} key={String(title)}><ItemIcon size={24} /><span><b>{tr(String(title), String(titleAr))}</b><small>{tr(String(copy), String(copyAr))}</small></span><ArrowRight size={17} /></Link>;
        })}
      </section>
      <section className="help-content shell section">
        <div className="faq-list">
          <span className="eyebrow">{tr("Common questions", "أسئلة شائعة")}</span><h2>{tr("Answers without the small print.", "إجابات مباشرة وواضحة.")}</h2>
          {visible.map(([key, question, answer, questionAr, answerAr]) => (
            <div className="faq-item" key={key}>
              <button type="button" onClick={() => setOpen((value) => value === key ? "" : key)} aria-expanded={open === key}><b>{language === "ar" ? questionAr : question}</b><ChevronDown size={19} /></button>
              {open === key ? <p>{language === "ar" ? answerAr : answer}</p> : null}
            </div>
          ))}
          {!visible.length ? <p className="no-faqs">{tr("No exact answer. Try “delivery”, “returns” or “payment”.", "لا توجد إجابة مطابقة. جرّب «التوصيل» أو «الإرجاع» أو «الدفع».")}</p> : null}
        </div>
        <aside className="contact-card">
          <span><LifeBuoy size={26} /></span><h2>{tr("Still need a hand?", "ما زلت بحاجة إلى مساعدة؟")}</h2><p>{tr("Our demo team is available Saturday–Thursday, 9 AM–9 PM.", "فريقنا التجريبي متاح من السبت إلى الخميس، 9 صباحًا–9 مساءً.")}</p>
          <a href="https://wa.me/966115550144" className="button button-primary"><MessageCircle size={18} /> {tr("Chat on WhatsApp", "تحدث عبر واتساب")}</a>
          <a href="mailto:hello@ateeq.store" className="button button-secondary"><Mail size={18} /> {tr("Send an email", "أرسل بريدًا إلكترونيًا")}</a>
          <small>{tr("Demo contact details for interface preview.", "بيانات تواصل تجريبية لمعاينة الواجهة.")}</small>
        </aside>
      </section>
    </main>
  );
}

export function TrackOrderPage() {
  const { tr } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [order, setOrder] = useState("ATQ-248610");
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSubmitted(true); }
  return (
    <main className="track-page shell">
      <Breadcrumbs items={[{ label: tr("Track order", "تتبّع الطلب") }]} />
      <section className="track-card">
        <div className="track-form-wrap">
          <span className="eyebrow">{tr("Delivery, made visible", "رحلة توصيل واضحة")}</span><h1>{tr("Track your order", "تتبّع طلبك")}</h1><p>{tr("Enter a demo order number to see the full delivery journey.", "أدخل رقم طلب تجريبي لمشاهدة رحلة التوصيل كاملة.")}</p>
          <form onSubmit={submit}><label><span>{tr("Order number", "رقم الطلب")}</span><div><PackageSearch size={19} /><input value={order} onChange={(event) => setOrder(event.target.value)} placeholder="ATQ-123456" required /></div></label><button type="submit" className="button button-primary">{tr("Track order", "تتبّع الطلب")} <ArrowRight size={17} /></button></form>
          <small>{tr("Try the prefilled sample number for this demo.", "جرّب الرقم النموذجي المُدخل مسبقًا لهذه التجربة.")}</small>
        </div>
        <div className="track-visual"><PackageCheck size={76} /><span>{tr("Every step,", "كل خطوة،")}<br />{tr("clearly shared.", "واضحة أمامك.")}</span></div>
      </section>
      {submitted ? (
        <section className="tracking-result reveal">
          <div className="tracking-result-head"><div><span className="status-dot" /><span><small>{tr(`Order ${order.toUpperCase()}`, `الطلب ${order.toUpperCase()}`)}</small><h2>{tr("Out for delivery", "خرج للتوصيل")}</h2></span></div><b>{tr("Arriving today, 4–7 PM", "يصل اليوم، 4–7 مساءً")}</b></div>
          <div className="tracking-timeline">
            {[
              [Check, "Order confirmed", "تم تأكيد الطلب", "Yesterday · 10:32 AM", "أمس · 10:32 ص", true],
              [Store, "Packed at Ateeq", "تم التجهيز في عتيق", "Yesterday · 4:18 PM", "أمس · 4:18 م", true],
              [Truck, "Out for delivery", "خرج للتوصيل", "Today · 1:07 PM", "اليوم · 1:07 م", true],
              [MapPin, "Delivered", "تم التوصيل", "Expected by 7 PM", "متوقع قبل 7 م", false],
            ].map(([Icon, label, labelAr, time, timeAr, done]) => { const StepIcon = Icon as typeof Check; return <div className={done ? "done" : ""} key={String(label)}><span><StepIcon size={18} /></span><div><b>{tr(String(label), String(labelAr))}</b><small>{tr(String(time), String(timeAr))}</small></div></div>; })}
          </div>
          <div className="tracking-support"><CircleHelp size={19} /><span><b>{tr("Need to change something?", "تحتاج إلى تغيير شيء؟")}</b><small>{tr("Contact Ateeq care with your order number.", "تواصل مع عناية عتيق واذكر رقم طلبك.")}</small></span><Link href="/help">{tr("Get help", "احصل على المساعدة")}</Link></div>
        </section>
      ) : null}
    </main>
  );
}

export function AccountPage() {
  const { tr } = useStore();
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [complete, setComplete] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setComplete(true); }
  return (
    <main className="account-auth-page shell">
      <div className="auth-card">
        <div className="auth-visual"><span className="auth-icon"><UserRound size={32} /></span><span className="eyebrow eyebrow-light">{tr("Your Ateeq space", "مساحتك في عتيق")}</span><h1>{tr("Orders, saved finds and faster checkout.", "طلباتك ومفضلاتك ودفع أسرع.")}</h1><ul><li><PackageCheck size={18} /> {tr("Keep every order in one place", "احتفظ بكل طلباتك في مكان واحد")}</li><li><HeartHandshake size={18} /> {tr("Save favorites across devices", "احفظ مفضلاتك عبر الأجهزة")}</li><li><LockKeyhole size={18} /> {tr("Secure and simple", "آمن وبسيط")}</li></ul></div>
        <div className="auth-form-wrap">
          {complete ? (
            <div className="auth-success"><span><Check size={27} /></span><h2>{tr("Demo complete", "اكتملت التجربة")}</h2><p>{tr("That’s the full account flow. No details were saved or transmitted.", "هذه تجربة الحساب كاملة. لم تُحفظ أو تُرسل أي بيانات.")}</p><Link href="/" className="button button-primary">{tr("Return home", "العودة للرئيسية")} <ArrowRight size={17} /></Link></div>
          ) : (
            <>
              <div className="auth-tabs"><button type="button" className={mode === "signin" ? "active" : ""} onClick={() => setMode("signin")}>{tr("Sign in", "تسجيل الدخول")}</button><button type="button" className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}>{tr("Create account", "إنشاء حساب")}</button></div>
              <h2>{mode === "signin" ? tr("Welcome back", "مرحبًا بعودتك") : tr("Nice to meet you", "سعداء بلقائك")}</h2><p>{mode === "signin" ? tr("Sign in to continue your demo journey.", "سجّل الدخول لمتابعة تجربتك.") : tr("Create a demo profile in a few seconds.", "أنشئ ملفًا تجريبيًا خلال ثوانٍ.")}</p>
              <form onSubmit={submit}>
                {mode === "register" ? <label className="field"><span>{tr("Full name", "الاسم الكامل")}</span><input type="text" placeholder={tr("Your name", "اسمك")} required /></label> : null}
                <label className="field"><span>{tr("Email address", "البريد الإلكتروني")}</span><input type="email" placeholder="you@example.com" required /></label>
                <label className="field"><span>{tr("Password", "كلمة المرور")}</span><input type="password" placeholder={tr("At least 8 characters", "8 أحرف على الأقل")} minLength={8} required /></label>
                <div className="auth-options"><label><input type="checkbox" /><span>{tr("Remember me", "تذكرني")}</span></label><button type="button">{tr("Forgot password?", "نسيت كلمة المرور؟")}</button></div>
                <button type="submit" className="button button-primary auth-submit">{mode === "signin" ? tr("Sign in", "تسجيل الدخول") : tr("Create demo account", "إنشاء حساب تجريبي")} <ArrowRight size={17} /></button>
              </form>
              <small className="auth-note"><ShieldCheck size={15} /> {tr("Demo only—credentials never leave this page.", "نسخة تجريبية فقط—لن تغادر بيانات الدخول هذه الصفحة.")}</small>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const { tr } = useStore();
  const order = searchParams.get("order") ?? "ATQ-248610";
  return (
    <main className="order-success-page shell">
      <div className="success-check"><Check size={37} /></div><span className="eyebrow">{tr("Order confirmed", "تم تأكيد الطلب")}</span><h1>{tr("That’s on its way.", "طلبك في الطريق.")}</h1><p>{tr("Thanks for trying the Ateeq checkout demo. No payment was taken and no personal details were saved.", "شكرًا لتجربة دفع عتيق. لم تُخصم أي مبالغ ولم تُحفظ أي بيانات شخصية.")}</p>
      <div className="success-order-card"><div><span><small>{tr("Demo order", "طلب تجريبي")}</small><b>{order}</b></span><span><small>{tr("Estimated arrival", "الوصول المتوقع")}</small><b>{tr("Tomorrow, 10 AM–2 PM", "غدًا، 10 ص–2 م")}</b></span></div><div className="success-route"><span className="done"><Check size={15} /></span><i /><span className="active"><PackageCheck size={17} /></span><i /><span><Truck size={17} /></span></div><p><b>{tr("Confirmed", "مؤكد")}</b><span>{tr("We’re preparing your imaginary parcel.", "نعمل على تجهيز طردك التجريبي.")}</span></p></div>
      <div className="success-actions"><Link href={`/track-order`} className="button button-primary">{tr("Track demo order", "تتبّع الطلب التجريبي")} <PackageSearch size={18} /></Link><Link href="/" className="button button-secondary">{tr("Continue shopping", "متابعة التسوق")}</Link></div>
    </main>
  );
}

export function AboutPage() {
  const { tr } = useStore();
  return (
    <main>
      <PageIntro eyebrow={tr("Built around the neighborhood", "صُمم ليكون قريبًا منك")} title={tr("A local store with a wider view.", "متجر محلي برؤية أوسع.")} copy={tr("Ateeq brings today’s technology and the joy of play together, with help that feels human.", "يجمع عتيق بين تقنية اليوم ومتعة اللعب مع مساعدة ودودة وقريبة.")} tone="navy" />
      <section className="about-story shell section">
        <div><span className="eyebrow">{tr("Our idea", "فكرتنا")}</span><h2>{tr("Make the exciting stuff easier to choose.", "نجعل الأشياء الممتعة أسهل اختيارًا.")}</h2><p>{tr("Buying a phone should not require a spreadsheet. Finding a safe birthday gift should not take an afternoon. Ateeq is imagined as the local place that gives you clear answers, genuine products and enough room to enjoy the decision.", "لا ينبغي لشراء جوال أن يتطلب جدولًا معقدًا، ولا للعثور على هدية آمنة أن يستغرق ساعات. تخيلنا عتيق مكانًا محليًا يمنحك إجابات واضحة ومنتجات أصلية ومساحة للاستمتاع بالاختيار.")}</p><p>{tr("This storefront demo translates that idea into a mobile-first shopping experience for Saudi families.", "تحوّل هذه الواجهة التجريبية الفكرة إلى تجربة تسوق مصممة للجوال أولًا للعائلات السعودية.")}</p></div>
        <div className="about-stat-grid"><span><b>3</b><small>{tr("departments, one simple experience", "أقسام وتجربة واحدة بسيطة")}</small></span><span><b>{tr("2 yr", "سنتان")}</b><small>{tr("clear care on key electronics", "رعاية واضحة للإلكترونيات الأساسية")}</small></span><span><b>{tr("14 d", "14 يومًا")}</b><small>{tr("straightforward return window", "مهلة إرجاع واضحة")}</small></span><span><b>{tr("1 team", "فريق واحد")}</b><small>{tr("local support from start to finish", "دعم محلي من البداية إلى النهاية")}</small></span></div>
      </section>
      <section className="values-section"><div className="shell"><SectionHeading eyebrow={tr("What guides us", "ما يوجّهنا")} title={tr("Useful principles, every screen.", "مبادئ عملية في كل شاشة.")} /><div className="values-grid">{[
        [BadgeCheck, "Be clear", "كن واضحًا", "Show the real price, delivery promise, age guidance and warranty before checkout.", "اعرض السعر وموعد التوصيل والعمر المناسب والضمان قبل الدفع."],
        [HeartHandshake, "Stay human", "ابقَ قريبًا", "Use plain language and keep local help within easy reach.", "استخدم لغة بسيطة واجعل الدعم المحلي قريبًا دائمًا."],
        [Sparkles, "Keep the joy", "حافظ على البهجة", "Technology and toys are exciting. The experience should feel that way too.", "التقنية والألعاب ممتعتان، ويجب أن تعكس التجربة ذلك."],
      ].map(([Icon, title, titleAr, copy, copyAr]) => { const ValueIcon = Icon as typeof BadgeCheck; return <div key={String(title)}><ValueIcon size={26} /><h3>{tr(String(title), String(titleAr))}</h3><p>{tr(String(copy), String(copyAr))}</p></div>; })}</div></div></section>
      <section className="store-visit shell"><div><span className="eyebrow eyebrow-light">{tr("Come say hello", "تفضل بزيارتنا")}</span><h2>{tr("Ateeq Riyadh", "عتيق الرياض")}</h2><p>{tr("King Fahd Road · Saturday–Thursday · 9 AM–10 PM", "طريق الملك فهد · السبت–الخميس · 9 ص–10 م")}</p><Link href="/help" className="button button-light">{tr("Contact the store", "تواصل مع المتجر")} <ArrowRight size={17} /></Link></div><div><MapPin size={34} /><span><b>{tr("Riyadh flagship", "فرع الرياض الرئيسي")}</b><small>{tr("Demo location for the storefront concept", "موقع تجريبي لمفهوم المتجر")}</small></span></div></section>
    </main>
  );
}
