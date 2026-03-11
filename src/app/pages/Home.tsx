import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowLeft, ShoppingBag, Zap, Leaf, Star, ChevronRight, Play } from "lucide-react";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

/* ── Images ──────────────────────────────────────────────────── */
const HERO_IMG = "https://images.unsplash.com/photo-1764166904644-daa27dfedd7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwZmFzaGlvbiUyMGVkaXRvcmlhbCUyMGJvbGQlMjBkcmFtYXRpY3xlbnwxfHx8fDE3NzI1MDAxOTl8MA&ixlib=rb-4.1.0&q=80&w=1080";
const CAT_WOMEN = "https://images.unsplash.com/photo-1590330297626-d7aff25a0431?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHN0cmVldHdlYXIlMjBmYXNoaW9uJTIwZWRpdG9yaWFsJTIwdXJiYW58ZW58MXx8fHwxNzcyNTAwMjAwfDA&ixlib=rb-4.1.0&q=80&w=1080";
const CAT_MEN   = "https://images.unsplash.com/photo-1648111145022-1af83031ade6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBqYWNrZXQlMjBjb2F0JTIwZmFzaGlvbiUyMGxvb2tib29rfGVufDF8fHx8MTc3MjUwMDIwNXww&ixlib=rb-4.1.0&q=80&w=1080";
const CAT_ACC   = "https://images.unsplash.com/photo-1669070781382-030904b24238?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwYWNjZXNzb3JpZXMlMjBoYW5kYmFnJTIwc3VuZ2xhc3NlcyUyMGx1eHVyeXxlbnwxfHx8fDE3NzI1MDAyMDF8MA&ixlib=rb-4.1.0&q=80&w=1080";
const CAT_KIDS  = "https://images.unsplash.com/photo-1587706419216-8845bd1fefd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwZmFzaGlvbiUyMGNvbG9yZnVsJTIwcGxheWZ1bCUyMGNoaWxkcmVuJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzcyNTAwMjAyfDA&ixlib=rb-4.1.0&q=80&w=1080";
const SALE_IMG  = "https://images.unsplash.com/photo-1607083205626-956228d6185d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxlJTIwZGlzY291bnQlMjBmYXNoaW9uJTIwc2hvcHBpbmclMjBjb2xvcmZ1bCUyMGJhZ3N8ZW58MXx8fHwxNzcyNTAwMjAyfDA&ixlib=rb-4.1.0&q=80&w=1080";
const ECO_IMG   = "https://images.unsplash.com/photo-1596456692790-2da19d2e6159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGZhc2hpb24lMjBlY28lMjBncmVlbiUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MjUwMDIwMnww&ixlib=rb-4.1.0&q=80&w=1080";
const DENIM_IMG = "https://images.unsplash.com/photo-1762666167420-181032cbf6d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwZGVuaW0lMjBqZWFucyUyMGZhc2hpb24lMjBtb2RlbCUyMHBvc2V8ZW58MXx8fHwxNzcyNTAwMjA1fDA&ixlib=rb-4.1.0&q=80&w=1080";
const LUX_IMG   = "https://images.unsplash.com/photo-1676914333302-53615f404416?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwYWQlMjBjYW1wYWlnbiUyMGJvbGQlMjBjb2xvcnN8ZW58MXx8fHwxNzcyNTAwMjA2fDA&ixlib=rb-4.1.0&q=80&w=1080";

/* ── Ad Slider data ───────────────────────────────────────────── */
const ADS = [
  {
    id: 0,
    tag: "New Drop",
    headline: "The Denim\nChronicles",
    sub: "90s cuts. Zero compromise. Limited pieces in stock.",
    cta: "Shop Denim",
    to: "/shop/clothing",
    img: DENIM_IMG,
    accent: "#FFE66D",
    bg: "#0A0A0A",
  },
  {
    id: 1,
    tag: "Conscious Fashion",
    headline: "Wear With\nPurpose",
    sub: "Every pre-loved piece keeps 4kg of CO₂ out of the atmosphere.",
    cta: "Go Green",
    to: "/shop",
    img: ECO_IMG,
    accent: "#4ECDC4",
    bg: "#0D1F1E",
  },
  {
    id: 2,
    tag: "Luxury Resale",
    headline: "Icons,\nReborn",
    sub: "Designer pieces at a fraction of the original price.",
    cta: "Explore Luxury",
    to: "/shop/accessories",
    img: LUX_IMG,
    accent: "#FF6B6B",
    bg: "#1A0A0A",
  },
];

/* ── Countdown helper ─────────────────────────────────────────── */
function useCountdown(targetH: number, targetM: number, targetS: number) {
  const [time, setTime] = useState({ h: targetH, m: targetM, s: targetS });
  useEffect(() => {
    const id = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        if (s > 0) return { h, m, s: s - 1 };
        if (m > 0) return { h, m: m - 1, s: 59 };
        if (h > 0) return { h: h - 1, m: 59, s: 59 };
        return { h: 0, m: 0, s: 0 };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* ═══════════════════════════════════════════════════════════════ */
export function Home() {
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const h = t.home;
  const trending = products.slice(0, 8);

  /* Build translated ADS */
  const ADS_T = [
    { id: 0, tag: h.adTag0, headline: h.adHeadline0, sub: h.adSub0, cta: h.adCta0, to: "/shop/clothing",    img: DENIM_IMG, accent: "#FFE66D", bg: "#0A0A0A" },
    { id: 1, tag: h.adTag1, headline: h.adHeadline1, sub: h.adSub1, cta: h.adCta1, to: "/shop",              img: ECO_IMG,   accent: "#4ECDC4", bg: "#0D1F1E" },
    { id: 2, tag: h.adTag2, headline: h.adHeadline2, sub: h.adSub2, cta: h.adCta2, to: "/shop/accessories",  img: LUX_IMG,   accent: "#FF6B6B", bg: "#1A0A0A" },
  ];

  /* Slider */
  const [slide, setSlide] = useState(0);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (idx: number, dir: "next" | "prev" = "next") => {
    if (animating) return;
    setSlideDir(dir);
    setAnimating(true);
    setTimeout(() => {
      setSlide(idx);
      setAnimating(false);
    }, 400);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setSlide((s) => {
        const next = (s + 1) % ADS_T.length;
        setSlideDir("next");
        setAnimating(true);
        setTimeout(() => setAnimating(false), 400);
        return next;
      });
    }, 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const countdown = useCountdown(8, 43, 21);

  /* Newsletter */
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const ad = ADS_T[slide];

  return (
    <div className="overflow-x-hidden">

      {/* ════════════════════════════════════════════════════════ */}
      {/* HERO                                                    */}
      {/* ════════════════════════════════════════════════════════ */}
      <section className="relative bg-[#0A0A0A] min-h-[92vh] flex items-center overflow-hidden">
        {/* Background image — right half */}
        <div className="absolute inset-0 lg:left-[45%] overflow-hidden">
          <img src={HERO_IMG} alt="Hero" className="w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-20 left-[40%] w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: "#4ECDC4" }} />
        <div className="absolute bottom-10 left-[30%] w-48 h-48 rounded-full blur-2xl opacity-15" style={{ background: "#FFE66D" }} />

        {/* Diagonal slash */}
        <div
          className="hidden lg:block absolute top-0 bottom-0 w-32"
          style={{
            left: "calc(45% - 4rem)",
            background: "linear-gradient(to bottom right, #FF6B6B 0%, #4ECDC4 100%)",
            clipPath: "polygon(40% 0%, 100% 0%, 60% 100%, 0% 100%)",
            opacity: 0.18,
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-8 lg:px-16 py-24 w-full">
          <div className="max-w-[640px]">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="w-8 h-[2px] bg-[#FF6B6B]" />
              <span className="text-[#FF6B6B] text-xs tracking-[0.3em] uppercase">Spring / Summer 2026</span>
            </div>

            {/* Headline */}
            <h1
              className="text-white mb-6 leading-none"
              style={{ fontSize: "clamp(3.5rem, 6vw, 7rem)", letterSpacing: "-0.03em", fontWeight: 700, lineHeight: 0.95 }}
            >
              Pre-Loved.
              <br />
              <span style={{ color: "#FF6B6B", fontStyle: "italic", fontWeight: 300 }}>Reimagined.</span>
            </h1>

            <p className="text-white/60 text-lg mb-10 leading-relaxed max-w-md">
              {h.heroSub}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-16">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full text-sm tracking-widest uppercase transition-all duration-300 hover:bg-[#FF6B6B] hover:text-white"
              >
                {h.heroShop}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 border border-white/30 text-white px-8 py-4 rounded-full text-sm tracking-widest uppercase hover:border-white transition-colors"
              >
                <Play className="w-4 h-4" />
                {h.heroHowItWorks}
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-10">
              {[["12K+", "Items Listed"], ["4.9★", "Avg Rating"], ["100%", "Sustainable"]].map(([num, lbl]) => (
                <div key={lbl}>
                  <p className="text-white text-2xl" style={{ fontWeight: 700 }}>{num}</p>
                  <p className="text-white/40 text-xs tracking-widest uppercase mt-0.5">{lbl}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-[1px] h-12 bg-white animate-pulse" />
          <span className="text-white text-[10px] tracking-widest uppercase">Scroll</span>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════ */}
      {/* TICKER TAPE                                             */}
      {/* ════════════════════════════════════════════════════════ */}
      <div className="bg-[#FF6B6B] py-3 overflow-hidden">
        <div className="whitespace-nowrap animate-[ticker_25s_linear_infinite] inline-block">
          {Array(6).fill("NEW ARRIVALS · VINTAGE PICKS · UP TO 70% OFF · SUSTAINABLE FASHION · FREE SHIPPING $50+ · UNIQUE FINDS · ").join("")}
        </div>
        <style>{`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* ════════════════════════════════════════════════════════ */}
      {/* AD SLIDER                                               */}
      {/* ════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden transition-colors duration-700"
        style={{ background: ad.bg, minHeight: "560px" }}
      >
        <div
          className="max-w-[1440px] mx-auto px-8 lg:px-16 py-16 grid lg:grid-cols-2 gap-0 items-center min-h-[560px]"
          style={{
            opacity: animating ? 0 : 1,
            transform: animating ? (slideDir === "next" ? "translateX(-30px)" : "translateX(30px)") : "translateX(0)",
            transition: "opacity 0.4s ease, transform 0.4s ease",
          }}
        >
          {/* Text */}
          <div className="relative z-10 pr-8">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase mb-8"
              style={{ background: ad.accent + "22", color: ad.accent, border: `1px solid ${ad.accent}44` }}
            >
              <Zap className="w-3 h-3" />
              {ad.tag}
            </span>
            <h2
              className="text-white mb-6"
              style={{ fontSize: "clamp(3rem, 5vw, 5.5rem)", fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.03em", whiteSpace: "pre-line" }}
            >
              {ad.headline}
            </h2>
            <p className="text-white/50 text-lg mb-10 max-w-sm leading-relaxed">{ad.sub}</p>
            <Link
              to={ad.to}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm tracking-widest uppercase font-medium transition-all duration-300 hover:gap-5"
              style={{ background: ad.accent, color: "#0A0A0A" }}
            >
              {ad.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Image */}
          <div className="relative h-[420px] rounded-2xl overflow-hidden">
            <img src={ad.img} alt={ad.tag} className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${ad.bg}99 0%, transparent 60%)` }} />
            {/* Accent blob */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-full blur-3xl opacity-30" style={{ background: ad.accent }} />
          </div>
        </div>

        {/* Slider controls */}
        <div className="absolute bottom-8 left-8 lg:left-16 flex items-center gap-6">
          <button
            onClick={() => goTo((slide - 1 + ADS_T.length) % ADS_T.length, "prev")}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-2">
            {ADS_T.map((a, i) => (
              <button
                key={a.id}
                onClick={() => goTo(i, i > slide ? "next" : "prev")}
                className="relative h-[3px] rounded-full overflow-hidden transition-all duration-300"
                style={{ width: i === slide ? "40px" : "16px", background: "rgba(255,255,255,0.2)" }}
              >
                {i === slide && (
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{ background: ad.accent, animation: "progress 5s linear" }}
                  />
                )}
              </button>
            ))}
          </div>
          <button
            onClick={() => goTo((slide + 1) % ADS_T.length, "next")}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-white transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <style>{`@keyframes progress { from { transform: scaleX(0); transform-origin: left; } to { transform: scaleX(1); transform-origin: left; } }`}</style>
        </div>

        {/* Slide counter */}
        <div className="absolute bottom-8 right-8 lg:right-16 text-white/30 text-xs tracking-widest">
          <span className="text-white">{String(slide + 1).padStart(2, "0")}</span> / {String(ADS_T.length).padStart(2, "0")}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════ */}
      {/* FEATURED CATEGORIES                                     */}
      {/* ════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F7F5F2]">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          {/* Header */}
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#FF6B6B] text-xs tracking-[0.3em] uppercase mb-3">Explore</p>
              <h2 className="text-gray-900" style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1 }}>
                {h.categoriesTitle}
              </h2>
            </div>
            <Link to="/shop" className="hidden lg:inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors tracking-widest uppercase">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Asymmetric grid */}
          <div className="grid grid-cols-12 grid-rows-2 gap-4 h-[640px]">
            {/* Women – tall left */}
            <Link to="/shop/clothing" className="group col-span-4 row-span-2 relative overflow-hidden rounded-2xl">
              <img src={CAT_WOMEN} alt="Women" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-white/60 text-xs tracking-[0.2em] uppercase">Collection</span>
                <h3 className="text-white mt-1 mb-3" style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1.1 }}>{h.cat_women}</h3>
                <div className="flex items-center gap-2 text-white text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {h.shopNow} <ArrowRight className="w-3 h-3" />
                </div>
              </div>
              <div className="absolute top-5 left-5 bg-[#FF6B6B] text-white text-[10px] tracking-widest uppercase px-3 py-1 rounded-full">
                New In
              </div>
            </Link>

            {/* Men – top right wide */}
            <Link to="/shop/clothing" className="group col-span-5 row-span-1 relative overflow-hidden rounded-2xl">
              <img src={CAT_MEN} alt="Men" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5">
                <h3 className="text-white" style={{ fontSize: "1.6rem", fontWeight: 700 }}>{h.cat_men}</h3>
                <div className="flex items-center gap-2 text-white/70 text-xs tracking-widest uppercase mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {h.shopNow} <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>

            {/* Accessories – top far right */}
            <Link to="/shop/accessories" className="group col-span-3 row-span-1 relative overflow-hidden rounded-2xl">
              <img src={CAT_ACC} alt="Accessories" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5">
                <h3 className="text-white" style={{ fontSize: "1.2rem", fontWeight: 700 }}>{h.cat_accessories}</h3>
              </div>
            </Link>

            {/* Kids – bottom right wide */}
            <Link to="/shop" className="group col-span-8 row-span-1 relative overflow-hidden rounded-2xl">
              <img src={CAT_KIDS} alt="Kids" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
              <div className="absolute left-6 top-1/2 -translate-y-1/2">
                <span className="text-white/60 text-xs tracking-[0.2em] uppercase">For the little ones</span>
                <h3 className="text-white mt-1" style={{ fontSize: "1.8rem", fontWeight: 700 }}>{h.cat_kids}</h3>
                <div className="flex items-center gap-2 text-white text-xs tracking-widest uppercase mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore <ArrowRight className="w-3 h-3" />
                </div>
              </div>
              <div className="absolute top-5 right-5 bg-[#FFE66D] text-black text-[10px] tracking-widest uppercase px-3 py-1 rounded-full font-medium">
                Under $20
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════ */}
      {/* TRENDING NOW                                            */}
      {/* ════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          {/* Header */}
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#4ECDC4] text-xs tracking-[0.3em] uppercase mb-3">Hot Right Now</p>
              <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1, color: "#0A0A0A" }}>
                {h.trendingTitle}
              </h2>
            </div>
            <div className="hidden lg:flex items-center gap-2">
              <Link to="/shop" className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-xs tracking-widest uppercase hover:bg-[#FF6B6B] transition-colors">
                {h.viewAll} <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {trending.map((product, i) => (
              <TrendingCard key={product.id} product={product} index={i} onAddToCart={() => addToCart(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════ */}
      {/* MID-PAGE PROMO BANNER                                   */}
      {/* ════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#0A0A0A] py-24">
        {/* Background image */}
        <div className="absolute inset-0">
          <img src={SALE_IMG} alt="Sale" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-[#0A0A0A]/60" />
        </div>

        {/* Diagonal accent */}
        <div
          className="absolute inset-y-0 right-0 w-1/3 opacity-10"
          style={{
            background: "linear-gradient(135deg, #FF6B6B, #FFE66D)",
            clipPath: "polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#FF6B6B] text-white px-4 py-2 rounded-full text-xs tracking-widest uppercase mb-8">
              <Zap className="w-3.5 h-3.5" />
              Flash Sale — Today Only
            </div>

            {/* Headline */}
            <h2
              className="text-white mb-3"
              style={{ fontSize: "clamp(3.5rem, 7vw, 7rem)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 0.9 }}
            >
              UP TO
              <br />
              <span style={{ color: "#FFE66D" }}>70% OFF</span>
            </h2>
            <p className="text-white/50 text-lg mb-10 max-w-sm leading-relaxed">
              Thousands of pre-loved pieces, drastically reduced. Grab them before they're gone.
            </p>

            {/* Countdown */}
            <div className="flex gap-4 mb-10">
              {[
                { label: h.hours, val: countdown.h },
                { label: h.minutes, val: countdown.m },
                { label: h.seconds, val: countdown.s },
              ].map(({ label, val }) => (
                <div key={label} className="text-center">
                  <div
                    className="w-20 h-20 rounded-xl flex items-center justify-center text-white mb-2"
                    style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", fontSize: "2.2rem", fontWeight: 800 }}
                  >
                    {String(val).padStart(2, "0")}
                  </div>
                  <p className="text-white/40 text-[10px] tracking-widest uppercase">{label}</p>
                </div>
              ))}
            </div>

            <Link
              to="/shop"
              className="group inline-flex items-center gap-3 bg-[#FF6B6B] text-white px-10 py-5 rounded-full text-sm tracking-widest uppercase transition-all duration-300 hover:bg-white hover:text-black"
            >
              {h.flashSaleTitle}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Floating tags */}
        {[
          { label: "New In", color: "#4ECDC4", top: "15%", right: "12%" },
          { label: "50% Off", color: "#FFE66D", top: "55%", right: "8%" },
          { label: "Exclusive", color: "#FF6B6B", top: "35%", right: "22%" },
        ].map((t) => (
          <div
            key={t.label}
            className="hidden lg:flex absolute items-center gap-1.5 px-4 py-2 rounded-full text-xs tracking-widest uppercase font-medium"
            style={{ top: t.top, right: t.right, background: t.color + "22", color: t.color, border: `1px solid ${t.color}55` }}
          >
            <Star className="w-3 h-3" />
            {t.label}
          </div>
        ))}
      </section>

      {/* ════════════════════════════════════════════════════════ */}
      {/* TRUST BAR                                               */}
      {/* ════════════════════════════════════════════════════════ */}
      <section className="bg-[#F7F5F2] border-y border-gray-200 py-10">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShoppingBag, title: "Free Shipping", sub: "On orders over $50" },
              { icon: Zap, title: "New Items Daily", sub: "Fresh finds every day" },
              { icon: Leaf, title: "Planet Friendly", sub: "Give pieces a second life" },
              { icon: Star, title: "Top Rated", sub: "4.9★ from 12,000+ buyers" },
            ].map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#FF6B6B]" />
                </div>
                <div>
                  <p className="text-gray-900 text-sm" style={{ fontWeight: 600 }}>{title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════ */}
      {/* NEWSLETTER                                              */}
      {/* ════════════════════════════════════════════════════════ */}
      <section className="relative bg-[#0A0A0A] py-28 overflow-hidden">
        {/* Blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: "#FF6B6B" }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ background: "#4ECDC4" }} />

        <div className="relative z-10 max-w-[1440px] mx-auto px-8 lg:px-16 text-center">
          <span className="inline-block text-[#FFE66D] text-xs tracking-[0.3em] uppercase mb-6">Stay in the Loop</span>
          <h2
            className="text-white mx-auto mb-5"
            style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, maxWidth: "700px" }}
          >
            {h.newsletterTitle}
          </h2>
          <p className="text-white/40 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            {h.newsletterSub}
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-3 bg-[#4ECDC4]/10 border border-[#4ECDC4]/30 text-[#4ECDC4] px-8 py-5 rounded-full text-sm tracking-widest uppercase">
              <Star className="w-4 h-4" />
              {h.newsletterSuccess}
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true); }}
              className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
            >
              <input
                type="email"
                required
                placeholder={h.newsletterPlaceholder}
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-7 py-4 text-white text-sm placeholder:text-white/30 outline-none focus:border-[#FF6B6B]/50 transition-colors"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="bg-[#FF6B6B] text-white px-8 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 whitespace-nowrap"
              >
                {h.newsletterBtn}
              </button>
            </form>
          )}

          <p className="text-white/20 text-xs mt-6 tracking-wide">{h.newsletterNote}</p>
        </div>
      </section>
    </div>
  );
}

/* ── Trending Card ──────────────────────────────────────────────── */
function TrendingCard({
  product,
  index,
  onAddToCart,
}: {
  product: { id: string; name: string; price: number; originalPrice?: number; imageUrl: string; condition: string; category: string };
  index: number;
  onAddToCart: () => void;
}) {
  const { t } = useLanguage();
  const [hovered, setHovered] = useState(false);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const accentColors = ["#FF6B6B", "#4ECDC4", "#FFE66D", "#F4A3A8", "#95E1D3", "#FFA07A", "#C5B9E4", "#A8DADC"];
  const accent = accentColors[index % accentColors.length];

  return (
    <div
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
      style={{ background: "#F7F5F2" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
          style={{ transform: hovered ? "scale(1.08)" : "scale(1)" }}
        />
        {/* Gradient overlay on hover */}
        <div
          className="absolute inset-0 transition-opacity duration-400"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 50%)", opacity: hovered ? 1 : 0 }}
        />

        {/* Discount badge */}
        {discount && (
          <div
            className="absolute top-3 left-3 text-white text-[11px] tracking-widest uppercase px-2.5 py-1 rounded-full"
            style={{ background: accent, color: "#0A0A0A", fontWeight: 700 }}
          >
            -{discount}%
          </div>
        )}

        {/* Condition badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-700 text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full">
          {product.condition}
        </div>

        {/* Quick actions on hover */}
        <div
          className="absolute bottom-0 left-0 right-0 p-4 transition-all duration-300"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(12px)" }}
        >
          <button
            onClick={(e) => { e.preventDefault(); onAddToCart(); }}
            className="w-full py-3 rounded-xl text-xs tracking-widest uppercase font-medium transition-all duration-200 hover:opacity-90"
            style={{ background: accent, color: "#0A0A0A" }}
          >
            {t.home.addToCart}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-gray-500 text-[10px] tracking-[0.2em] uppercase mb-1">{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3
            className="text-gray-900 text-sm mb-2 line-clamp-1 hover:text-[#FF6B6B] transition-colors"
            style={{ fontWeight: 600 }}
          >
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-gray-900 text-sm" style={{ fontWeight: 700 }}>${product.price}</span>
          {product.originalPrice && (
            <span className="text-gray-400 text-xs line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>

      {/* Accent bottom line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[3px] transition-all duration-300"
        style={{ background: accent, transform: hovered ? "scaleX(1)" : "scaleX(0)", transformOrigin: "left" }}
      />
    </div>
  );
}
