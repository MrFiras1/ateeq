"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Box,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import {
  dealProducts,
  featuredProducts,
  newProducts,
  products,
} from "@/lib/catalog";
import { ProductRail, SectionHeading } from "@/components/store-ui";
import { useStore } from "@/components/store-provider";

const categoryTiles = [
  { label: "Smartphones", labelAr: "الهواتف الذكية", href: "/category/mobiles", image: "/category-images/smartphones.jpg", alt: "Smartphones arranged for comparison", altAr: "مجموعة هواتف ذكية للمقارنة", tone: "blue" },
  { label: "Laptops", labelAr: "أجهزة اللابتوب", href: "/category/electronics", image: "/category-images/laptops.jpg", alt: "Modern laptop workspace", altAr: "مساحة عمل حديثة مع لابتوب", tone: "mint" },
  { label: "Audio", labelAr: "الصوتيات", href: "/search?q=audio", image: "/category-images/audio.jpg", alt: "Premium wireless headphones", altAr: "سماعات لاسلكية مميزة", tone: "orange" },
  { label: "Wearables", labelAr: "الأجهزة القابلة للارتداء", href: "/search?q=wearables", image: "/category-images/wearables.jpg", alt: "Smartwatch on a blue surface", altAr: "ساعة ذكية على سطح أزرق", tone: "lavender" },
  { label: "Gaming", labelAr: "الألعاب الإلكترونية", href: "/search?q=gaming", image: "/category-images/gaming.jpg", alt: "Close-up gaming controller", altAr: "وحدة تحكم ألعاب عن قرب", tone: "navy" },
  { label: "Building sets", labelAr: "مجموعات التركيب", href: "/search?q=building", image: "/category-images/building-sets.jpg", alt: "Colorful building blocks", altAr: "مكعبات تركيب ملونة", tone: "yellow" },
  { label: "Early years", labelAr: "السنوات الأولى", href: "/search?q=early", image: "/category-images/early-years.jpg", alt: "Child playing with toy cars", altAr: "طفل يلعب بسيارات صغيرة", tone: "pink" },
  { label: "Outdoor play", labelAr: "ألعاب الهواء الطلق", href: "/search?q=outdoor", image: "/category-images/outdoor-play.jpg", alt: "Child riding a bicycle", altAr: "طفل يقود دراجة", tone: "green" },
];

const ageOptions = [
  { age: "0–2", label: "First discoveries", labelAr: "الاكتشافات الأولى", image: "/category-images/early-years.jpg" },
  { age: "3–5", label: "Imagine & create", labelAr: "تخيّل وابتكر", image: "/category-images/building-sets.jpg" },
  { age: "6–8", label: "Build new skills", labelAr: "نمِّ مهارات جديدة", image: "/category-images/outdoor-play.jpg" },
  { age: "9+", label: "Bigger challenges", labelAr: "تحديات أكبر", image: "/category-images/gaming.jpg" },
];

const needCards = [
  {
    eyebrow: "Smart value",
    eyebrowAr: "قيمة ذكية",
    title: "Brilliant picks under SAR 500",
    titleAr: "اختيارات رائعة بأقل من 500 ر.س",
    copy: "Speakers, instant cameras and gifts that feel bigger than the budget.",
    copyAr: "مكبرات صوت وكاميرات فورية وهدايا تتجاوز قيمتها ميزانيتك.",
    href: "/search?q=under-500",
    image: products[8].image,
    tone: "sky",
  },
  {
    eyebrow: "Family ready",
    eyebrowAr: "مناسب للعائلة",
    title: "Tech for every shared moment",
    titleAr: "تقنية لكل لحظة تجمعكم",
    copy: "Easy setups for movie nights, study time and keeping in touch.",
    copyAr: "إعدادات سهلة لليالي الأفلام ووقت الدراسة والبقاء على تواصل.",
    href: "/category/electronics",
    image: products[5].image,
    tone: "sand",
  },
  {
    eyebrow: "Learn through play",
    eyebrowAr: "تعلّم باللعب",
    title: "Curious minds start here",
    titleAr: "هنا تبدأ العقول الفضولية",
    copy: "Age-clear STEM, building and make-believe favorites.",
    copyAr: "ألعاب علوم وتركيب وتخيّل مع إرشادات عمرية واضحة.",
    href: "/category/toys",
    image: products[10].image,
    tone: "peach",
  },
];

function DealWindow() {
  const { tr } = useStore();
  return (
    <div className="deal-window">
      <Sparkles size={20} />
      <span><small>{tr("Weekend edit", "مختارات نهاية الأسبوع")}</small><b>{tr("Prices marked clearly", "أسعار واضحة")}</b></span>
    </div>
  );
}

export function HomePage() {
  const { tr } = useStore();
  return (
    <main>
      <section className="home-hero shell reveal">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-light">{tr("Tech for life. Play for joy.", "تقنية للحياة. ولعب للفرح.")}</span>
          <h1>{tr("Everything your family is excited about.", "كل ما تتحمس له عائلتك.")}</h1>
          <p>
            {tr(
              "Genuine mobiles, electronics and toys—with local service and clear delivery promises from a store you can talk to.",
              "جوالات وإلكترونيات وألعاب أصلية، بخدمة محلية ومواعيد توصيل واضحة من متجر قريب منك.",
            )}
          </p>
          <div className="hero-actions">
            <Link href="/category/mobiles" className="button button-light">
              {tr("Shop new tech", "تسوّق أحدث التقنيات")} <ArrowRight size={18} />
            </Link>
            <Link href="/category/toys" className="button button-ghost-light">
              {tr("Find a great toy", "اعثر على لعبة رائعة")}
            </Link>
          </div>
          <div className="hero-proof">
            <span><BadgeCheck size={17} /> {tr("100% genuine", "أصلية 100٪")}</span>
            <span><Truck size={17} /> {tr("Same-day in Riyadh", "في اليوم نفسه داخل الرياض")}</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-product hero-product-main">
            <span>{tr("Latest arrival", "أحدث منتج")}</span>
            <Image
              src={products[1].image}
              alt={tr("Featured smartphone", "جوال مميز")}
              fill
              sizes="(max-width: 800px) 78vw, 520px"
              priority
            />
          </div>
          <Link href="/product/lego-classic-creative-box" className="hero-mini-card hero-mini-toy">
            <span className="hero-mini-image"><Image src="/category-images/building-sets.jpg" alt="" fill sizes="42px" /></span>
            <span><small>{tr("Creative pick", "اختيار إبداعي")}</small><b>{tr("790-piece LEGO box", "صندوق ليغو من 790 قطعة")}</b></span>
          </Link>
          <Link href="/product/sony-wh-1000xm5" className="hero-mini-card hero-mini-audio">
            <span className="hero-mini-image"><Image src="/category-images/audio.jpg" alt="" fill sizes="42px" /></span>
            <span><small>{tr("Quiet, upgraded", "هدوء بتجربة أفضل")}</small><b>{tr("Sony XM5", "سوني XM5")}</b></span>
          </Link>
        </div>
      </section>

      <section className="trust-strip">
        <div className="shell trust-grid">
          <span><PackageCheck size={21} /><b>{tr("Free delivery", "توصيل مجاني")}</b><small>{tr("over SAR 200", "فوق 200 ر.س")}</small></span>
          <span><RotateCcw size={21} /><b>{tr("Easy returns", "إرجاع سهل")}</b><small>{tr("within 14 days", "خلال 14 يومًا")}</small></span>
          <span><ShieldCheck size={21} /><b>{tr("Local warranty", "ضمان محلي")}</b><small>{tr("help when you need it", "دعم وقتما تحتاج")}</small></span>
          <span><Box size={21} /><b>{tr("Click & collect", "اطلب واستلم")}</b><small>{tr("from our Riyadh store", "من متجرنا في الرياض")}</small></span>
        </div>
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow={tr("Start exploring", "ابدأ الاستكشاف")}
          title={tr("What are you shopping for?", "عمّ تبحث اليوم؟")}
          copy={tr("Jump straight to the things your family needs today.", "انتقل مباشرةً إلى ما تحتاجه عائلتك اليوم.")}
        />
        <div className="category-scroller">
          {categoryTiles.map((item) => (
              <Link href={item.href} className={`category-tile tone-${item.tone}`} key={item.label}>
                <span className="category-photo">
                  <Image src={item.image} alt={tr(item.alt, item.altAr)} fill sizes="(max-width: 680px) 42vw, 180px" />
                </span>
                <b>{tr(item.label, item.labelAr)}</b>
                <small>{tr("Explore", "استكشف")} <ArrowRight size={13} /></small>
              </Link>
          ))}
        </div>
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow={tr("Most wanted", "الأكثر طلبًا")}
          title={tr("Customer favorites", "مفضلات العملاء")}
          copy={tr("The products getting the most love this week.", "المنتجات التي نالت أكبر إعجاب هذا الأسبوع.")}
          href="/search?q=featured"
        />
        <ProductRail products={featuredProducts.slice(0, 6)} />
      </section>

      <section className="deal-section">
        <div className="shell">
          <div className="deal-head">
            <div>
              <span className="eyebrow eyebrow-light">{tr("Today only", "اليوم فقط")}</span>
              <h2>{tr("Clear savings. Zero guesswork.", "توفير واضح بلا تخمين.")}</h2>
              <p>{tr("Every deal shows the old price and exactly what you save.", "يعرض كل عرض السعر السابق وقيمة التوفير بدقة.")}</p>
            </div>
            <DealWindow />
          </div>
          <ProductRail products={dealProducts.slice(0, 5)} />
          <Link href="/offers" className="button button-light deal-view-all">
            {tr("View all offers", "عرض جميع العروض")} <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow={tr("Shop your way", "تسوّق بطريقتك")}
          title={tr("Made for real life", "مختارات تناسب يومك")}
          copy={tr("A few easier routes into a big catalog.", "مسارات أسهل لاستكشاف تشكيلة كبيرة.")}
        />
        <div className="need-grid">
          {needCards.map((card) => (
            <Link href={card.href} className={`need-card need-${card.tone}`} key={card.title}>
              <div>
                <span className="eyebrow">{tr(card.eyebrow, card.eyebrowAr)}</span>
                <h3>{tr(card.title, card.titleAr)}</h3>
                <p>{tr(card.copy, card.copyAr)}</p>
                <b>{tr("Shop the edit", "تسوّق المختارات")} <ArrowRight size={16} /></b>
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
          eyebrow={tr("Just landed", "وصل حديثًا")}
          title={tr("Fresh from the boxes", "جديد من الصندوق")}
          copy={tr("New arrivals selected for better days at home and on the go.", "وصل حديثًا ما يجعل أيامك أفضل في المنزل وخارجه.")}
          href="/search?q=new"
        />
        <ProductRail products={newProducts} />
      </section>

      <section className="age-finder shell">
        <div className="age-copy">
          <span className="eyebrow eyebrow-light">{tr("A better birthday starts here", "عيد ميلاد أجمل يبدأ هنا")}</span>
          <h2>{tr("Find the right toy without the guesswork.", "اعثر على اللعبة المناسبة بسهولة.")}</h2>
          <p>{tr("Shop by age, interest or play style—every product includes clear safety guidance.", "تسوّق حسب العمر أو الاهتمام أو أسلوب اللعب، مع إرشادات سلامة واضحة لكل منتج.")}</p>
          <Link href="/category/toys" className="button button-light">
            {tr("Open the toy finder", "افتح دليل الألعاب")} <Sparkles size={17} />
          </Link>
        </div>
        <div className="age-options">
          {ageOptions.map((option) => (
              <Link href={`/search?q=age-${option.age}`} key={option.age}>
                <span className="age-thumb"><Image src={option.image} alt="" fill sizes="48px" /></span>
                <span><b>{tr(`${option.age} yrs`, `${option.age} سنوات`)}</b><small>{tr(option.label, option.labelAr)}</small></span>
                <ArrowRight size={16} />
              </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
