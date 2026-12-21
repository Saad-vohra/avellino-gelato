import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Heart,
  IceCreamBowl,
  Info,
  ListChecks,
  Mail,
  MapPin,
  Menu,
  Milk,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  TriangleAlert,
  Wheat,
  X,
  BadgeCheck,
  Coffee,
  CreditCard,
  Headset,
  Hotel,
  Package,
  PartyPopper,
  Store,
  Truck,
  UtensilsCrossed,
  UserRound,
  Minus,
  Plus,
  Trash2,
  CalendarDays,
  LogOut,
  RotateCcw,
  Lock,
  Building2,
  Landmark,
  FileText,
  Smartphone,
  Wallet,
  Banknote,
  LoaderCircle,
  ShieldCheck,
  ScanLine,
  Printer,
  ChevronDown,
  SendHorizontal,
  Repeat,
  Bell,
  Pause,
  Play,
  SkipForward,
  Zap,
  MessageCircle,
  Pencil,
} from "lucide-react";
import QRCode from "qrcode";
import { actions, addDays, cartTotals, defaultsFor, DELIVERY, isSampleOnly, itemCount, priceOf, productInfo, editDeadline, gbp, getState, orderTotals, suggestOrder, tubCount, TUB, useStore } from "./store";
import type { AccountType, CartLine, Customer, DeliveryAddress, FulfilmentMethod, Order, Payment, PaymentMethod, SavedAddress, SavedPayment } from "./store";
import { fl, flavourAllergenAdvice, flavourDetails, flavourFamilies, flavourList, flavourMayContain, img, pickFlavours } from "./catalog";
import type { FlavourFamily } from "./catalog";
import { Breadcrumbs, BuyBox, CartPage, DeliveryProgress, DiscountBox, OrderTimeline, Rating, RecentlyViewed, Reviews, SearchOverlay, ShopPage, WishlistPage } from "./shop";
import { IngredientText, Stroked } from "./ui";
import "./home.css";
import "./samplecheckout.css";
import QuickOrderPage from "./quickorder";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const photos = {
  heroCone: img("cone-hero.webp"),
  emptyCone: img("cone-empty.webp"),
  family: img("deal-family.webp"),
  sundae: img("deal-date.webp"),
  parlour: img("parlour.webp"),
  bogo: img("bogo-badge.svg"),
};

const scoops = {
  pista: img("scoop-pistachio.webp"),
  mango: img("scoop-mango.webp"),
  rajbhog: img("scoop-coffee.webp"),
  berry: img("scoop-strawberry.webp"),
  mawa: img("scoop-meetha.webp"),
  choco: img("scoop-cocoa.webp"),
};

const toppings = {
  strawberry: img("topping-strawberry.webp"),
  pista: img("topping-pistachio.webp"),
  wafer: img("topping-waffle.webp"),
  chocolate: img("topping-chocolate.webp"),
};

const bestsellers = pickFlavours("pistachio", "biscoff", "chocolate-ferrero", "salted-caramel", "alphonso-mango", "raspberry-ripple", "bubblegum-blue", "hazelnut-white-bueno");
const wheelFlavours = pickFlavours("alphonso-mango", "pistachio", "bubblegum-blue", "strawberry", "chocolate-ferrero", "biscoff", "mint-chocolate-chip", "wild-berry");

const contactInfo = {
  hqName: "Avellino Gelato HQ",
  hqLines: ["Unit 2 Gloucester Court", "Leeds", "LS12 2ER"],
  phone: "+44 113 460 1693",
  phoneHref: "tel:+441134601693",
  whatsapp: "https://wa.me/441134601693",
  email: "hello@avellinogelato.in",
  instagram: "https://www.instagram.com/avellinogelato/",
};
const hqMapUrl = `https://maps.google.com/?q=${encodeURIComponent(`${contactInfo.hqName}, ${contactInfo.hqLines.join(", ")}`)}`;

const fade = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

/** Avellino Gelato badge, redrawn as SVG: gold ring, cone, script name and swoosh. Lettering uses currentColor. */
function AvellinoMark({ className = "" }: { className?: string }) {
  return (
    <svg className={`avellino-mark ${className}`} viewBox="80 60 1640 1230" role="img" aria-label="Avellino Gelato">
      <g fill="none" stroke="var(--logo-gold, #f2a93b)" strokeLinecap="round">
        <path d="M 359 519 A 548 548 0 0 1 1395 470" strokeWidth="38" />
        <path d="M 1417 800 A 548 548 0 0 1 350 790" strokeWidth="38" />
        <path d="M 655 290 A 455 455 0 0 1 780 240" strokeWidth="13" />
        <path d="M 1030 240 A 455 455 0 0 1 1160 300" strokeWidth="13" />
        <path d="M 1225 975 A 455 455 0 0 1 585 985" strokeWidth="13" />
      </g>
      <path d="M 676 820 Q 1090 772 1500 728 L 1496 744 Q 1092 792 686 834 Z" fill="var(--logo-gold, #f2a93b)" />
      <path d="M 900 752 Q 1120 734 1330 718" fill="none" stroke="var(--logo-gold, #f2a93b)" strokeWidth="7" strokeLinecap="round" />
      <g fill="currentColor">
        <path d="M 838 300 L 952 300 L 868 492 Z" transform="rotate(-8 895 300)" />
        <circle cx="866" cy="262" r="46" />
        <circle cx="928" cy="250" r="54" />
        <circle cx="898" cy="208" r="50" />
        <text x="890" y="738" textAnchor="middle" textLength="1470" lengthAdjust="spacingAndGlyphs" transform="rotate(-5 890 640)" style={{ font: '400 330px "Pacifico", cursive' }}>Avellino</text>
        <text x="915" y="958" textAnchor="middle" textLength="600" lengthAdjust="spacingAndGlyphs" style={{ font: '400 132px "Paytone One", sans-serif', letterSpacing: "8px" }}>GELATO</text>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={640 + i * 78} y="992" width="44" height="9" rx="4.5" />)}
      </g>
    </svg>
  );
}

function Logo({ full = false }: { full?: boolean }) {
  return (
    <a href="/" className={full ? "logo logo-full" : "logo"} aria-label="Avellino Gelato home">
      <AvellinoMark />
    </a>
  );
}

function Header() {
  const { cart, user, wishlist } = useStore();
  const count = itemCount(cart);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const closeSearch = useCallback(() => setSearching(false), []);
  const links = ["Home", "Flavours", "Wholesale", "Quick Order", "Our Story", "Sell Our Gelato", "Contact"];
  const href = (label: string) =>
    label === "Home" ? "/" : label === "Flavours" ? "/flavours" : label === "Wholesale" ? "/#wholesale" : label === "Our Story" ? "/about" : `/${label.toLowerCase().replace(/ /g, "-")}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="announce"><span>Enquire now: <a href={contactInfo.phoneHref}><strong>{contactInfo.phone.replace("+44 ", "0")}</strong></a></span><span>Next day frozen delivery across UK mainland</span></div>
      <header className={scrolled ? "site-header scrolled" : "site-header"}>
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a href={href(link)} key={link} className={link === "Wholesale" ? "nav-wholesale" : undefined}>
              {link}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="button small desktop-order" href="/flavours">
            Order now
          </a>
          <button className="icon-button search-button" onClick={() => setSearching(true)} aria-label="Search the shop">
            <Search size={20} />
          </button>
          <a className="icon-button cart-button wishlist-link" href="/wishlist" aria-label={`Wishlist: ${wishlist.length} saved`}>
            <Heart size={20} />
            {wishlist.length > 0 && <span>{wishlist.length}</span>}
          </a>
          <a className="icon-button account-button" href={user ? "/account" : "/login"} aria-label={user ? `My account (${user.name})` : "Log in"} title={user ? user.name : "Log in"}>
            <UserRound size={21} />
            {user && <i className="account-dot" />}
          </a>
          <button className="icon-button cart-button" onClick={() => actions.openCart(true)} aria-label={`Basket: ${count} items`}>
            <ShoppingBag size={21} />
            <span>{count}</span>
          </button>
          <button className="icon-button mobile-menu-button" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }}>
            <div className="mobile-menu-top">
              <Logo />
              <button className="icon-button" onClick={() => setOpen(false)} aria-label="Close menu">
                <X />
              </button>
            </div>
            <nav>
              {links.map((link, i) => (
                <motion.a
                  href={href(link)}
                  key={link}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                >
                  <span>0{i + 1}</span> {link}
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu-extra"><a href="/wishlist">Wishlist</a><a href={user ? "/account" : "/login"}>{user ? "My account" : "Log in"}</a><a href="/track">Track my order</a></div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>{searching && <SearchOverlay onClose={closeSearch} />}</AnimatePresence>
      <CartDrawer />
      <ChatAssistant />
    </>
  );
}

function SectionTitle({ eyebrow, script, children }: { eyebrow: string; script?: string; children: React.ReactNode }) {
  return (
    <div className="section-title">
      <span className="script">{script ?? eyebrow.charAt(0) + eyebrow.slice(1).toLowerCase()}</span>
      <h2>{children}</h2>
    </div>
  );
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section
      className={className}
      variants={fade}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.section>
  );
}

function CurvedTitle({ script, text }: { script: string; text: string }) {
  return (
    <div className="curved-title">
      <span className="script">{script}</span>
      <svg viewBox="0 0 1000 230" role="img" aria-label={text}>
        <path id="curved-title-path" d="M 70 215 Q 500 10 930 215" fill="none" />
        {["far", "near", "front"].map((layer, i) => (
          <text key={layer} className={`curve-${layer}`} transform={`translate(${(2 - i) * 5} ${(2 - i) * 5})`}>
            <textPath href="#curved-title-path" startOffset="50%" textAnchor="middle">{text}</textPath>
          </text>
        ))}
      </svg>
    </div>
  );
}

function ParallaxPanel({ src, alt, kicker, title, text, link, side }: { src: string; alt: string; kicker: string; title: string; text: string; link?: string; side: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <div ref={ref} className={`parallax-panel ${side}`}>
      <motion.img src={src} alt={alt} loading="lazy" style={{ y }} />
      <motion.div className="parallax-card" initial={{ y: 70, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.7, ease: "easeOut" }}>
        <span>{kicker}</span>
        <h3>{title}</h3>
        <p>{text}</p>
        {link && <a className="button" href="#outlets">{link} <ArrowRight size={18} /></a>}
      </motion.div>
    </div>
  );
}

/** Pinned scroll scene: a red shape spins open to fill the screen, then the scoops parade across. */
function Indulgence() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bgScale = useTransform(scrollYProgress, [0, 0.32], [0.18, 1]);
  const bgRotate = useTransform(scrollYProgress, [0, 0.32], [-165, 0]);
  const bgRadius = useTransform(scrollYProgress, [0, 0.32], ["46%", "0%"]);
  const titleScale = useTransform(scrollYProgress, [0, 0.3], [0.7, 1]);
  const titleY = useTransform(scrollYProgress, [0.3, 0.5], ["0vh", "-26vh"]);
  const track = useTransform(scrollYProgress, [0.36, 1], [0, 1]);
  const trackTransform = useTransform(track, (t) => `translateX(calc(${(1 - t) * 100}vw - ${t * 100}%))`);
  const items = [
    // transparent cut-outs (public/images/flavours/cutout) so the scoops float on the red
    ...pickFlavours("strawberry", "pistachio", "bubblegum-blue", "biscoff", "chocolate-ferrero", "raspberry-ripple").map((f) => [f.name, img(`flavours/cutout/${f.slug}.png`)]),
  ];
  return (
    <section ref={ref} className="indulgence" aria-label="Earn 2% back on every order as Avellino website credit">
      <div className="indulgence-sticky">
        <motion.div className="indulgence-bg" style={{ scale: bgScale, rotate: bgRotate, borderRadius: bgRadius }} />
        <motion.h2 style={{ scale: titleScale, y: titleY }}>
          Earn 2% back <br /> on every order
          <small className="indulgence-sub">as Avellino website credit</small>
        </motion.h2>
        <motion.div className="indulgence-track" style={{ transform: trackTransform }}>
          {items.map(([name, src]) => (
            <figure key={name}>
              <img src={src} alt={`${name} scoop`} loading="lazy" />
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const heroSlides = [
  {
    theme: "berry",
    kind: "cone",
    kicker: "For cafés, restaurants & hospitality",
    line1: "Premium Italian gelato for",
    accent: "your business.",
    text: "Bring authentic, handcrafted gelato to your customers. Discover our wholesale range, premium flavours and next-day frozen delivery across the UK mainland.",
    main: photos.heroCone,
    alt: "A waffle cone with mango, strawberry and pistachio scoops",
    toppings: [toppings.strawberry, toppings.pista, toppings.wafer, toppings.chocolate],
    note: ["23+", "flavours, made in house"],
  },
  {
    theme: "mango",
    kind: "scoop",
    kicker: "Great Taste 2026 · 2 stars",
    line1: "Mango made",
    accent: "magical.",
    text: flavourDetails["alphonso-mango"].description,
    main: scoops.mango,
    alt: "A scoop of Alphonso mango ice cream",
    toppings: [toppings.wafer, toppings.pista, toppings.strawberry, toppings.chocolate],
    note: ["Award-winning", "Alphonso Mango"],
  },
  {
    theme: "mawa",
    kind: "scoop",
    kicker: "Real milk. Real joy.",
    line1: "Taste the",
    accent: "good stuff.",
    text: flavourDetails.pistachio.description,
    main: scoops.pista,
    alt: "A scoop of pistachio gelato",
    toppings: [toppings.chocolate, toppings.pista, toppings.wafer, toppings.strawberry],
    note: ["Bestseller", "Pistachio"],
  },
];

type HeroSlideData = (typeof heroSlides)[number];

const heroCopy = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.1 + i * 0.1, duration: 0.55, ease: "easeOut" as const } }),
};

function HeroArt({ slide }: { slide: HeroSlideData }) {
  return (
    <div className={`ice-art art-${slide.kind}`} role="img" aria-label={slide.alt}>
      <motion.span className="art-circle" variants={{ hidden: { scale: 0.55, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } } }} />
      <motion.img className="art-main" src={slide.main} alt="" variants={{ hidden: { y: -140, opacity: 0, rotate: -10 }, show: { y: 0, opacity: 1, rotate: 0, transition: { type: "spring", bounce: 0.42, delay: 0.15 } } }} />
      {slide.toppings.map((src, i) => (
        <motion.span className={`floating-piece p-${i}`} key={i} variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { delay: 0.5 + i * 0.09, type: "spring", bounce: 0.5 } } }}>
          <img src={src} alt="" />
        </motion.span>
      ))}
    </div>
  );
}

function HeroSlide({ slide, index, show }: { slide: HeroSlideData; index: number; show: boolean }) {
  const Title = index === 0 ? "h1" : "h2";
  return (
    <motion.div className="hero-grid" initial="hidden" animate={show ? "show" : "hidden"}>
      <div className="hero-copy">
        <motion.span className="eyebrow" custom={0} variants={heroCopy}>{slide.kicker}</motion.span>
        <motion.div custom={1} variants={heroCopy}>
          <Title className="hero-title">
            {slide.line1} <Stroked>{slide.accent}</Stroked>
          </Title>
        </motion.div>
        <motion.p custom={2} variants={heroCopy}>{slide.text}</motion.p>
        <motion.div className="hero-buttons" custom={3} variants={heroCopy}>
          <a className="button" href="#wholesale">
            Explore wholesale <ArrowRight size={18} />
          </a>
          <a className="button button-outline" href="/sell-our-gelato#trade-form">
            Become a stockist
          </a>
        </motion.div>
      </div>
      <div className="hero-visual">
        <HeroArt slide={slide} />
        <motion.div className="hero-note" variants={{ hidden: { opacity: 0, y: 20, rotate: 3 }, show: { opacity: 1, y: 0, rotate: 3, transition: { delay: 0.85 } } }}>
          <Sparkles size={18} />
          <strong>{slide.note[0]}</strong>
          <span>{slide.note[1]}</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

function Hero({ ready }: { ready: boolean }) {
  const [active, setActive] = useState(0);
  return (
    <section className="hero">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        onSlideChange={(swiper) => setActive(swiper.realIndex)}
        className="hero-swiper"
      >
        {heroSlides.map((slide, i) => (
          <SwiperSlide key={slide.accent} className={`hero-slide theme-${slide.theme}`}>
            <HeroSlide slide={slide} index={i} show={ready && i === active} />
          </SwiperSlide>
        ))}
      </Swiper>
      <a className="scroll-down" href="#marquee" aria-label="Scroll down">
        <svg className="spin-text" viewBox="0 0 100 100" aria-hidden="true">
          <path id="scroll-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" fill="none" />
          <text><textPath href="#scroll-circle">SCROLL DOWN • SCROLL DOWN • </textPath></text>
        </svg>
        <ArrowDown />
      </a>
    </section>
  );
}

function Marquee() {
  const rows = [
    { label: "Fruity", tone: "pill-pink", items: flavourList.filter((f) => f.family === "Fruity").map((f) => [f.name, fl(f.slug)]) },
    { label: "Indulgent", tone: "pill-sky", items: flavourList.filter((f) => f.family !== "Fruity").slice(0, 9).map((f) => [f.name, fl(f.slug)]) },
  ];
  return (
    <section id="marquee" className="marquee-wrap" aria-label="Popular flavours">
      {rows.map((row, r) => (
        <div className={r ? "marquee-row reverse" : "marquee-row"} key={row.label}>
          <span className={`marquee-pill ${row.tone}`}>{row.label}</span>
          <div className="marquee-track">
            <div className="marquee-inner">
              {[...row.items, ...row.items].map(([name, src], i) => (
                <span className="marquee-item" key={i} aria-hidden={i >= row.items.length}>
                  <img src={src} alt="" />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

function StatsPromises() {
  const stats = [
    ["4", "Flavour families"],
    ["23", "Flavours"],
    ["10+", "Sweet years"],
    ["50K+", "Happy smiles"],
  ];
  const promises = [
    [Milk, "Pure Milk", "Sourced fresh from trusted local dairies."],
    [Wheat, "No Shortcuts", "Patiently churned for a silkier scoop."],
    [Sparkles, "Fresh Every Day", "Made in small, joyful batches."],
    [Heart, "Made with Care", "Ingredients we proudly serve family."],
  ] as const;
  return (
    <Reveal className="section promises-section">
      <div className="container">
        <div className="stats">
          {stats.map(([number, label]) => (
            <div key={label}>
              <strong><Stroked tone="warm">{number}</Stroked></strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <SectionTitle eyebrow="OUR PROMISE">
          Goodness in <Stroked>every scoop.</Stroked>
        </SectionTitle>
        <div className="promise-grid">
          {promises.map(([Icon, title, text]) => (
            <article className="promise-card" key={title}>
              <div className="promise-icon">
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function ProductVisual({ src, name }: { src: string; name: string }) {
  return (
    <div className="product-visual">
      <img src={src} alt={`${name} gelato`} loading="lazy" />
    </div>
  );
}

function Bestsellers() {
  return (
    <Reveal className="section bestsellers" >
      <div className="container" id="bestsellers">
        <div className="title-row">
          <SectionTitle eyebrow="MOST LOVED">
            Meet our <Stroked>crowd pleasers.</Stroked>
          </SectionTitle>
          <div className="slider-arrows">
            <button className="icon-button best-prev" aria-label="Previous flavour"><ChevronLeft /></button>
            <button className="icon-button best-next" aria-label="Next flavour"><ChevronRight /></button>
          </div>
        </div>
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{ prevEl: ".best-prev", nextEl: ".best-next" }}
          autoplay={{ delay: 2600, disableOnInteraction: false }}
          loop
          spaceBetween={18}
          breakpoints={{ 0: { slidesPerView: 1.15 }, 640: { slidesPerView: 2.15 }, 960: { slidesPerView: 3 }, 1200: { slidesPerView: 4 } }}
        >
          {bestsellers.map((item) => (
            <SwiperSlide key={item.slug}>
              <article className="product-card">
                {item.badge && <span className="badge">{item.badge}</span>}
                <a href={`/flavours/${item.slug}`}><ProductVisual src={fl(item.slug)} name={item.name} /></a>
                <h3><a href={`/flavours/${item.slug}`}>{item.name}</a></h3>
                <p>{item.note}</p>
                <div className="product-bottom">
                  <small className="card-family tub-price">5L tub · <strong>{gbp(TUB.price)}</strong></small>
                  <button className="add-button" onClick={() => actions.addTub(item.slug)}>Add +</button>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
        <p className="shop-all-link"><a className="button" href="/flavours">Shop all {flavourList.length} flavours <ArrowRight size={18} /></a></p>
      </div>
    </Reveal>
  );
}

const sprinkleColours = ["#f00540", "#fca081", "#8fd8f5", "#ffd23f", "#fff", "#b98af0"];

/** Spin-the-wheel flavour picker: the dial turns, the section floods with the flavour's colour. */
function FlavourWheel() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [added, setAdded] = useState(false);
  const reduced = useReducedMotion();
  const count = wheelFlavours.length;
  const angle = 360 / count;
  const index = ((step % count) + count) % count;
  const active = wheelFlavours[index];
  const story = { bg: active.colour, ink: active.ink, note: active.note, meters: active.meters };
  const sprinkles = useMemo(
    () => Array.from({ length: 22 }, (_, i) => ({ left: (i * 37) % 100, delay: -((i * 1.7) % 9), duration: 7 + ((i * 13) % 6), rotate: (i * 47) % 180, colour: sprinkleColours[i % sprinkleColours.length] })),
    [],
  );

  useEffect(() => {
    if (paused || reduced) return;
    const timer = setTimeout(() => setStep((s) => s + 1), 3800);
    return () => clearTimeout(timer);
  }, [step, paused, reduced]);

  const select = (i: number) => {
    const delta = ((i - index + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);
    setStep((s) => s + delta);
  };
  const add = () => {
    actions.addTub(active.slug);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.section
      className="section flavour-wheel"
      animate={{ backgroundColor: story.bg, color: story.ink }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="sprinkle-rain" aria-hidden="true">
        {sprinkles.map((sp, i) => (
          <span key={i} style={{ left: `${sp.left}%`, background: sp.colour, animationDelay: `${sp.delay}s`, animationDuration: `${sp.duration}s`, rotate: `${sp.rotate}deg` }} />
        ))}
      </div>
      <div className="container wheel-layout">
        <div className="wheel-copy">
          <SectionTitle eyebrow="SPIN THE WHEEL">
            Find your <Stroked>flavour mood.</Stroked>
          </SectionTitle>
          <div className="wheel-info" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={active.name} initial="hidden" animate="show" exit="exit">
                <motion.span className="wheel-badge" variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 }, exit: { opacity: 0 } }}>{active.badge ?? active.family}</motion.span>
                <h3 className="wheel-name" aria-label={active.name}>
                  {active.name.split(" ").map((word, w, words) => {
                    const offset = words.slice(0, w).join(" ").length + (w ? 1 : 0);
                    return (
                      <span className="wheel-word" key={w} aria-hidden="true">
                        {word.split("").map((ch, i) => (
                          <motion.span
                            key={i}
                            variants={{ hidden: { y: "0.9em", opacity: 0, rotate: 12 }, show: { y: 0, opacity: 1, rotate: 0, transition: { delay: (offset + i) * 0.03, type: "spring", bounce: 0.45 } }, exit: { y: "-0.6em", opacity: 0, transition: { duration: 0.18 } } }}
                          >
                            {ch}
                          </motion.span>
                        ))}
                      </span>
                    );
                  })}
                </h3>
                <motion.p variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { delay: 0.25 } }, exit: { opacity: 0 } }}>{story.note}</motion.p>
              </motion.div>
            </AnimatePresence>
            <div className="taste-meters">
              {["Creaminess", "Sweetness", "Crunch"].map((label, i) => (
                <div className="meter" key={label}>
                  <span>{label}</span>
                  <div className="meter-track">
                    <motion.i animate={{ width: `${story.meters[i]}%` }} transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 * i }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="wheel-actions">
              <strong className="wheel-family">5L tub · {gbp(TUB.price)} <small>≈ {TUB.scoops} scoops</small></strong>
              <button className="button" onClick={add}>
                {added ? <>Added <Check size={18} /></> : <>Add to order <ShoppingBag size={18} /></>}
              </button>
            </div>
          </div>
        </div>

        <div className="wheel-stage">
          <div className="wheel">
            <span className="wheel-pointer" aria-hidden="true" />
            <motion.div className="wheel-ring" animate={{ rotate: -step * angle }} transition={{ type: "spring", stiffness: 55, damping: 14 }}>
              {wheelFlavours.map((f, i) => (
                <div className="wheel-slot" key={f.slug} style={{ transform: `rotate(${i * angle}deg) translateY(calc(var(--wheel-r) * -1))` }}>
                  <motion.button
                    className={i === index ? "wheel-thumb active" : "wheel-thumb"}
                    animate={{ rotate: step * angle - i * angle, scale: i === index ? 1.22 : 1 }}
                    transition={{ type: "spring", stiffness: 55, damping: 14 }}
                    onClick={() => select(i)}
                    aria-label={`Show ${f.name}`}
                    aria-pressed={i === index}
                  >
                    <img src={fl(f.slug)} alt="" />
                  </motion.button>
                </div>
              ))}
            </motion.div>
            <div className="wheel-centre">
              <AnimatePresence mode="popLayout">
                <motion.img
                  key={active.name}
                  src={fl(active.slug)}
                  alt={`${active.name} gelato`}
                  initial={{ scale: 0.2, rotate: -120, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  exit={{ scale: 0.2, rotate: 120, opacity: 0 }}
                  transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
                />
              </AnimatePresence>
            </div>
          </div>
          <div className="wheel-controls">
            <button className="icon-button" onClick={() => setStep((s) => s - 1)} aria-label="Previous flavour"><ChevronLeft /></button>
            <span>{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
            <button className="icon-button" onClick={() => setStep((s) => s + 1)} aria-label="Next flavour"><ChevronRight /></button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function Categories() {
  const cover: Record<FlavourFamily, string> = { Fruity: "raspberry-ripple", "Chocolate & Nutty": "chocolate-ferrero", "Cookies & Treats": "biscoff", "Creamy Classics": "salted-caramel" };
  const items = flavourFamilies.map((family) => [family, `${flavourList.filter((f) => f.family === family).length} flavours`, family.split(" ")[0].toLowerCase(), img(`flavours/cutout/${cover[family]}.png`)]);
  return (
    <Reveal className="section categories">
      <div className="container">
        <SectionTitle eyebrow="OUR WHOLESALE RANGE" script="Our wholesale range">
          Create a menu your customers <Stroked>will love.</Stroked>
        </SectionTitle>
        <div className="category-grid">
          {items.map(([name, count, kind, image], i) => (
            <motion.a href={`/flavours?category=${encodeURIComponent(name)}`} className={`category-card category-${kind}`} key={name} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <div className="category-product"><img src={image} alt="" loading="lazy" /></div>
              <span>{count}</span><h3>{name}</h3><ArrowRight />
            </motion.a>
          ))}
        </div>
        <div className="hero-buttons hb-range-buttons">
          <a className="button" href="/flavours">Explore our wholesale range <ArrowRight size={18} /></a>
          <a className="button button-outline" href="/quick-order">Quick Order</a>
        </div>
      </div>
    </Reveal>
  );
}

function Process() {
  const steps = [[Milk, "Fresh milk"], [Clock3, "Slow churn"], [Sparkles, "Real ingredients"], [IceCreamBowl, "Frozen fresh"]] as const;
  return (
    <Reveal className="section process">
      <div className="container">
        <SectionTitle eyebrow="FROM DAIRY TO DELIGHT">
          Made slowly. Loved <Stroked>instantly.</Stroked>
        </SectionTitle>
        <div className="timeline">
          <motion.div className="timeline-line" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
          {steps.map(([Icon, label], i) => (
            <div className="process-step" key={label}><span>0{i + 1}</span><div><Icon /></div><h3>{label}</h3></div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function OffersExperience() {
  return (
    <>
      <div className="offer-ribbon"><span>{"SPECIAL OFFER • SPECIAL OFFER • SPECIAL OFFER • ".repeat(4)}</span></div>
      <Reveal className="section offers">
        <div className="container offer-grid">
          <article className="offer-card big">
            <img className="offer-photo" src={photos.family} alt="A family sharing tubs of ice cream at home" loading="lazy" />
            <img className="bogo-badge" src={photos.bogo} alt="Buy 1 get 1 free" />
            <p>DOUBLE THE JOY</p><h2>Buy 1, get 1 on family packs.</h2><a href="#bestsellers" className="button button-cream">Grab the offer</a>
          </article>
          <article className="offer-card party">
            <img className="party-scoop" src={scoops.berry} alt="" loading="lazy" />
            <p>CELEBRATE BIG</p><h2>Party & wedding orders</h2><span>Custom carts, live counters and tubs for every kind of gathering.</span><a href="/contact" className="button button-outline">Plan your event</a>
          </article>
        </div>
      </Reveal>
      <Reveal className="section experience">
        <div className="container">
          <SectionTitle eyebrow="BEYOND THE SCOOP">
            Come for dessert. Stay for <Stroked>the feeling.</Stroked>
          </SectionTitle>
        </div>
        <ParallaxPanel side="right" src={photos.sundae} alt="Two friends sharing a big ice cream sundae" kicker="The tasting bar" title="A little adventure in every bowl." text="Sample small-batch specials, build sundae flights, and discover your next favourite flavour." />
        <ParallaxPanel side="left" src={photos.parlour} alt="Bright pastel ice cream parlour with a gelato counter" kicker="The Avellino moment" title="Your happy place, after every long day." text="Bright corners, generous sundaes and room for one more friend around the table." link="Find us" />
      </Reveal>
    </>
  );
}

function Testimonials() {
  const reviews = [
    ["“The Pistachio tastes like a summer holiday in Italy — silky, nutty and not too sweet.”", "Riya Patel", "Vesu, Surat", img("note-family.webp")],
    ["“We booked Avellino for our party. The team was warm and quick — and the Biscoff disappeared first!”", "Dhruv Shah", "Adajan, Surat", img("note-couple.webp")],
    ["“My children vote Bubblegum Blue. I quietly finish the Salted Caramel after they sleep.”", "Anjali Mehta", "Navsari", img("note-kid.webp")],
    ["“Fresh flavour, lovely service and the happiest little corner in the neighbourhood.”", "Kabir Desai", "Bardoli", img("note-friends.webp")],
  ];
  return (
    <Reveal className="section testimonials">
      <div className="container">
        <CurvedTitle script="Scoops of love" text="Loved by our regulars" />
        <Swiper modules={[Autoplay]} autoplay={{ delay: 2800 }} loop spaceBetween={22} breakpoints={{ 0: { slidesPerView: 1.08 }, 700: { slidesPerView: 2.1 }, 1050: { slidesPerView: 3 } }}>
          {reviews.map(([quote, name, area, photo], i) => (
            <SwiperSlide key={name}><article className={`review review-${i}`}><img className="review-photo" src={photo} alt={`${name} enjoying Avellino gelato`} loading="lazy" /><div className="stars">{[1,2,3,4,5].map(n => <Star key={n} size={16} fill="currentColor" />)}</div><blockquote>{quote}</blockquote><div className="reviewer"><span>{name[0]}</span><div><strong>{name}</strong><small>{area}</small></div></div></article></SwiperSlide>
          ))}
        </Swiper>
      </div>
    </Reveal>
  );
}

function Outlets() {
  const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(`${contactInfo.hqLines.join(", ")}`)}&z=15&output=embed`;
  return (
    <Reveal className="section outlets wave-top" >
      <div className="container" id="outlets">
        <SectionTitle eyebrow="FIND OUR LOCATION" script="Find our location">
          Joy is just around <Stroked>the corner.</Stroked>
        </SectionTitle>
        <div className="location-card">
          <div className="location-info">
            <div className="location-photo"><img src={photos.parlour} alt="Inside the Avellino Gelato parlour" loading="lazy" /></div>
            <div className="location-text">
              <span>Leeds</span>
              <h3>{contactInfo.hqName}</h3>
              <p className="location-address"><MapPin size={18} /> <span>{contactInfo.hqLines.join(", ")}</span></p>
              <p className="location-address"><Phone size={18} /> <a href={contactInfo.phoneHref}>{contactInfo.phone}</a></p>
              <div className="hero-buttons">
                <a className="button" href={hqMapUrl} target="_blank" rel="noreferrer">Get directions <ArrowRight size={18} /></a>
                <a className="button button-outline" href="/contact">Contact us</a>
              </div>
            </div>
          </div>
          <div className="location-map">
            <iframe title={`Map showing ${contactInfo.hqName}`} src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

const tradeBusinessTypes = ["Restaurant", "Cafe", "Hotel", "Catering Company", "Retail Store", "Distributor", "Other"];
const tradeFrequencies = ["Weekly", "Bi-weekly", "Monthly", "Seasonal", "As needed"];
const tradeVolumes = ["Small (Under £100)", "Medium (£100-£500)", "Large (£500-£1000)", "Very Large (£1000+)"];

function WholesalePage() {
  const [sent, setSent] = useState(false);
  useEffect(() => {
    document.title = "Sell Our Gelato · Trade & Wholesale · Avellino Gelato";
  }, []);
  const benefits = [
    [BadgeCheck, "Competitive wholesale pricing", "Premium gelato at trade prices that leave room for a healthy margin."],
    [CreditCard, "Flexible payment terms", "Payment options that fit the way your business runs."],
    [Headset, "Dedicated account support", "One friendly contact who knows your account and your menu."],
    [Truck, "Fast and reliable delivery", "Frozen, on time and ready to scoop for your customers."],
  ] as const;
  const partners = [
    [UtensilsCrossed, "Restaurants"], [Coffee, "Cafés"], [Hotel, "Hotels"],
    [PartyPopper, "Caterers"], [Store, "Retail stores"], [Package, "Distributors"],
  ] as const;
  const showcase = pickFlavours("strawberry", "pistachio", "bubblegum-blue", "biscoff", "chocolate-ferrero", "raspberry-ripple");
  const rise = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.6 } };

  return (
    <>
      <Header />
      <main className="inner-page trade-page">
        <section className="page-hero"><span>TRADE &amp; WHOLESALE</span><h1>Sell our gelato</h1><p>Join our wholesale programme and offer premium gelato to your customers.</p></section>

        <section className="section trade-benefits wave-top">
          <div className="container">
            <SectionTitle eyebrow="WHY PARTNER WITH US" script="Why partner with us">
              Gelato your customers <Stroked>will love.</Stroked>
            </SectionTitle>
            <div className="trade-benefit-grid">
              {benefits.map(([Icon, title, text], i) => (
                <motion.article className="trade-benefit" key={title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: i * 0.1, duration: 0.55 }}>
                  <span className="trade-icon"><Icon /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="trade-showcase">
          <div className="container trade-showcase-inner">
            <motion.div {...rise}>
              <span className="script">Ready for your menu</span>
              <h2>23 handcrafted flavours.</h2>
              <p>Made with fresh milk and double cream — from fruity favourites to rich, nutty classics.</p>
              <a className="button button-cream" href="/flavours">See all flavours <ArrowRight size={18} /></a>
            </motion.div>
            <div className="trade-scoops">
              {showcase.map((f, i) => (
                <motion.figure key={f.slug} initial={{ opacity: 0, y: 40, rotate: -10 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, type: "spring", bounce: 0.4 }}>
                  <img src={img(`flavours/cutout/${f.slug}.png`)} alt={`${f.name} gelato`} loading="lazy" />
                  <figcaption>{f.name}</figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section trade-enquiry" id="trade-form">
          <div className="container trade-grid">
            <motion.div className="trade-copy" {...rise}>
              <span className="script">Get trade pricing</span>
              <h2>Trade &amp; wholesale <Stroked>inquiry.</Stroked></h2>
              <p>Complete the form and our trade team will get back to you with pricing, delivery options and everything you need to get started.</p>
              <h3>Who we work with</h3>
              <ul className="trade-partners">
                {partners.map(([Icon, label]) => <li key={label}><Icon size={18} /> {label}</li>)}
              </ul>
              <div className="trade-contact">
                <a href={contactInfo.phoneHref}><Phone size={18} /> {contactInfo.phone}</a>
                <a href={`mailto:${contactInfo.email}`}><Mail size={18} /> {contactInfo.email}</a>
              </div>
            </motion.div>

            <form className="trade-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="done" className="success" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                    <Check />
                    <h3>Thank you — inquiry received!</h3>
                    <p>Our trade team will be in touch within one business day.</p>
                  </motion.div>
                ) : (
                  <motion.div key="form" exit={{ opacity: 0, y: -10 }}>
                    <h3 className="trade-form-title">Get trade pricing</h3>
                    <div className="field-row">
                      <label>First Name *<input required autoComplete="given-name" /></label>
                      <label>Last Name *<input required autoComplete="family-name" /></label>
                    </div>
                    <div className="field-row">
                      <label>Email Address *<input required type="email" autoComplete="email" /></label>
                      <label>Phone Number<input type="tel" autoComplete="tel" /></label>
                    </div>
                    <div className="field-row">
                      <label>Company Name *<input required autoComplete="organization" /></label>
                      <label>Business Type *
                        <select required defaultValue="">
                          <option value="" disabled>Select business type</option>
                          {tradeBusinessTypes.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </label>
                    </div>
                    <label>Business Address<input autoComplete="street-address" /></label>
                    <div className="field-row">
                      <label>Expected Order Frequency
                        <select defaultValue="">
                          <option value="" disabled>Select frequency</option>
                          {tradeFrequencies.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </label>
                      <label>Expected Order Volume
                        <select defaultValue="">
                          <option value="" disabled>Select volume</option>
                          {tradeVolumes.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </label>
                    </div>
                    <label>Additional Information<textarea rows={4} placeholder="Tell us about your business needs, specific products you're interested in, or any questions you have..." /></label>
                    <label className="trade-consent">
                      <input type="checkbox" required />
                      <span>I agree to receive trade communications and understand that my information will be used in accordance with the privacy policy. *</span>
                    </label>
                    <button className="button full" type="submit">Submit Trade Inquiry <ArrowRight size={18} /></button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ContactNewsletter() {
  const [sent, setSent] = useState(false);
  return (
    <Reveal className="section contact-section wave-top">
      <div className="container scream-title">
        <span className="script">We hear you scream</span>
        <h2><Stroked>for ice-cream!</Stroked></h2>
      </div>
      <div className="container contact-grid">
        <div className="contact-copy"><span>Let's talk sweet</span><h2>Have a party in mind?</h2><p>Tell us what you're dreaming up. Our celebration team will get back to you within one business day.</p><a href={contactInfo.phoneHref}><Phone /> {contactInfo.phone}</a><a href={`mailto:${contactInfo.email}`}><Mail /> {contactInfo.email}</a>
          <address className="hq-card">
            <span className="hq-pin"><MapPin /></span>
            <div>
              <strong>{contactInfo.hqName}</strong>
              {contactInfo.hqLines.map((line) => <span key={line}>{line}</span>)}
              <a href={hqMapUrl} target="_blank" rel="noreferrer">Get directions <ArrowRight size={15} /></a>
            </div>
          </address>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="contact-form">
          {sent ? <motion.div className="success" initial={{ scale: 0 }} animate={{ scale: 1 }}><Check /><h3>Sweet! Message received.</h3><p>We'll be in touch very soon.</p></motion.div> : <>
            <div className="field-row"><label>Name<input required placeholder="Your name" /></label><label>Phone<input required pattern="[0-9 +]{8,}" placeholder="+44" /></label></div>
            <label>Email<input required type="email" placeholder="you@example.com" /></label>
            <label>Message<textarea required rows={4} placeholder="Tell us about your celebration..." /></label>
            <button className="button" type="submit">Send enquiry <ArrowRight size={18} /></button>
          </>}
        </form>
      </div>
      <div className="container newsletter"><div><span>Fresh from the churn</span><h3>Get new flavours first.</h3></div><form><input type="email" required placeholder="Your email address" /><button className="button" aria-label="Subscribe"><ArrowRight /></button></form></div>
    </Reveal>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-wave" />
      <div className="container footer-grid">
        <div><Logo full /><p>Small-batch gelato, lovingly churned with fresh milk and double cream.</p><div className="socials"><a href={contactInfo.instagram} target="_blank" rel="noreferrer" aria-label="Avellino Gelato on Instagram">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
          </a><a href={contactInfo.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Avellino Gelato on WhatsApp">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
          </a></div></div>
        <div><h4>Shop</h4><a href="/flavours">All gelato</a><a href="/flavours?category=Fruity">Fruity</a><a href="/flavours?category=Chocolate%20%26%20Nutty">Chocolate &amp; nutty</a><a href="/flavours?category=Cookies%20%26%20Treats">Cookies &amp; treats</a><a href="/flavours?category=Creamy%20Classics">Creamy classics</a></div>
        <div><h4>Company</h4><a href="/about">Our story</a><a href="/sell-our-gelato">Sell our gelato</a><a href="/#outlets">Find us</a><a href="/contact">Contact</a><a href="/contact">Party orders</a></div>
        <div><h4>Help</h4><a href="/track">Track my order</a><a href="/account">My account</a><a href="/wishlist">Wishlist</a><a href="/cart">Basket</a></div>
        <div><h4>Visit us</h4><p><strong>{contactInfo.hqName}</strong><br />{contactInfo.hqLines.map((line, i) => <span key={line}>{line}{i < contactInfo.hqLines.length - 1 && <br />}</span>)}</p><p><a href={contactInfo.phoneHref}>{contactInfo.phone}</a></p></div>
      </div>
      <div className="container copyright"><span>© 2025 Avellino Gelato</span><span>Powered by <a className="credit-link" href="https://www.noortechnolab.online/" target="_blank" rel="noreferrer">Noor Technolab</a></span></div>
    </footer>
  );
}

function OurStory() {
  const pillars = [
    [Milk, "Fresh milk & double cream", "Every batch starts with fresh milk and rich double cream — the base of our silky-smooth texture."],
    [Sparkles, "Carefully selected ingredients", "We choose each nut, fruit and cocoa for flavour first, so every scoop tastes exactly as it should."],
    [Clock3, "Precision & patience", "Slowly churned and beautifully balanced — we never rush a batch on its way to your cone."],
  ] as const;
  const promises = ["Exceptional texture", "Authentic flavour", "A truly memorable dessert experience"];
  const rise = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.6 } };
  return (
    <>
      <section className="section our-story wave-top">
        <div className="container our-story-grid">
          <motion.div className="story-collage" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }}>
            <img className="collage-main" src={photos.parlour} alt="Inside an Avellino Gelato parlour, with the gelato counter" />
            <img className="collage-side" src={img("product-sundae.webp")} alt="A gelato sundae with cherries and whipped cream" loading="lazy" />
            <img className="collage-scoop" src={scoops.pista} alt="" loading="lazy" />
            <span className="collage-badge"><strong>100%</strong> fresh milk &amp;<br />double cream</span>
          </motion.div>
          <div className="our-story-copy">
            <motion.span className="script" {...rise}>Our story</motion.span>
            <motion.h2 {...rise}>Pure. Delicious. <Stroked>Memorable.</Stroked></motion.h2>
            <motion.p className="story-lead" {...rise}>
              At Avellino Gelato we believe gelato should be as pure and delicious as it is memorable. That's why every batch is made with fresh milk and double cream, combined with carefully selected ingredients.
            </motion.p>
            <motion.p {...rise}>
              Silky-smooth and beautifully balanced, our gelato is crafted with precision, patience, and the finest ingredients. Every batch is made to deliver exceptional texture, authentic flavour, and a truly memorable dessert experience.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="section story-pillars wave-top">
        <div className="container">
          <SectionTitle eyebrow="IN EVERY BATCH" script="In every batch">
            What makes it <Stroked>Avellino.</Stroked>
          </SectionTitle>
          <div className="pillar-grid">
            {pillars.map(([Icon, title, text], i) => (
              <motion.article className="pillar-card" key={title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: i * 0.12, duration: 0.6 }}>
                <span className="pillar-num">0{i + 1}</span>
                <div className="pillar-icon"><Icon /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="story-promise">
        <div className="container">
          <motion.p className="promise-quote" {...rise}>“Silky-smooth and beautifully balanced.”</motion.p>
          <ul>
            {promises.map((item, i) => (
              <motion.li key={item} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.12, type: "spring", bounce: 0.4 }}>
                <Check size={18} /> {item}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section story-cta">
        <motion.div className="container story-cta-inner" {...rise}>
          <span className="script">Come and see for yourself</span>
          <h2>Taste the <Stroked>difference.</Stroked></h2>
          <div className="hero-buttons">
            <a className="button" href="/flavours">Explore flavours <ArrowRight size={18} /></a>
            <a className="button button-outline" href="/#outlets">Find us</a>
          </div>
        </motion.div>
      </section>
    </>
  );
}

function FlavourDetailPage({ slug }: { slug: string }) {
  const flavour = flavourList.find((f) => f.slug === slug);
  useEffect(() => {
    document.title = flavour ? `${flavour.name} · Avellino Gelato` : "Flavour not found · Avellino Gelato";
    window.scrollTo(0, 0);
    if (flavour) actions.viewProduct(flavour.slug);
  }, [flavour]);

  if (!flavour) {
    return (
      <>
        <Header />
        <main className="inner-page flavour-missing">
          <h1>We couldn't find that flavour.</h1>
          <a className="button" href="/flavours">See all flavours <ArrowRight size={18} /></a>
        </main>
        <Footer />
      </>
    );
  }

  const index = flavourList.indexOf(flavour);
  const prev = flavourList[(index - 1 + flavourList.length) % flavourList.length];
  const next = flavourList[(index + 1) % flavourList.length];
  const related = flavourList.filter((f) => f.family === flavour.family && f.slug !== flavour.slug).slice(0, 3);
  const info = flavourDetails[flavour.slug];

  return (
    <>
      <Header />
      <main className="inner-page flavour-page">
        <section className="flavour-hero" style={{ background: flavour.colour, color: flavour.ink }}>
          <div className="container">
            <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Shop", href: "/flavours" }, { label: flavour.family, href: `/flavours?category=${encodeURIComponent(flavour.family)}` }, { label: flavour.name }]} />
            <div className="flavour-hero-grid">
              <motion.div className="flavour-photo" initial={{ scale: 0.6, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: "spring", bounce: 0.4, duration: 0.9 }}>
                <img src={fl(flavour.slug)} alt={`${flavour.name} gelato`} />
              </motion.div>
              <motion.div className="flavour-info" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }}>
                <div className="flavour-tags">
                  <a href={`/flavours?category=${encodeURIComponent(flavour.family)}`}>{flavour.family}</a>
                  {flavour.badge && <span>{flavour.badge}</span>}
                </div>
                <h1>{flavour.name}</h1>
                <a href="#reviews"><Rating slug={flavour.slug} /></a>
                <p className="flavour-note">{info?.description ?? flavour.note}</p>
                <div className="taste-meters">
                  {["Creaminess", "Sweetness", "Crunch"].map((label, i) => (
                    <div className="meter" key={label}>
                      <span>{label}</span>
                      <div className="meter-track"><motion.i initial={{ width: 0 }} animate={{ width: `${flavour.meters[i]}%` }} transition={{ delay: 0.4 + i * 0.1, duration: 0.9, ease: "easeOut" }} /></div>
                    </div>
                  ))}
                </div>
                <BuyBox flavour={flavour} />
              </motion.div>
            </div>
          </div>
        </section>

        {info && (
          <section className="section flavour-facts">
            <div className="container facts-grid">
              <motion.article className="fact-card ingredients" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}>
                <div className="fact-head"><span><ListChecks /></span><h2>Ingredients</h2></div>
                <p><IngredientText text={info.ingredients} /></p>
                <small className="fact-hint">Allergens are shown in <strong>bold</strong>.</small>
              </motion.article>
              <div className="fact-stack">
                <motion.article className="fact-card warning" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.1 }}>
                  <div className="fact-head"><span><TriangleAlert /></span><h2>May contain</h2></div>
                  <p><IngredientText text={flavourMayContain} /></p>
                </motion.article>
                <motion.article className="fact-card advice" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.2 }}>
                  <div className="fact-head"><span><Info /></span><h2>Allergen advice</h2></div>
                  <p>{flavourAllergenAdvice}</p>
                </motion.article>
              </div>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="section flavour-related">
            <div className="container">
              <SectionTitle eyebrow="YOU MIGHT ALSO LOVE" script="You might also love">
                More <Stroked>{flavour.family.toLowerCase()}.</Stroked>
              </SectionTitle>
              <div className="related-grid">
                {related.map((f) => (
                  <a className="related-card" key={f.slug} href={`/flavours/${f.slug}`}>
                    <img src={fl(f.slug)} alt="" loading="lazy" />
                    <div><h3>{f.name}</h3><p>{f.note}</p><span>Details <ArrowRight size={15} /></span></div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="container product-extras">
          <Reviews slug={flavour.slug} name={flavour.name} />
          <RecentlyViewed except={flavour.slug} />
        </div>

        <nav className="container flavour-pager" aria-label="Other flavours">
          <a href={`/flavours/${prev.slug}`}><ChevronLeft /> <span><small>Previous</small>{prev.name}</span></a>
          <a href="/flavours" className="pager-all">All flavours</a>
          <a href={`/flavours/${next.slug}`}><span><small>Next</small>{next.name}</span> <ChevronRight /></a>
        </nav>
      </main>
      <Footer />
    </>
  );
}

/* ───────── Scan an empty tub ─────────
   Every flavour has its own QR code. It is printed on the tub label; scanning it
   (or clicking it on the site) opens /tub/<flavour>: an order pre-filled with one
   tub of that flavour, with a button underneath to add more items. */

const tubOrderUrl = (slug: string) => `${window.location.origin}/tub/${slug}`;

function useQrCode(text: string) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    let live = true;
    QRCode.toDataURL(text, { margin: 1, width: 280, color: { dark: "#3b1f14", light: "#ffffff" } }).then((url) => live && setSrc(url));
    return () => {
      live = false;
    };
  }, [text]);
  return src;
}

function QrImage({ slug, name }: { slug: string; name: string }) {
  const src = useQrCode(tubOrderUrl(slug));
  return src ? <img src={src} alt={`QR code to reorder ${name}`} /> : <span className="qr-placeholder" />;
}

/** All flavour QR codes on one printable page, for the owner to print as tub stickers.
    Not linked from the public site: open /tub-labels directly (bookmark it). */
function TubLabelsPage() {
  useEffect(() => {
    document.title = "Tub QR codes · Avellino Gelato";
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Header />
      <main className="inner-page tub-labels-page">
        <section className="container tub-labels-wrap">
          <div className="tub-labels-head">
            <div>
              <span className="script">Scan an empty tub</span>
              <h1>Flavour <Stroked>QR codes.</Stroked></h1>
              <p>Each flavour has its own code for the {TUB.litres}L tub label. Scan one with a phone camera, or click it, to open a pre-filled order for that flavour.</p>
            </div>
            <button className="button" onClick={() => window.print()}><Printer size={18} /> Print labels</button>
          </div>
          <div className="tub-labels-grid">
            {flavourList.map((f) => (
              <a className="tub-label" key={f.slug} href={`/tub/${f.slug}`} style={{ borderColor: f.colour }}>
                <span className="tub-label-top" style={{ background: f.colour, color: f.ink }}><strong>{f.name}</strong><small>{TUB.litres}L</small></span>
                <QrImage slug={f.slug} name={f.name} />
                <small>Empty? Scan to reorder</small>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

/** The page a tub's QR code opens: a pre-filled order, with "Add more items" underneath. */
function TubOrderPage({ slug }: { slug: string }) {
  const scanned = flavourList.find((f) => f.slug === slug);
  const [lines, setLines] = useState<{ slug: string; qty: number }[]>(scanned ? [{ slug: scanned.slug, qty: 1 }] : []);
  useEffect(() => {
    document.title = scanned ? `Reorder ${scanned.name} · Avellino Gelato` : "Tub not found · Avellino Gelato";
    window.scrollTo(0, 0);
  }, [scanned]);

  if (!scanned) {
    return (
      <>
        <Header />
        <main className="inner-page flavour-missing">
          <h1>We couldn't recognise that tub.</h1>
          <a className="button" href="/flavours">See all flavours <ArrowRight size={18} /></a>
        </main>
        <Footer />
      </>
    );
  }

  const tubs = lines.reduce((sum, l) => sum + l.qty, 0);
  const checkout = () => {
    lines.forEach((l) => actions.addTub(l.slug, l.qty));
    actions.openCart(false);
    window.location.href = "/checkout";
  };

  return (
    <>
      <Header />
      <main className="inner-page tub-order-page">
        <section className="container tub-order-wrap">
          <motion.div className="tub-order-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tub-order-badge"><ScanLine size={16} /> Scanned from an empty {scanned.name} tub</span>
            <h1>Your order is <Stroked>ready.</Stroked></h1>
            <p className="tub-order-lead">We've filled in your order. Change the quantity, add more items, then go to checkout.</p>

            <OrderItemsEditor lines={lines} setLines={setLines} />

            <div className="summary-row total"><span>Total · {tubs} {tubs === 1 ? "tub" : "tubs"}</span><strong>{gbp(tubs * TUB.price)}</strong></div>
            <button className="button full" onClick={checkout} disabled={tubs === 0}>Continue to checkout <ArrowRight size={18} /></button>
            <small className="tub-order-note">Collection from Leeds HQ has no minimum. Local delivery needs at least {DELIVERY.minTubs} tubs.</small>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}

type Line = { slug: string; qty: number };

/** Editable list of tubs with an "Add more items" flavour picker underneath (used by pre-filled orders). */
function OrderItemsEditor({ lines, setLines }: { lines: Line[]; setLines: React.Dispatch<React.SetStateAction<Line[]>> }) {
  const [picking, setPicking] = useState(false);
  const setQty = (s: string, qty: number) =>
    setLines((ls) => (qty <= 0 ? ls.filter((l) => l.slug !== s) : ls.map((l) => (l.slug === s ? { ...l, qty: Math.min(99, qty) } : l))));
  const addItem = (s: string) =>
    setLines((ls) => (ls.some((l) => l.slug === s) ? ls.map((l) => (l.slug === s ? { ...l, qty: Math.min(99, l.qty + 1) } : l)) : [...ls, { slug: s, qty: 1 }]));
  return (
    <>
            <ul className="tub-order-lines">
              <AnimatePresence initial={false}>
                {lines.map((line) => {
                  const f = flavourList.find((x) => x.slug === line.slug);
                  if (!f) return null;
                  return (
                    <motion.li key={line.slug} layout initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 30 }}>
                      <img src={fl(f.slug)} alt="" />
                      <span className="tub-order-name"><strong>{f.name}</strong><small>{TUB.litres}L tub · {gbp(TUB.price)} each</small></span>
                      <div className="qty-stepper small">
                        <button onClick={() => setQty(line.slug, line.qty - 1)} aria-label={`One fewer ${f.name} tub`}><Minus size={14} /></button>
                        <span>{line.qty}</span>
                        <button onClick={() => setQty(line.slug, line.qty + 1)} aria-label={`One more ${f.name} tub`}><Plus size={14} /></button>
                      </div>
                      <b>{gbp(line.qty * TUB.price)}</b>
                      <button className="line-remove" onClick={() => setQty(line.slug, 0)} aria-label={`Remove ${f.name}`}><Trash2 size={16} /></button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
            {lines.length === 0 && <p className="tub-order-empty">Your order is empty — add an item below.</p>}

            <button className={picking ? "tub-order-add open" : "tub-order-add"} onClick={() => setPicking((p) => !p)} aria-expanded={picking}>
              {picking ? <X size={18} /> : <Plus size={18} />} {picking ? "Close" : "Add more items"}
            </button>
            <AnimatePresence>
              {picking && (
                <motion.div className="tub-order-picker" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                  <div className="tub-order-picker-grid">
                    {flavourList.map((f) => {
                      const inOrder = lines.find((l) => l.slug === f.slug);
                      return (
                        <button key={f.slug} className={inOrder ? "picker-item in" : "picker-item"} onClick={() => addItem(f.slug)}>
                          <img src={fl(f.slug)} alt="" />
                          <span>{f.name}</span>
                          <i>{inOrder ? inOrder.qty : <Plus size={14} />}</i>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
    </>
  );
}

/* ───────── Avellino Assistant: chat ordering (website + WhatsApp) ─────────
   One "brain" answers on the website chat and in the WhatsApp chat (simulated in this demo).
   A logged-in customer can order right inside the chat:
     • "same as last week"           → last order, ready to place
     • "what should I order next week?" → the suggested order (stock-aware)
     • "6 pistachio and 4 biscoff"   → a new order
     • "I have 3 pistachio left"     → updates their stock, then re-suggests
     • "skip / pause / resume my weekly order", "add 2 lemon to my weekly order"
     • "where's my order?", allergens ("does biscoff contain nuts?"), delivery ("do you deliver to LS6?")
   Orders are placed with one tap using the customer's saved one-tap checkout details
   (or the details from their last order). On the live Shopify site the same logic would run
   in our app's backend, with an AI model (e.g. Claude) understanding free-typed messages. */

type ChatChannel = "assistant" | "whatsapp";
type ChatAction = { label: string; kind: "place" | "link" | "basket"; href?: string; lines?: CartLine[]; note?: string };
type ChatMessage = { id: string; from: "me" | "bot"; text: string; actions?: ChatAction[]; done?: boolean; time: string };
type BotOut = { text: string; actions?: ChatAction[] };

const chatKey = (channel: ChatChannel, email?: string) => `avellino-demo-chat:${channel}:${email ?? "guest"}`;
const loadChat = (channel: ChatChannel, email?: string): ChatMessage[] => {
  try {
    return JSON.parse(sessionStorage.getItem(chatKey(channel, email)) ?? "[]");
  } catch {
    return [];
  }
};
const chatTime = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const msgId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
const flavourName = (slug: string) => flavourList.find((f) => f.slug === slug)?.name ?? slug;
const linesText = (lines: CartLine[]) => lines.map((l) => `• ${l.qty} × ${flavourName(l.slug)}`).join("\n");
const tubsIn = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);

/* ── understanding flavours and quantities in a message ── */

const numberWords: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, a: 1, an: 1 };
const extraAliases: Record<string, string[]> = {
  "alphonso-mango": ["mango", "alphonso"],
  "cherry-amarena": ["cherry", "amarena"],
  "raspberry-ripple": ["raspberry"],
  "wild-berry": ["wildberry", "berry"],
  "chocolate-ferrero": ["ferrero"],
  "hazelnut-white-bueno": ["bueno", "hazelnut"],
  "mint-chocolate-chip": ["mint choc chip", "mint chocolate", "mint"],
  "coconut-raffaello": ["raffaello", "coconut"],
  "brownie-fudge": ["brownie", "fudge"],
  "cookie-and-cream": ["cookies and cream", "cookies & cream", "cookie & cream", "cookies", "cookie"],
  "bubblegum-blue": ["bubblegum", "bubble gum"],
  "luxury-vanilla": ["vanilla"],
  "coffee-latte": ["coffee", "latte"],
  "salted-caramel": ["caramel"],
};
/** Every way of naming a flavour, longest first so "chocolate ferrero" wins over "chocolate". */
const flavourAliases = flavourList
  .flatMap((f) => [f.name.toLowerCase(), f.slug.replace(/-/g, " "), ...(extraAliases[f.slug] ?? [])].map((alias) => ({ slug: f.slug, alias })))
  .sort((a, b) => b.alias.length - a.alias.length);

/** Find flavours in a message, with the quantity written next to each ("3 pistachio", "pistachio x3"). */
function findFlavours(message: string): { slug: string; qty: number | null }[] {
  let text = ` ${message.toLowerCase().replace(/[^a-z0-9&×\s]/g, " ")} `;
  text = text.replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|an?)\b(?=\s+(?:tubs?\s+(?:of\s+)?)?[a-z])/g, (w) => String(numberWords[w]));
  // 1. find each flavour mention (longest names first, so "chocolate" isn't matched again inside "chocolate ferrero")
  const hits: { slug: string; start: number; end: number }[] = [];
  for (const { slug, alias } of flavourAliases) {
    const re = new RegExp(`(^|\\s)${alias.replace(/[&]/g, "\\&")}s?(?=\\s)`, "g");
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      const start = m.index + m[1].length;
      const end = start + m[0].length - m[1].length;
      hits.push({ slug, start, end });
      text = text.slice(0, start) + "#".repeat(end - start) + text.slice(end);
      re.lastIndex = end;
    }
  }
  hits.sort((a, b) => a.start - b.start);
  // 2. the number just before ("6 pistachio") or just after ("pistachio x6") each mention, without crossing another flavour
  const nums = hits.map((h, i) => {
    const before = /(\d+)\s*(?:x|×)?\s*(?:tubs?\s*)?(?:of\s*)?$/.exec(text.slice(i ? hits[i - 1].end : 0, h.start));
    const after = /^\s*(?:x|×|:)?\s*(\d+)/.exec(text.slice(h.end, i + 1 < hits.length ? hits[i + 1].start : undefined));
    return { before: before ? Number(before[1]) : null, after: after ? Number(after[1]) : null };
  });
  // 3. use whichever style the customer wrote in ("6 pistachio, 4 biscoff" vs "pistachio 6, biscoff 4")
  const numbersAfter = nums.filter((n) => n.after !== null).length > nums.filter((n) => n.before !== null).length;
  const found: { slug: string; qty: number | null }[] = [];
  hits.forEach((h, i) => {
    const qty = numbersAfter ? nums[i].after ?? nums[i].before : nums[i].before ?? nums[i].after;
    if (!found.some((f) => f.slug === h.slug)) found.push({ slug: h.slug, qty: qty === null ? null : Math.min(99, qty) });
  });
  return found;
}

/**
 * Allergens for a flavour. Reads the ingredients, name and description, because some supplied ingredient
 * lists are cut short or don't capitalise every allergen (e.g. Biscoff's list omits its wheat biscuit).
 */
function allergensOf(slug: string) {
  const words = `${flavourDetails[slug]?.ingredients} ${flavourDetails[slug]?.description} ${flavourName(slug)}`.toLowerCase();
  const names: [RegExp, string][] = [
    [/milk|cream/, "Milk"], [/\bsoy/, "Soya"], [/wheat|gluten|biscuit|biscoff|cookie|brownie/, "Wheat (gluten)"], [/\beggs?\b/, "Egg"],
    [/hazelnut|ferrero/, "Hazelnuts"], [/pistachio/, "Pistachio nuts"], [/almond/, "Almonds"], [/walnut/, "Walnuts"],
  ];
  return names.filter(([re]) => re.test(words)).map(([, name]) => name);
}

/* ── the customer's one-tap details (profile defaults, or their last order) ── */

/** A saved payment method as it is recorded on an order (without its id / expiry / card holder). */
const asPayment = ({ method, label, detail, status }: SavedPayment): Payment => ({ method, label, detail, status });

/**
 * One-tap checkout details from the customer's profile: their default address and payment method,
 * and whether they usually collect or have it delivered.
 */
function oneTapFor(email?: string) {
  const { user, saved } = getState();
  if (!user || !email) return null;
  const { address, payment } = defaultsFor(email);
  if (!payment) return null;
  const prefs = saved[email];
  const method: FulfilmentMethod = prefs?.method === "collection" || !address ? "collection" : "delivery";
  const slots = method === "collection" ? collectionSlots : deliverySlots;
  const slot = prefs && prefs.method === method && slots.includes(prefs.slot) ? prefs.slot : slots[0];
  return {
    method,
    slot,
    address: method === "delivery" && address ? { line1: address.line1, line2: address.line2, city: address.city, postcode: address.postcode } : undefined,
    payment: asPayment(payment),
    contact: { name: user.name, email: user.email, phone: user.phone, company: user.company },
  };
}

function orderDetailsFor(email: string) {
  const fromProfile = oneTapFor(email);
  if (fromProfile) return fromProfile;
  const last = getState().orders.filter((o) => o.email === email).sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
  return last ? { method: last.method, slot: last.slot, address: last.address, payment: last.payment, contact: last.contact } : null;
}

/** An order ready to place in the chat: summary + "Place order" + "Review & edit". */
function proposeOrder(title: string, lines: CartLine[], note: string, reviewHref?: string): BotOut {
  const { user } = getState();
  if (!user) return loginReply();
  const details = orderDetailsFor(user.email);
  const tubs = tubsIn(lines);
  const review: ChatAction = reviewHref ? { label: "Review & edit", kind: "link", href: reviewHref } : { label: "Review at checkout", kind: "basket", lines };
  if (!details) {
    return { text: `${title}\n${linesText(lines)}\n\n${tubs} ${tubs === 1 ? "tub" : "tubs"} · ${gbp(tubs * TUB.price)}\n\nThis is your first order, so please finish it at checkout once — after that you can order right here in one tap.`, actions: [{ label: "Go to checkout", kind: "basket", lines }] };
  }
  const total = orderTotals(lines, details.method).total;
  const when = `${prettyDate(isoDate(1))}, ${details.slot}`;
  const where = details.method === "collection" ? `Collection from ${contactInfo.hqName}` : `Delivery to ${details.address?.line1}, ${details.address?.postcode}`;
  const pay = `${details.payment?.label ?? "Card"}${details.payment?.detail ? ` ${details.payment.detail}` : ""}`;
  const summary = `${title}\n${linesText(lines)}\n\n${tubs} ${tubs === 1 ? "tub" : "tubs"} · ${gbp(total)}\n📍 ${where}\n🗓 ${when}\n💳 ${pay}`;
  if (details.method === "delivery" && tubs < DELIVERY.minTubs) {
    return { text: `${summary}\n\n⚠️ Delivery needs at least ${DELIVERY.minTubs} tubs — add ${DELIVERY.minTubs - tubs} more, or switch to collection at checkout.`, actions: [review] };
  }
  return { text: `${summary}\n\nShall I place it?`, actions: [{ label: `Place order · ${gbp(total)}`, kind: "place", lines, note }, review] };
}

const loginReply = (): BotOut => ({
  text: "To order or check your account in the chat, please log in first — then I'll recognise you.",
  actions: [{ label: "Log in", kind: "link", href: `/login?next=${encodeURIComponent(window.location.pathname)}` }],
});

const helpText = (first?: string) =>
  `${first ? `Hi ${first}! ` : "Hi! "}👋 I'm the Avellino Assistant. You can order right here:\n` +
  `• "same as last week"\n• "what should I order next week?"\n• "6 pistachio and 4 biscoff"\n• "I have 3 pistachio left"\n` +
  `• "skip my weekly order" or "add 2 lemon to my weekly order"\n• "where's my order?"\n• allergens and delivery questions`;

/** The assistant's reply to one message. May update the customer's stock or weekly order. */
function assistantReply(message: string): BotOut {
  const { user, orders, stock, standing } = getState();
  const t = message.toLowerCase();
  const found = findFlavours(message);
  const withQty = found.filter((f): f is { slug: string; qty: number } => f.qty !== null && f.qty > 0);

  // allergens (no login needed)
  if (/allerg|\bnuts?\b|contain|ingredient|gluten|wheat|dairy|\bmilk\b|vegan|\bsoy|\begg/.test(t)) {
    if (found.length === 0) return { text: `All our gelato is made with milk, and it's made in a kitchen that handles nuts, so it isn't suitable for anyone with a nut allergy.\n\nAsk me about a flavour, e.g. "does biscoff contain nuts?"`, actions: [{ label: "See all flavours", kind: "link", href: "/flavours" }] };
    const f = found[0];
    const list = allergensOf(f.slug);
    return {
      text: `${flavourName(f.slug)} contains: ${list.join(", ") || "see ingredients"}.\nMay contain: soya, milk, egg, almonds, hazelnuts, walnuts and pistachio nuts.\n\n⚠️ Not suitable for anyone with a nut allergy, because of how it's made. Always check the tub label or ask our team before ordering for any allergy.`,
      actions: [{ label: `${flavourName(f.slug)} ingredients`, kind: "link", href: `/flavours/${f.slug}` }],
    };
  }

  // delivery & collection (no login needed)
  if (/deliver|delivery|postcode|minimum|collect|collection|opening|address|where are you/.test(t) && !/my order|order status/.test(t)) {
    const postcode = /\b([a-z]{1,2}\d{1,2}[a-z]?)\b/.exec(t)?.[1]?.toUpperCase();
    const area = postcode ? (postcode.startsWith("LS") ? `✅ Yes, we deliver to ${postcode}.\n\n` : `Sorry, we only deliver to Leeds (LS) postcodes at the moment — ${postcode} is outside our area, but you're welcome to collect.\n\n`) : "";
    return { text: `${area}🚚 Delivery: Leeds (LS) postcodes, minimum ${DELIVERY.minTubs} tubs, free, from the next day.\n📍 Collection: ${contactInfo.hqName}, ${contactInfo.hqLines.join(", ")} — no minimum, ready 2 hours after ordering.` };
  }

  if (/^(hi|hello|hey|help|menu|start|hiya|good (morning|afternoon|evening))\b/.test(t.trim())) return { text: helpText(user?.name.split(" ")[0]) };
  if (!user) return loginReply();

  const mine = orders.filter((o) => o.email === user.email).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const last = mine[0];
  const myStock = stock[user.email] ?? {};

  // stock update: "I have 3 pistachio and 2 biscoff left"
  if (/\b(have|got|left|in stock|remaining|still)\b/.test(t) && withQty.length && !/weekly|order/.test(t)) {
    withQty.forEach((f) => actions.setStock(f.slug, f.qty));
    const thanks = `Thanks — I've updated your stock: ${withQty.map((f) => `${f.qty} ${flavourName(f.slug)}`).join(", ")}.`;
    const s = suggestOrder(mine, { ...myStock, ...Object.fromEntries(withQty.map((f) => [f.slug, f.qty])) });
    const pick = s.lines.filter((l) => l.suggested > 0).map((l) => ({ slug: l.slug, qty: l.suggested }));
    if (!s.ordersUsed) return { text: `${thanks}\nOnce you've placed a few orders I'll use it to suggest your weekly order.` };
    if (!pick.length) return { text: `${thanks}\nWith that stock you don't need anything next week. 🎉` };
    const out = proposeOrder(`${thanks}\n\nHere's my updated suggestion for next week:`, pick, "Suggested order (chat)", "/suggested-order");
    return out;
  }

  // weekly standing order
  if (/weekly|standing|every week|\bskip|\bpause|\bresume|unpause|restart/.test(t)) {
    const s = standing.find((x) => x.email === user.email);
    if (!s) return { text: "You don't have a weekly order yet. You can start one from your account, or tick \"Repeat this order every week\" at checkout.", actions: [{ label: "Set up a weekly order", kind: "link", href: "/account" }] };
    const locked = s.active && !s.skipNext && editDeadline(s.nextDate).getTime() <= Date.now();
    const deadline = editDeadline(s.nextDate).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
    if (/(don'?t|do not|un)\s*skip|cancel (the )?skip/.test(t)) {
      actions.updateStanding(s.id, { skipNext: false });
      return { text: `Done — your weekly order for ${prettyDate(s.nextDate)} is back on.` };
    }
    if (/\bskip/.test(t)) {
      if (!s.active) return { text: "Your weekly order is paused, so there's nothing to skip. Say \"resume my weekly order\" to restart it." };
      actions.updateStanding(s.id, { skipNext: true });
      return { text: `Done — I've skipped ${prettyDate(s.nextDate)}. Your next weekly order is ${prettyDate(addDays(s.nextDate, 7))}.` };
    }
    if (/\bpause|\bstop/.test(t)) {
      actions.updateStanding(s.id, { active: false });
      return { text: "Your weekly order is paused. Say \"resume my weekly order\" whenever you want it back." };
    }
    if (/\bresume|unpause|restart/.test(t)) {
      actions.updateStanding(s.id, { active: true });
      return { text: `Your weekly order is back on — next one ${prettyDate(s.nextDate)}.` };
    }
    if (found.length && /\b(add|remove|change|set|make|more|less|fewer)\b/.test(t)) {
      if (locked) return { text: `Changes for ${prettyDate(s.nextDate)} closed at ${deadline}. You can change the following week's order after this one goes out.` };
      let lines = s.lines.map((l) => ({ ...l }));
      for (const f of found) {
        const current = lines.find((l) => l.slug === f.slug);
        if (/\bremove\b/.test(t)) lines = lines.filter((l) => l.slug !== f.slug);
        else if (/\badd|more\b/.test(t)) {
          const qty = f.qty ?? 1;
          if (current) current.qty = Math.min(99, current.qty + qty);
          else lines.push({ slug: f.slug, qty });
        } else if (f.qty !== null) {
          if (current) current.qty = f.qty;
          else lines.push({ slug: f.slug, qty: f.qty });
        }
      }
      actions.updateStanding(s.id, { lines });
      const kept = lines.filter((l) => l.qty > 0);
      return { text: `Updated your weekly order for ${prettyDate(s.nextDate)}:\n${linesText(kept)}\n\n${tubsIn(kept)} tubs · ${gbp(orderTotals(kept, s.details.method).total)}` };
    }
    const state = !s.active ? "paused" : s.skipNext ? `skipping ${prettyDate(s.nextDate)}` : `next one ${prettyDate(s.nextDate)}`;
    return {
      text: `Your weekly order (every ${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][s.weekday]}, ${state}):\n${linesText(s.lines)}\n\n${tubsIn(s.lines)} tubs · ${gbp(orderTotals(s.lines, s.details.method).total)}${s.active && !s.skipNext ? `\nChange it before ${deadline}.` : ""}\n\nYou can say "skip", "pause", "resume" or "add 2 lemon to my weekly order".`,
      actions: [{ label: "Manage weekly order", kind: "link", href: "/account" }],
    };
  }

  // same as last week
  if (/\bsame\b|again|repeat|\busual\b|last (week|time|order)|reorder/.test(t)) {
    if (!last) return { text: "You haven't ordered with us yet, so there's nothing to repeat. Tell me what you'd like, e.g. \"6 pistachio and 4 biscoff\".", actions: [{ label: "Browse flavours", kind: "link", href: "/flavours" }] };
    return proposeOrder(`Here's your last order (${last.id}) again:`, last.lines, "Reordered via chat", `/reorder/${last.id}`);
  }

  // next week's suggestion
  if (/suggest|predict|recommend|next week|what should|what do i need|how much should/.test(t)) {
    const s = suggestOrder(mine, myStock);
    const pick = s.lines.filter((l) => l.suggested > 0).map((l) => ({ slug: l.slug, qty: l.suggested }));
    if (!s.ordersUsed) return { text: "Once you've placed a few orders I'll suggest your weekly order. Tell me what you'd like for now, e.g. \"6 pistachio and 4 biscoff\"." };
    if (!pick.length) return { text: "With the stock you told me you have, you don't need anything next week. 🎉" };
    const stockNote = Object.keys(myStock).length ? "" : "\n(Tell me what you have left, e.g. \"I have 3 pistachio left\", for a better suggestion.)";
    return proposeOrder(`My suggestion for the week of ${prettyDate(s.weekOf)} (${seasonText(s.season).toLowerCase()}):${stockNote}`, pick, "Suggested order (chat)", "/suggested-order");
  }

  // order status
  if (/status|where|track|arriv|when will/.test(t)) {
    if (!last) return { text: "I can't find any orders on your account yet." };
    return { text: `Order ${last.id}: ${last.status}.\n${last.method === "collection" ? "Collection" : "Delivery"} ${prettyDate(last.date)}, ${last.slot}.`, actions: [{ label: "View my orders", kind: "link", href: "/account" }] };
  }

  // a new order: "6 pistachio and 4 biscoff", "I'd like 2 tubs of lemon"
  if (withQty.length) return proposeOrder("Here's your order:", withQty.map((f) => ({ slug: f.slug, qty: f.qty })), "Ordered via chat");
  if (found.length && /\b(order|want|like|buy|get|need|add|send)\b/.test(t)) {
    return proposeOrder("Here's your order (1 tub each — tell me a number to change it):", found.map((f) => ({ slug: f.slug, qty: 1 })), "Ordered via chat");
  }
  if (found.length) {
    const f = flavourList.find((x) => x.slug === found[0].slug)!;
    return { text: `${f.name}: ${f.note}\n${TUB.litres}L tub · ${gbp(TUB.price)}. Say e.g. "3 ${f.name.toLowerCase()}" to order.`, actions: [{ label: `About ${f.name}`, kind: "link", href: `/flavours/${f.slug}` }] };
  }

  return { text: `Sorry, I didn't quite get that.\n\n${helpText()}` };
}

/** Chat bubble on every page: the website Assistant, plus the WhatsApp chat (simulated). */
function ChatAssistant() {
  const { user } = useStore();
  const [open, setOpen] = useState(false);
  const [channel, setChannel] = useState<ChatChannel>("assistant");
  const [chats, setChats] = useState<Record<ChatChannel, ChatMessage[]>>(() => ({ assistant: loadChat("assistant", user?.email), whatsapp: loadChat("whatsapp", user?.email) }));
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const messages = chats[channel];
  const setMessages = (fn: (m: ChatMessage[]) => ChatMessage[], ch: ChatChannel = channel) => setChats((c) => ({ ...c, [ch]: fn(c[ch]) }));

  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const ch = (e as CustomEvent<ChatChannel>).detail;
      if (ch) setChannel(ch);
    };
    window.addEventListener("open-chat", onOpen);
    return () => window.removeEventListener("open-chat", onOpen);
  }, []);
  useEffect(() => {
    try {
      (["assistant", "whatsapp"] as const).forEach((ch) => sessionStorage.setItem(chatKey(ch, user?.email), JSON.stringify(chats[ch].slice(-40))));
    } catch {
      /* storage unavailable: the chat still works for this page view */
    }
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [chats, typing, open, channel, user?.email]);
  useEffect(() => {
    if (open && messages.length === 0) setMessages(() => [{ id: msgId(), from: "bot", text: helpText(user?.name.split(" ")[0]), time: chatTime() }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, channel, messages.length]);

  const botSays = (out: BotOut, ch: ChatChannel) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: msgId(), from: "bot", text: out.text, actions: out.actions, time: chatTime() }], ch);
    }, 800);
  };

  const send = (value: string) => {
    const body = value.trim();
    if (!body || typing) return;
    const ch = channel;
    setMessages((m) => [...m, { id: msgId(), from: "me", text: body, time: chatTime() }]);
    setText("");
    botSays(assistantReply(body), ch);
  };

  const runAction = (msg: ChatMessage, action: ChatAction) => {
    if (action.kind === "link" && action.href) {
      window.location.href = action.href;
      return;
    }
    if (action.kind === "basket" && action.lines) {
      action.lines.forEach((l) => actions.addTub(l.slug, l.qty));
      actions.openCart(false);
      window.location.href = "/checkout";
      return;
    }
    if (action.kind === "place" && action.lines && !msg.done && !typing) {
      const ch = channel;
      const current = getState().user;
      const details = current && orderDetailsFor(current.email);
      setMessages((m) => m.map((x) => (x.id === msg.id ? { ...x, done: true } : x)));
      setMessages((m) => [...m, { id: msgId(), from: "me", text: "Yes, place it ✅", time: chatTime() }]);
      if (!current || !details) return botSays(loginReply(), ch);
      const order = actions.placeFromChat(action.lines, details, isoDate(1), action.note ?? "Ordered via chat");
      botSays({
        text: `✅ Done! Order ${order.id} is placed.\n${tubsIn(order.lines)} tubs · ${gbp(order.total)} · ${order.payment?.status === "Invoice due" ? "added to your credit account" : order.payment?.status === "Pay on collection" ? "pay on collection" : "paid"}\n${order.method === "collection" ? "Collection" : "Delivery"} ${prettyDate(order.date)}, ${order.slot}.\n\nThank you, ${current.name.split(" ")[0]}! 🍨`,
        actions: [{ label: "View order", kind: "link", href: `/order-confirmation?id=${order.id}` }],
      }, ch);
    }
  };

  const chips = user
    ? ["Suggest next week", "Same as last week", "My weekly order", "Order status"]
    : ["Do you deliver to LS6?", "Allergens", "Log in to order"];

  return (
    <>
      <button className="whatsapp chat-fab" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close chat" : "Chat with the Avellino Assistant"} aria-expanded={open}>
        {open ? <X size={28} /> : <MessageCircle size={28} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className={`wa-panel chat-panel ${channel}`} role="dialog" aria-label={channel === "assistant" ? "Avellino Assistant chat" : "WhatsApp chat with Avellino Gelato"} initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.96 }} data-lenis-prevent>
            <div className="wa-head">
              <span className="wa-avatar"><AvellinoMark /></span>
              <div>
                <strong>{channel === "assistant" ? "Avellino Assistant" : "Avellino Gelato"}</strong>
                <small>{channel === "assistant" ? "● Online · orders in one tap" : "WhatsApp business account"}</small>
              </div>
              <button className="wa-clear" onClick={() => setMessages(() => [])}>Clear</button>
            </div>
            <div className="chat-tabs" role="tablist">
              <button role="tab" aria-selected={channel === "assistant"} className={channel === "assistant" ? "active" : ""} onClick={() => setChannel("assistant")}><MessageCircle size={15} /> Chat here</button>
              <button role="tab" aria-selected={channel === "whatsapp"} className={channel === "whatsapp" ? "active" : ""} onClick={() => setChannel("whatsapp")}><WhatsAppIcon size={15} /> WhatsApp</button>
            </div>
            <div className="wa-messages" ref={listRef}>
              {channel === "whatsapp" && <p className="wa-note">Demo — on the live site this chat happens in the WhatsApp app.</p>}
              {messages.map((m) => (
                <div key={m.id} className={`wa-msg ${m.from}`}>
                  <p>{m.text}</p>
                  {m.actions && (
                    <div className="chat-actions">
                      {m.actions.map((a) => (
                        <button key={a.label} className={a.kind === "place" ? "chat-action primary" : "chat-action"} disabled={a.kind === "place" && m.done} onClick={() => runAction(m, a)}>
                          {a.kind === "place" && m.done ? <><Check size={14} /> Placed</> : a.label}
                        </button>
                      ))}
                    </div>
                  )}
                  <time>{m.time}</time>
                </div>
              ))}
              {typing && <div className="wa-msg bot wa-typing" aria-label="Avellino is typing"><i /><i /><i /></div>}
            </div>
            <div className="wa-chips">
              {chips.map((c) => <button key={c} onClick={() => (c === "Log in to order" ? (window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`) : send(c))}>{c}</button>)}
            </div>
            <form className="wa-input" onSubmit={(e) => { e.preventDefault(); send(text); }}>
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder={channel === "assistant" ? "Ask or order, e.g. 6 pistachio and 4 biscoff" : "Type a message"} aria-label="Message" />
              <button type="submit" aria-label="Send"><SendHorizontal size={20} /></button>
            </form>
            {channel === "whatsapp" && <a className="wa-real" href={contactInfo.whatsapp} target="_blank" rel="noreferrer">Chat with us on the real WhatsApp</a>}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** The link the WhatsApp reply sends: the last order pre-filled, ready for one-tap approval. */
function ReorderApprovalPage({ orderId, suggested = false }: { orderId?: string; suggested?: boolean }) {
  const { user, orders, stock } = useStore();
  const mine = orders.filter((o) => o.email === user?.email).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  // a suggested order reuses the delivery/payment details of the customer's latest order
  const source = suggested ? mine[0] : mine.find((o) => o.id === orderId);
  const [lines, setLines] = useState<Line[]>(() => {
    if (!source) return [];
    if (!suggested) return source.lines.map((l) => ({ ...l }));
    return suggestOrder(mine, stock[user?.email ?? ""] ?? {}).lines.filter((l) => l.suggested > 0).map((l) => ({ slug: l.slug, qty: l.suggested }));
  });
  const [date, setDate] = useState(isoDate(1));
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState<null | "placing" | "done">(null);
  const [weekly, setWeekly] = useState(false);
  const [weeklyDay, setWeeklyDay] = useState(4);
  useEffect(() => {
    document.title = "Approve your order · Avellino Gelato";
    window.scrollTo(0, 0);
    if (!user) window.location.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
  }, [user]);
  if (!user) return null;

  if (!source) {
    return (
      <>
        <Header />
        <main className="inner-page flavour-missing">
          <h1>{suggested ? "We need some order history before we can suggest an order." : "We couldn't find that order."}</h1>
          <a className="button" href="/account">My account <ArrowRight size={18} /></a>
        </main>
        <Footer />
      </>
    );
  }

  const totals = orderTotals(lines, source.method);
  const shortBy = source.method === "delivery" ? Math.max(0, DELIVERY.minTubs - totals.tubs) : 0;
  const approve = () => {
    if (totals.tubs === 0) return setError("Add at least one tub.");
    if (shortBy > 0) return setError(`Delivery needs at least ${DELIVERY.minTubs} tubs — add ${shortBy} more, or change to collection at checkout.`);
    setError("");
    setPlacing("placing");
    setTimeout(() => setPlacing("done"), 1300);
    setTimeout(() => {
      const order = suggested ? actions.placeRepeat(lines, source, date, "Suggested order for next week") : actions.placeRepeat(lines, source, date);
      if (weekly) actions.startStanding(order.lines, weeklyDay, order);
      window.location.href = `/order-confirmation?id=${order.id}`;
    }, 2100);
  };
  const changeDetails = () => {
    lines.forEach((l) => actions.addTub(l.slug, l.qty));
    actions.openCart(false);
    window.location.href = "/checkout";
  };

  return (
    <>
      <Header />
      <main className="inner-page tub-order-page">
        <section className="container tub-order-wrap">
          <motion.div className="tub-order-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            {suggested
              ? <span className="tub-order-badge suggest"><Sparkles size={16} /> Suggested order for next week</span>
              : <span className="tub-order-badge"><WhatsAppIcon size={16} /> From your WhatsApp message</span>}
            <h1>Approve your <Stroked>order.</Stroked></h1>
            <p className="tub-order-lead">
              {suggested
                ? "Filled in from your usual orders, the season and the stock you told us you have. Change anything you need, then approve with one tap."
                : `Same as your last order (${source.id}). Change anything you need, then approve with one tap.`}
            </p>

            <OrderItemsEditor lines={lines} setLines={setLines} />

            <div className="reorder-details">
              <div>
                <small>{source.method === "collection" ? "Collection from" : "Delivery to"}</small>
                <strong>{source.method === "collection" ? contactInfo.hqName : `${source.address?.line1}, ${source.address?.postcode}`}</strong>
              </div>
              <div>
                <small>Payment</small>
                <strong>{source.payment?.label ?? "Card"}{source.payment?.detail ? ` · ${source.payment.detail}` : ""}</strong>
              </div>
              <label>
                <small>{source.method === "collection" ? "Collection" : "Delivery"} date · {source.slot}</small>
                <input type="date" value={date} min={isoDate(source.method === "collection" ? 0 : 1)} onChange={(e) => setDate(e.target.value)} />
              </label>
            </div>

            <div className="summary-row total"><span>Total · {totals.tubs} {totals.tubs === 1 ? "tub" : "tubs"}</span><strong>{gbp(totals.total)}</strong></div>
            <WeeklyOptIn on={weekly} setOn={setWeekly} day={weeklyDay} setDay={setWeeklyDay} />
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button full" onClick={approve} disabled={totals.tubs === 0 || !!placing}><Check size={18} /> Approve &amp; place order</button>
            <button className="text-button" onClick={changeDetails}>Change delivery or payment at checkout instead</button>
            <DemoNote />
          </motion.div>
        </section>
      </main>
      <AnimatePresence>
        {placing && (
          <motion.div className="pay-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="status" aria-live="assertive">
            <motion.div className="pay-modal" initial={{ scale: 0.85, y: 20 }} animate={{ scale: 1, y: 0 }}>
              {placing === "placing"
                ? <div className="pay-spinner"><LoaderCircle size={46} /></div>
                : <motion.div className="pay-done" initial={{ scale: 0 }} animate={{ scale: 1 }}><Check size={40} /></motion.div>}
              <h3>{placing === "placing" ? "Placing your order…" : "Order placed"}</h3>
              <p>{gbp(totals.total)} · Demo, no money is taken.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Footer />
    </>
  );
}

/** Slide-out basket, shared by every page. */
function CartDrawer() {
  const { cart, cartOpen } = useStore();
  const { subtotal, tubs } = orderTotals(cart, "collection");
  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && actions.openCart(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen]);
  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => actions.openCart(false)} />
          <motion.aside className="cart-drawer" role="dialog" aria-label="Your basket" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 34 }} data-lenis-prevent>
            <div className="drawer-head">
              <div><span className="script">Your basket</span><h2>{itemCount(cart) === tubs ? `${tubs} ${tubs === 1 ? "tub" : "tubs"}` : `${itemCount(cart)} items`}</h2></div>
              <button className="icon-button" onClick={() => actions.openCart(false)} aria-label="Close basket"><X /></button>
            </div>
            {cart.length === 0 ? (
              <div className="drawer-empty">
                <ShoppingBag size={42} />
                <p>Your basket is empty.</p>
                <a className="button" href="/flavours">Browse flavours <ArrowRight size={18} /></a>
              </div>
            ) : (
              <>
                <ul className="drawer-lines">
                  <AnimatePresence initial={false}>
                    {cart.map((line) => {
                      const f = productInfo(line.slug);
                      if (!f) return null;
                      return (
                        <motion.li key={line.slug} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
                          <img src={f.image} alt="" />
                          <div className="line-info">
                            <a href={f.href}>{f.name}</a>
                            <small>{f.isGelato ? `${TUB.litres}L tub · ≈ ${TUB.scoops} scoops` : `${f.size} · ${gbp(f.price)}`}</small>
                            <div className="qty-stepper small">
                              <button onClick={() => actions.setQty(f.slug, line.qty - 1)} aria-label={`One fewer ${f.name} tub`}><Minus size={14} /></button>
                              <span>{line.qty}</span>
                              <button onClick={() => actions.setQty(f.slug, line.qty + 1)} aria-label={`One more ${f.name} tub`}><Plus size={14} /></button>
                            </div>
                          </div>
                          <div className="line-end">
                            <strong>{gbp(line.qty * f.price)}</strong>
                            <button className="line-remove" onClick={() => actions.remove(f.slug)} aria-label={`Remove ${f.name}`}><Trash2 size={16} /></button>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
                <div className="drawer-foot">
                  <DeliveryProgress tubs={tubs} />
                  <div className="drawer-total"><span>Subtotal</span><strong>{gbp(subtotal)}</strong></div>
                  <a className="button full" href="/checkout">Checkout <ArrowRight size={18} /></a>
                  <a className="button button-outline full" href="/cart">View basket</a>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

const nextParam = () => new URLSearchParams(window.location.search).get("next") || "/account";

function DemoNote() {
  return <p className="demo-note"><Lock size={14} /> Demo mode — accounts and orders are saved in this browser only, and no payment is taken.</p>;
}

function LoginPage() {
  const { user } = useStore();
  const [mode, setMode] = useState<"login" | "signup">(new URLSearchParams(window.location.search).get("mode") === "signup" ? "signup" : "login");
  const [accountType, setAccountType] = useState<AccountType>("personal");
  const [error, setError] = useState("");
  useEffect(() => {
    document.title = "Log in · Avellino Gelato";
  }, []);
  useEffect(() => {
    if (user) window.location.replace(nextParam());
  }, [user]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const problem = mode === "login"
      ? actions.logIn(get("email"))
      : actions.signUp({ name: get("name"), email: get("email"), phone: get("phone"), type: accountType, company: accountType === "business" ? get("company") : undefined });
    setError(problem ?? "");
  };

  return (
    <>
      <Header />
      <main className="inner-page auth-page">
        <section className="auth-wrap">
          <motion.div className="auth-side" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <span className="script">Order online</span>
            <h1>5 litre tubs, <Stroked>delivered.</Stroked></h1>
            <p>Every Avellino flavour comes in a {TUB.litres} litre tub — about {TUB.scoops} scoops. Log in to order for collection from our Leeds HQ or delivery to your door.</p>
            <div className="auth-scoops">
              {pickFlavours("strawberry", "pistachio", "biscoff").map((f) => <img key={f.slug} src={img(`flavours/cutout/${f.slug}.png`)} alt="" />)}
            </div>
          </motion.div>
          <motion.div className="auth-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="auth-tabs" role="tablist">
              {(["login", "signup"] as const).map((m) => (
                <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? "active" : ""} onClick={() => { setMode(m); setError(""); }}>
                  {mode === m && <motion.span className="tab-pill" layoutId="auth-tab" />}
                  <span className="tab-label">{m === "login" ? "Log in" : "Create account"}</span>
                </button>
              ))}
            </div>
            <form className="auth-form" onSubmit={submit} key={mode}>
              {mode === "signup" && (
                <>
                  <div className="account-type">
                    {(["personal", "business"] as const).map((t) => (
                      <label key={t} className={accountType === t ? "active" : ""}>
                        <input type="radio" name="type" checked={accountType === t} onChange={() => setAccountType(t)} />
                        {t === "personal" ? <UserRound size={18} /> : <Building2 size={18} />}
                        {t === "personal" ? "Personal" : "Business"}
                      </label>
                    ))}
                  </div>
                  <label>Full name *<input name="name" required autoComplete="name" /></label>
                  {accountType === "business" && <label>Company name *<input name="company" required autoComplete="organization" /></label>}
                  <label>Phone number *<input name="phone" type="tel" required autoComplete="tel" placeholder="+44" /></label>
                </>
              )}
              <label>Email address *<input name="email" type="email" required autoComplete="email" /></label>
              <label>Password *<input name="password" type="password" required minLength={6} autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="button full" type="submit">{mode === "login" ? "Log in" : "Create account"} <ArrowRight size={18} /></button>
              <p className="auth-switch">
                {mode === "login" ? "New to Avellino? " : "Already have an account? "}
                <button type="button" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }}>{mode === "login" ? "Create an account" : "Log in"}</button>
              </p>
              <DemoNote />
            </form>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}

const collectionSlots = ["11:00 – 13:00", "13:00 – 15:00", "15:00 – 17:00", "17:00 – 19:00"];
const deliverySlots = ["Morning (9am – 12pm)", "Afternoon (12pm – 4pm)", "Evening (4pm – 7pm)"];
const isoDate = (offsetDays: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};
const prettyDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

function OrderLines({ lines }: { lines: { slug: string; qty: number }[] }) {
  return (
    <ul className="summary-lines">
      {lines.map((line) => {
        const f = productInfo(line.slug);
        return f ? (
          <li key={line.slug}>
            <img src={f.image} alt="" />
            <span><strong>{f.name}</strong><small>{line.qty} × {f.size}</small></span>
            <b>{gbp(line.qty * f.price)}</b>
          </li>
        ) : null;
      })}
    </ul>
  );
}

const ukBanks = ["Barclays", "HSBC UK", "Lloyds", "NatWest", "Santander", "Nationwide", "Halifax", "Monzo", "Starling", "Revolut"];

const paymentChoices: { id: PaymentMethod; label: string; hint: string; icon: typeof CreditCard }[] = [
  { id: "card", label: "Card", hint: "Visa, Mastercard, Amex", icon: CreditCard },
  { id: "apple", label: "Apple Pay", hint: "Pay with Face ID or Touch ID", icon: Smartphone },
  { id: "google", label: "Google Pay", hint: "Pay with your Google wallet", icon: Smartphone },
  { id: "paypal", label: "PayPal", hint: "Pay with your PayPal account", icon: Wallet },
  { id: "bank", label: "Pay by bank", hint: "Approve in your banking app", icon: Landmark },
  { id: "invoice", label: "Credit account", hint: "Approved business accounts · 30-day terms", icon: FileText },
  { id: "collection", label: "Pay on collection", hint: "Card or cash when you pick up", icon: Banknote },
];

const luhnValid = (digits: string) => {
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i]);
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return digits.length >= 13 && sum % 10 === 0;
};
const formatCardNumber = (value: string) => value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
const formatExpiry = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
};
const expiryValid = (value: string) => {
  const match = /^(\d{2})\/(\d{2})$/.exec(value);
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
};

/** Placeholder customer for guest checkout: every field is filled in on the form. */
const guest: Customer = { name: "", email: "", phone: "", type: "personal" };

function CheckoutPage() {
  const { cart, user: account, saved: savedAll, book, discountCode, weeklyBasket } = useStore();
  const user: Customer = account ?? guest;
  const formRef = useRef<HTMLFormElement>(null);
  // one-tap checkout: the customer's saved addresses / payment methods, with their defaults pre-selected
  const saved = savedAll[user.email];
  const myBook = book[user.email] ?? { addresses: [], payments: [] };
  const defaults = defaultsFor(user.email);
  const hasSaved = !!defaults.payment || myBook.addresses.length > 0;
  const [method, setMethod] = useState<FulfilmentMethod>(isSampleOnly(getState().cart) ? "delivery" : saved?.method ?? (defaults.address ? "delivery" : "collection"));
  const [addressChoice, setAddressChoice] = useState<string>(defaults.address?.id ?? "new");
  const [paymentChoice, setPaymentChoice] = useState<string>(defaults.payment?.id ?? "new");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [payMethod, setPayMethod] = useState<PaymentMethod>("card");
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "", name: "" });
  const [bank, setBank] = useState("");
  const [processing, setProcessing] = useState<null | { stage: "processing" | "approved"; text: string }>(null);
  const [weekly, setWeekly] = useState(weeklyBasket && !!account);
  const [weeklyDay, setWeeklyDay] = useState(4);
  useEffect(() => {
    document.title = "Checkout · Avellino Gelato";
  }, []);

  const totals = cartTotals(cart, method, discountCode);
  // a sample box on its own is delivered anywhere in the UK, with no tub minimum
  const sampleOnly = isSampleOnly(cart);
  const shortBy = method === "delivery" && !sampleOnly ? Math.max(0, DELIVERY.minTubs - totals.tubs) : 0;
  const payOptions = paymentChoices.filter((p) => (p.id !== "invoice" || user.type === "business") && (p.id !== "collection" || method === "collection"));
  const pay = payOptions.some((p) => p.id === payMethod) ? payMethod : "card";
  // saved payment methods that fit this order (credit account = business only; pay on collection = collection only)
  const usablePayments = myBook.payments.filter((p) => payOptions.some((o) => o.id === p.method));
  const chosenPayment = usablePayments.find((p) => p.id === paymentChoice);
  const savedPayment = chosenPayment ? asPayment(chosenPayment) : undefined;
  const chosenAddress = method === "delivery" ? myBook.addresses.find((a) => a.id === addressChoice) : undefined;
  const payButton: Record<PaymentMethod, string> = {
    card: `Pay ${gbp(totals.total)}`,
    apple: `Pay ${gbp(totals.total)} with Apple Pay`,
    google: `Pay ${gbp(totals.total)} with Google Pay`,
    paypal: `Continue to PayPal · ${gbp(totals.total)}`,
    bank: `Pay ${gbp(totals.total)} by bank`,
    invoice: `Place order on credit account · ${gbp(totals.total)}`,
    collection: `Place order · pay ${gbp(totals.total)} on collection`,
  };
  const buttonText = savedPayment ? `Place order · ${gbp(totals.total)}` : payButton[pay];
  /** Express payment: choose the method, then submit (the browser points out anything still missing). */
  const express = (id: PaymentMethod) => {
    setPaymentChoice("new");
    setPayMethod(id);
    setTimeout(() => formRef.current?.requestSubmit(), 0);
  };
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    let address: DeliveryAddress | undefined;
    if (method === "delivery") {
      if (!sampleOnly && totals.tubs < DELIVERY.minTubs) return setError(`Delivery needs at least ${DELIVERY.minTubs} tubs — please add ${DELIVERY.minTubs - totals.tubs} more or choose collection.`);
      const postcode = get("postcode").toUpperCase();
      if (!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/.test(postcode)) return setError("Please enter a valid UK postcode.");
      if (!sampleOnly && !DELIVERY.postcodePrefixes.some((prefix) => postcode.startsWith(prefix) && /\d/.test(postcode[prefix.length]))) {
        return setError("We currently deliver to Leeds (LS) postcodes only — please choose collection instead.");
      }
      address = { line1: get("line1"), line2: get("line2") || undefined, city: get("city"), postcode };
    }

    // demo payment: validate the chosen method, never keep card details (only the last 4 digits)
    let payment: Payment;
    const choice = paymentChoices.find((p) => p.id === pay)!;
    if (savedPayment) {
      payment = savedPayment; // one-tap: the approved payment / credit account from last time
    } else if (pay === "card") {
      const digits = card.number.replace(/\D/g, "");
      if (!luhnValid(digits)) return setError("Please check your card number.");
      if (!expiryValid(card.expiry)) return setError("Please check the card expiry date (MM/YY).");
      if (!/^\d{3,4}$/.test(card.cvc)) return setError("Please enter the 3 or 4 digit security code.");
      if (!card.name.trim()) return setError("Please enter the name on the card.");
      payment = { method: pay, label: "Card", detail: `•••• ${digits.slice(-4)}`, status: "Paid" };
    } else if (pay === "bank") {
      if (!bank) return setError("Please choose your bank.");
      payment = { method: pay, label: "Pay by bank", detail: bank, status: "Paid" };
    } else if (pay === "invoice") {
      payment = { method: pay, label: "Credit account", detail: "Invoice due in 30 days", status: "Invoice due" };
    } else if (pay === "collection") {
      payment = { method: pay, label: "Pay on collection", detail: "Card or cash at Leeds HQ", status: "Pay on collection" };
    } else {
      payment = { method: pay, label: choice.label, status: "Paid" };
    }
    setError("");

    const finish = () => {
      const order = actions.placeOrder({
        method,
        date: get("date"),
        slot: get("slot"),
        address,
        contact: { name: get("name"), email: get("email"), phone: get("phone"), company: user.company },
        notes: get("notes") || undefined,
        payment,
      }, remember);
      if (weekly && account) actions.startStanding(order.lines, weeklyDay, order);
      window.location.href = `/order-confirmation?id=${order.id}`;
    };
    const waitingText: Record<PaymentMethod, string> = {
      card: "Processing your card payment…",
      apple: "Confirming with Apple Pay…",
      google: "Confirming with Google Pay…",
      paypal: "Redirecting to PayPal…",
      bank: `Connecting to ${bank || "your bank"}…`,
      invoice: "Placing your order…",
      collection: "Placing your order…",
    };
    const approvedText = payment.status === "Paid" ? "Payment approved" : "Order placed";
    setProcessing({ stage: "processing", text: waitingText[payment.method] });
    setTimeout(() => setProcessing({ stage: "approved", text: approvedText }), 1700);
    setTimeout(finish, 2600);
  };

  return (
    <>
      <header className="checkout-bar"><Logo /><span><Lock size={15} /> Secure checkout</span><a href="/cart"><ShoppingBag size={18} /> Basket</a></header>
      <main className="inner-page checkout-page">
        <section className="container checkout-wrap">
          <div className="checkout-head">
            <span className="script">Almost there</span>
            <h1>Checkout</h1>
            <Breadcrumbs trail={[{ label: "Basket", href: "/cart" }, { label: "Details and payment" }]} />
          </div>
          {hasSaved && cart.length > 0 && (
            <div className="onetap-banner">
              <Zap size={20} />
              <div>
                <strong>One-tap checkout</strong>
                <span>We've selected your default {myBook.addresses.length ? "address" : "details"} and payment from your profile. Check them, then place your order — or pick another below.</span>
              </div>
            </div>
          )}
          {cart.length === 0 ? (
            <div className="checkout-empty">
              <ShoppingBag size={44} />
              <h2>Your basket is empty</h2>
              <p>Add a 5 litre tub of your favourite flavour to get started.</p>
              <a className="button" href="/flavours">Browse flavours <ArrowRight size={18} /></a>
            </div>
          ) : (
            <form className="checkout-grid" onSubmit={submit} ref={formRef}>
              <div className="checkout-steps">
                <div className="express">
                  <span>Express checkout</span>
                  <div>
                    <button type="button" className="apple" disabled={shortBy > 0 || !!processing} onClick={() => express("apple")}>Apple Pay</button>
                    <button type="button" className="google" disabled={shortBy > 0 || !!processing} onClick={() => express("google")}>Google Pay</button>
                    <button type="button" className="paypal" disabled={shortBy > 0 || !!processing} onClick={() => express("paypal")}>PayPal</button>
                  </div>
                  {!account && <p>Have an account? <a href="/login?next=/checkout">Log in</a> for one-tap checkout, or continue as a guest.</p>}
                </div>
                <fieldset className="checkout-step">
                  <legend><span>1</span> How would you like your order?</legend>
                  <div className="method-options">
                    <label className={method === "collection" ? "method active" : "method"}>
                      <input type="radio" name="method" checked={method === "collection"} onChange={() => { setMethod("collection"); setError(""); }} />
                      <MapPin />
                      <strong>Collect from our location</strong>
                      <small>{contactInfo.hqName}, {contactInfo.hqLines.join(", ")} · Free · No minimum order</small>
                    </label>
                    <label className={method === "delivery" ? "method active" : "method"}>
                      <input type="radio" name="method" checked={method === "delivery"} onChange={() => { setMethod("delivery"); setError(""); }} />
                      <Truck />
                      <strong>Online delivery</strong>
                      <small>{sampleOnly ? "Sample box · UK mainland delivery" : `Leeds (LS) postcodes · Minimum ${DELIVERY.minTubs} tubs · Free delivery`}</small>
                    </label>
                  </div>
                  <AnimatePresence>
                    {method === "delivery" && shortBy > 0 && (
                      <motion.div key="min" className="min-notice" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                        <Truck size={20} />
                        <div>
                          <strong>Delivery needs at least {DELIVERY.minTubs} tubs.</strong>
                          <span>You have {totals.tubs} — add {shortBy} more {shortBy === 1 ? "tub" : "tubs"}, or choose collection (no minimum order).</span>
                        </div>
                        <a className="details-button" href="/flavours">Add tubs <Plus size={15} /></a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <AnimatePresence mode="wait">
                    {method === "delivery" && (
                      <motion.div key="addr" className="address-fields" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                        {myBook.addresses.length > 0 && (
                          <div className="saved-options" role="radiogroup" aria-label="Delivery address">
                            {myBook.addresses.map((a) => (
                              <label key={a.id} className={addressChoice === a.id ? "saved-option active" : "saved-option"}>
                                <input type="radio" name="addressChoice" checked={addressChoice === a.id} onChange={() => { setAddressChoice(a.id); setError(""); }} />
                                <MapPin size={18} />
                                <span>
                                  <strong>{a.label}{a.id === defaults.address?.id && <em>Default</em>}</strong>
                                  <small>{[a.line1, a.line2, a.city, a.postcode].filter(Boolean).join(", ")}</small>
                                </span>
                              </label>
                            ))}
                            <label className={addressChoice === "new" ? "saved-option new active" : "saved-option new"}>
                              <input type="radio" name="addressChoice" checked={addressChoice === "new"} onChange={() => setAddressChoice("new")} />
                              <Plus size={18} />
                              <span><strong>Use a new address</strong></span>
                            </label>
                          </div>
                        )}
                        {chosenAddress ? (
                          <>
                            <input type="hidden" name="line1" value={chosenAddress.line1} />
                            <input type="hidden" name="line2" value={chosenAddress.line2 ?? ""} />
                            <input type="hidden" name="city" value={chosenAddress.city} />
                            <input type="hidden" name="postcode" value={chosenAddress.postcode} />
                          </>
                        ) : (
                          <>
                            <label>Address line 1 *<input name="line1" required autoComplete="address-line1" /></label>
                            <label>Address line 2<input name="line2" autoComplete="address-line2" /></label>
                            <div className="field-row">
                              <label>Town / city *<input name="city" required defaultValue="Leeds" autoComplete="address-level2" /></label>
                              <label>Postcode *<input name="postcode" required autoComplete="postal-code" placeholder="LS12 2ER" /></label>
                            </div>
                          </>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </fieldset>

                <fieldset className="checkout-step">
                  <legend><span>2</span> {method === "collection" ? "Collection" : "Delivery"} date &amp; time</legend>
                  <div className="field-row">
                    <label>Date *<input name="date" type="date" required min={isoDate(method === "collection" ? 0 : 1)} defaultValue={isoDate(1)} key={method} /></label>
                    <label>Time slot *
                      <select name="slot" required defaultValue={saved && saved.method === method ? saved.slot : (method === "collection" ? collectionSlots : deliverySlots)[0]} key={`slot-${method}`}>
                        <option value="" disabled>Select a time</option>
                        {(method === "collection" ? collectionSlots : deliverySlots).map((slot) => <option key={slot}>{slot}</option>)}
                      </select>
                    </label>
                  </div>
                  <small className="step-hint"><CalendarDays size={15} /> {method === "collection" ? "Collection orders are ready from 2 hours after ordering." : "Delivery orders are delivered from the next day."}</small>
                </fieldset>

                <fieldset className="checkout-step">
                  <legend><span>3</span> Contact details</legend>
                  <div className="field-row">
                    <label>Full name *<input name="name" required defaultValue={user.name} autoComplete="name" /></label>
                    <label>Phone *<input name="phone" type="tel" required defaultValue={user.phone} autoComplete="tel" /></label>
                  </div>
                  <label>Email *<input name="email" type="email" required defaultValue={user.email} autoComplete="email" /></label>
                  {user.company && <p className="step-hint"><Building2 size={15} /> Ordering for <strong>{user.company}</strong></p>}
                  <label>Order notes<textarea name="notes" rows={3} placeholder="Anything we should know about your order?" /></label>
                </fieldset>

                <fieldset className="checkout-step">
                  <legend><span>4</span> Payment</legend>
                  {usablePayments.length > 0 && (
                    <div className="saved-options" role="radiogroup" aria-label="Saved payment methods">
                      {usablePayments.map((p) => (
                        <label key={p.id} className={paymentChoice === p.id ? "saved-option active" : "saved-option"}>
                          <input type="radio" name="paymentChoice" checked={paymentChoice === p.id} onChange={() => { setPaymentChoice(p.id); setError(""); }} />
                          <PaymentIcon method={p.method} />
                          <span>
                            <strong>{p.label}{p.detail ? ` · ${p.detail}` : ""}{p.id === defaults.payment?.id && <em>Default</em>}</strong>
                            <small>{p.method === "invoice" ? `Invoice to ${user.company ?? user.name} · 30-day terms` : p.expiry ? `Expires ${p.expiry} · approved, no need to enter it again` : "Approved — no need to enter it again"}</small>
                          </span>
                        </label>
                      ))}
                      <label className={paymentChoice === "new" ? "saved-option new active" : "saved-option new"}>
                        <input type="radio" name="paymentChoice" checked={paymentChoice === "new"} onChange={() => setPaymentChoice("new")} />
                        <Plus size={18} />
                        <span><strong>Use another payment method</strong></span>
                      </label>
                    </div>
                  )}
                  {!savedPayment && (
                  <>
                  <div className="pay-options" role="radiogroup" aria-label="Payment method">
                    {payOptions.map((p) => {
                      const Icon = p.icon;
                      return (
                        <label key={p.id} className={pay === p.id ? `pay-option pay-${p.id} active` : `pay-option pay-${p.id}`}>
                          <input type="radio" name="payMethod" checked={pay === p.id} onChange={() => { setPayMethod(p.id); setError(""); }} />
                          <Icon size={20} />
                          <span><strong>{p.label}</strong><small>{p.hint}</small></span>
                        </label>
                      );
                    })}
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div key={pay} className="pay-panel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
                      {pay === "card" && (
                        <>
                          <label>Card number *<input inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={card.number} onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })} /></label>
                          <div className="field-row three">
                            <label>Expiry *<input inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} /></label>
                            <label>CVC *<input inputMode="numeric" autoComplete="cc-csc" placeholder="123" maxLength={4} value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })} /></label>
                            <label>Name on card *<input autoComplete="cc-name" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} /></label>
                          </div>
                          <p className="pay-note"><ShieldCheck size={15} /> Demo: test card 4242 4242 4242 4242, any future expiry and any 3-digit CVC. Card details are never stored.</p>
                        </>
                      )}
                      {(pay === "apple" || pay === "google" || pay === "paypal") && (
                        <p className="pay-note big"><ShieldCheck size={18} /> You'll confirm the payment with {pay === "apple" ? "Apple Pay (Face ID / Touch ID)" : pay === "google" ? "Google Pay" : "your PayPal account"} after pressing the button below.</p>
                      )}
                      {pay === "bank" && (
                        <>
                          <label>Choose your bank *
                            <select value={bank} onChange={(e) => setBank(e.target.value)}>
                              <option value="" disabled>Select your bank</option>
                              {ukBanks.map((b) => <option key={b}>{b}</option>)}
                            </select>
                          </label>
                          <p className="pay-note"><Landmark size={15} /> You'll approve the payment securely in your banking app — no card needed.</p>
                        </>
                      )}
                      {pay === "invoice" && (
                        <p className="pay-note big"><FileText size={18} /> We'll email an invoice to {user.company ?? user.name}. Payment is due within 30 days by bank transfer.</p>
                      )}
                      {pay === "collection" && (
                        <p className="pay-note big"><Banknote size={18} /> Pay by card or cash when you collect your order from {contactInfo.hqName}.</p>
                      )}
                    </motion.div>
                  </AnimatePresence>
                  </>
                  )}
                </fieldset>
              </div>

              <aside className="checkout-summary">
                <h2>Order summary</h2>
                <OrderLines lines={cart} />
                <DiscountBox />
                <div className="summary-row"><span>Subtotal ({itemCount(cart) === totals.tubs ? `${totals.tubs} ${totals.tubs === 1 ? "tub" : "tubs"}` : `${itemCount(cart)} ${itemCount(cart) === 1 ? "item" : "items"}`})</span><span>{gbp(totals.subtotal)}</span></div>
                <div className="summary-row"><span>{method === "collection" ? "Collection" : "Delivery"}</span><span>{totals.deliveryFee ? gbp(totals.deliveryFee) : "Free"}</span></div>
                {totals.discount > 0 && <div className="summary-row saving"><span>Discount · {discountCode}</span><span>−{gbp(totals.discount)}</span></div>}
                <div className="summary-row total"><span>Total</span><strong>{gbp(totals.total)}</strong></div>
                <small className="vat-note">Prices include VAT. Demo prices.</small>
                {account ? <WeeklyOptIn on={weekly} setOn={setWeekly} day={weeklyDay} setDay={setWeeklyDay} /> : weeklyBasket && <p className="pay-note"><Repeat size={15} /> <span><a href="/login?next=/checkout">Log in</a> to repeat this order weekly. As a guest it will be a one-time order.</span></p>}
                <label className="allergen-confirm">
                  <input type="checkbox" required defaultChecked={saved?.allergenOk} />
                  <span>I've read the <a href="/flavours" target="_blank" rel="noreferrer">allergen information</a> for these flavours. Not suitable for customers with a nut allergy.</span>
                </label>
                {account && <label className="allergen-confirm remember-details">
                  <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                  <span>Save my address and payment for one-tap checkout next time.</span>
                </label>}
                {error && <p className="form-error" role="alert">{error}</p>}
                {shortBy > 0 && <p className="form-error" role="status">Add {shortBy} more {shortBy === 1 ? "tub" : "tubs"} for delivery (minimum {DELIVERY.minTubs}).</p>}
                <button className={`button full pay-button pay-btn-${savedPayment ? savedPayment.method : pay}`} type="submit" disabled={shortBy > 0 || !!processing}>{savedPayment ? <Zap size={17} /> : <Lock size={17} />} {buttonText}</button>
                <div className="pay-badges" aria-hidden="true"><span>VISA</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>G Pay</span><span>PayPal</span></div>
                <DemoNote />
              </aside>
            </form>
          )}
        </section>
      </main>
      <AnimatePresence>
        {processing && (
          <motion.div className="pay-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="status" aria-live="assertive">
            <motion.div className="pay-modal" initial={{ scale: 0.85, y: 20 }} animate={{ scale: 1, y: 0 }}>
              <AnimatePresence mode="wait">
                {processing.stage === "processing" ? (
                  <motion.div key="spin" className="pay-spinner" exit={{ scale: 0 }}><LoaderCircle size={46} /></motion.div>
                ) : (
                  <motion.div key="ok" className="pay-done" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.5 }}><Check size={40} /></motion.div>
                )}
              </AnimatePresence>
              <h3>{processing.text}</h3>
              <p>{gbp(totals.total)} · Demo payment, no money is taken.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Footer />
    </>
  );
}

function OrderMeta({ order }: { order: Order }) {
  return (
    <div className="order-meta">
      <div><small>{order.method === "collection" ? "Collection from" : "Delivery to"}</small>
        <strong>{order.method === "collection" ? contactInfo.hqName : order.address?.line1}</strong>
        <span>{order.method === "collection" ? contactInfo.hqLines.join(", ") : [order.address?.line2, order.address?.city, order.address?.postcode].filter(Boolean).join(", ")}</span>
      </div>
      <div><small>Date &amp; time</small><strong>{prettyDate(order.date)}</strong><span>{order.slot}</span></div>
      <div><small>Payment</small><strong>{order.payment?.label ?? "Card"}{order.payment?.detail ? ` · ${order.payment.detail}` : ""}</strong><span className={order.payment && order.payment.status !== "Paid" ? "pay-status due" : "pay-status"}>{order.payment?.status ?? "Paid"} · {gbp(order.total)}</span></div>
      <div><small>Order status</small><strong className="status-pill">{order.status}</strong><span>We'll keep you updated by email</span></div>
    </div>
  );
}

function OrderConfirmationPage() {
  const { orders } = useStore();
  const id = new URLSearchParams(window.location.search).get("id");
  const order = orders.find((o) => o.id === id);
  useEffect(() => {
    document.title = "Order confirmed · Avellino Gelato";
  }, []);
  return (
    <>
      <Header />
      <main className="inner-page confirm-page">
        <section className="container confirm-wrap">
          {order ? (
            <motion.div className="confirm-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <motion.div className="confirm-check" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}><Check size={40} /></motion.div>
              <span className="script">Thank you, {order.contact.name.split(" ")[0]}!</span>
              <h1>Order <Stroked>confirmed.</Stroked></h1>
              <p className="confirm-id">Order number <strong>{order.id}</strong> · confirmation sent to {order.contact.email}</p>
              <OrderTimeline order={order} />
              <OrderMeta order={order} />
              <OrderLines lines={order.lines} />
              {order.discount && <div className="summary-row saving"><span>Discount · {order.discount.code}</span><span>−{gbp(order.discount.amount)}</span></div>}
              <div className="summary-row total"><span>{order.payment && order.payment.status !== "Paid" ? "Total due" : "Total paid"}</span><strong>{gbp(order.total)}</strong></div>
              <DemoNote />
              <div className="hero-buttons center">
                <a className="button" href={`/track?id=${order.id}`}>Track this order <ArrowRight size={18} /></a>
                <a className="button button-outline" href="/flavours">Keep browsing</a>
              </div>
            </motion.div>
          ) : (
            <div className="checkout-empty">
              <h2>We couldn't find that order.</h2>
              <a className="button" href="/account">My orders <ArrowRight size={18} /></a>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}

/** Order tracking: look an order up by number and email, or open it from the confirmation page. */
function TrackPage() {
  const { orders } = useStore();
  const [id, setId] = useState(() => new URLSearchParams(window.location.search).get("id") ?? "");
  const [error, setError] = useState("");
  const order = orders.find((o) => o.id === id);
  useEffect(() => {
    document.title = "Track my order · Avellino Gelato";
  }, []);
  const find = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const number = String(data.get("number")).trim().toUpperCase();
    const email = String(data.get("email")).trim().toLowerCase();
    const found = orders.find((o) => o.id === number && [o.email, o.contact.email.toLowerCase()].includes(email));
    setError(found ? "" : "We couldn't find an order with that number and email.");
    setId(found?.id ?? "");
  };
  return (
    <>
      <Header />
      <main className="inner-page confirm-page">
        <section className="container confirm-wrap">
          <div className="confirm-card track-card">
            <h1>Track your <Stroked>order.</Stroked></h1>
            {order ? (
              <>
                <p className="confirm-id">Order number <strong>{order.id}</strong></p>
                <OrderTimeline order={order} />
                <OrderMeta order={order} />
                <OrderLines lines={order.lines} />
                {order.status !== "Completed" && <div className="track-demo"><span>Demo: on Shopify, your staff update this.</span><button className="details-button" onClick={() => actions.advanceOrder(order.id)}>Move to next step <ArrowRight size={14} /></button></div>}
                <button className="text-button" onClick={() => setId("")}>Track a different order</button>
              </>
            ) : (
              <form className="auth-form" onSubmit={find}>
                <label>Order number<input name="number" required placeholder="AVG-123456" autoComplete="off" /></label>
                <label>Email used for the order<input name="email" type="email" required autoComplete="email" /></label>
                {error && <p className="form-error" role="alert">{error}</p>}
                <button className="button full" type="submit">Track order <ArrowRight size={18} /></button>
              </form>
            )}
            <DemoNote />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

/* ───────── AI stock prediction: next week's suggested order (offered by the chat assistant) ───────── */

const seasonText = (factor: number) =>
  factor > 1 ? `Summer demand +${Math.round((factor - 1) * 100)}%` : factor < 1 ? `Winter demand ${Math.round((factor - 1) * 100)}%` : "Normal season";

/* ───────── Automatic weekly replenishment ───────── */

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const deadlineText = (d: Date) => d.toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
const timeLeft = (ms: number) => {
  if (ms <= 0) return "changes closed";
  const hours = Math.floor(ms / 3600000);
  return hours >= 24 ? `${Math.floor(hours / 24)}d ${hours % 24}h left` : `${hours}h ${Math.floor((ms % 3600000) / 60000)}m left`;
};
/** Re-render every 30 seconds so countdowns stay current. */
function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);
  return now;
}

/** "Repeat this order every week" tick box + day picker, used at checkout and on approval pages. */
function WeeklyOptIn({ on, setOn, day, setDay }: { on: boolean; setOn: (v: boolean) => void; day: number; setDay: (d: number) => void }) {
  const { user, standing } = useStore();
  const existing = user && standing.find((s) => s.email === user.email);
  return (
    <div className={on ? "weekly-optin on" : "weekly-optin"}>
      <label className="weekly-optin-check">
        <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} />
        <Repeat size={18} />
        <span>
          <strong>Repeat this order every week</strong>
          <small>We'll remind you before each order, and you can change it until 6pm two days before.</small>
        </span>
      </label>
      {on && (
        <label className="weekly-optin-day">
          Every
          <select value={day} onChange={(e) => setDay(Number(e.target.value))}>
            {weekdays.map((d, i) => <option key={d} value={i}>{d}</option>)}
          </select>
          {existing && <small>This replaces your current weekly order.</small>}
        </label>
      )}
    </div>
  );
}

/** Reminder banner at the top of the account page while a weekly order is coming up. */
function WeeklyReminder() {
  const { user, standing } = useStore();
  const now = useNow();
  const [preview, setPreview] = useState(false);
  const s = user && standing.find((x) => x.email === user.email && x.active);
  if (!user || !s) return null;
  const deadline = editDeadline(s.nextDate);
  const tubs = s.lines.reduce((n, l) => n + l.qty, 0);
  const total = orderTotals(s.lines, s.details.method).total;
  return (
    <section className="weekly-reminder" role="status">
      <Bell size={20} />
      <div>
        {s.skipNext
          ? <strong>You're skipping {prettyDate(s.nextDate)}. Your next weekly order is {prettyDate(addDays(s.nextDate, 7))}.</strong>
          : <strong>Reminder: your weekly order for {prettyDate(s.nextDate)} goes out soon.</strong>}
        {!s.skipNext && (deadline.getTime() > now
          ? <span>Change it before {deadlineText(deadline)} · {timeLeft(deadline.getTime() - now)}</span>
          : <span>Changes are closed — this week's order is being prepared.</span>)}
        <button className="weekly-link" onClick={() => setPreview((p) => !p)}>{preview ? "Hide" : "Preview"} reminder email</button>
        <AnimatePresence>
          {preview && (
            <motion.div className="weekly-email" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
              <small>From: Avellino Gelato · To: {user.email}</small>
              <b>Your weekly gelato order — change it by {deadlineText(deadline)}</b>
              <p>
                Hi {user.name.split(" ")[0]}, your weekly order for {prettyDate(s.nextDate)} is{" "}
                {s.lines.map((l) => `${l.qty} × ${flavourList.find((f) => f.slug === l.slug)?.name ?? l.slug}`).join(", ")} ({tubs} tubs, {gbp(total)}).
                Need more or less? Change it in your account before the deadline. If it's right, there's nothing to do.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/** The customer's weekly standing order: edit, skip, pause, cancel (account page). */
function WeeklyOrderCard() {
  const { user, standing, orders } = useStore();
  const now = useNow();
  // open when the customer has a weekly order; closed (one line) when they don't have one yet
  const [open, setOpen] = useState(() => !!user && standing.some((x) => x.email === user.email));
  const [day, setDay] = useState(4);
  const [adding, setAdding] = useState("");
  const [message, setMessage] = useState<React.ReactNode>(null);
  if (!user) return null;
  const s = standing.find((x) => x.email === user.email);
  const last = orders.filter((o) => o.email === user.email).sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
  const status = !s ? null : !s.active ? "Paused" : s.skipNext ? "Skipping next" : "Active";

  const header = (
    <button className="suggest-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="weekly-body">
      <span className="suggest-icon weekly"><Repeat size={22} /></span>
      <span className="suggest-title">
        <strong>Weekly order {status && <em className={`weekly-status ${status.split(" ")[0].toLowerCase()}`}>{status}</em>}</strong>
        <small>{s ? `Every ${weekdays[s.weekday]} · next ${prettyDate(s.skipNext ? addDays(s.nextDate, 7) : s.nextDate)}` : "Get the same tubs automatically every week"}</small>
      </span>
      <ChevronDown className="orders-toggle-chevron" size={22} />
    </button>
  );

  let body: React.ReactNode;
  if (!s) {
    body = (
      <div className="suggest-empty">
        <p>Choose a day and we'll repeat your order every week. We remind you before each one, and you can change it until 6pm two days before.</p>
        {last ? (
          <div className="weekly-start">
            <label className="weekly-optin-day">Every
              <select value={day} onChange={(e) => setDay(Number(e.target.value))}>{weekdays.map((d, i) => <option key={d} value={i}>{d}</option>)}</select>
            </label>
            <button className="button small" onClick={() => actions.startStanding(last.lines, day, last)}><Repeat size={16} /> Start from my last order</button>
          </div>
        ) : <p className="suggest-note">Place your first order, then tick "Repeat this order every week" at checkout.</p>}
      </div>
    );
  } else {
    const deadline = editDeadline(s.nextDate);
    const locked = s.active && !s.skipNext && deadline.getTime() <= now;
    const totals = orderTotals(s.lines, s.details.method);
    const setLine = (slug: string, qty: number) => actions.updateStanding(s.id, { lines: s.lines.map((l) => (l.slug === slug ? { ...l, qty: Math.max(0, Math.min(99, qty)) } : l)) });
    const run = () => {
      const result = actions.runStanding(s.id);
      setMessage(result.order
        ? <>Delivery day reached: order <a href={`/order-confirmation?id=${result.order.id}`}>{result.order.id}</a> was placed ({result.order.payment?.label ?? "Card"}). Next one: {prettyDate(addDays(s.nextDate, 7))}.</>
        : result.skipped ? <>That week was skipped, so nothing was ordered. Next one: {prettyDate(addDays(s.nextDate, 7))}.</> : null);
    };
    body = (
      <>
        {s.active && !s.skipNext && (
          <p className={locked ? "weekly-deadline locked" : "weekly-deadline"}>
            <Clock3 size={15} /> {locked ? "Changes are closed — this week's order is being prepared." : <>Change before <b>{deadlineText(deadline)}</b> · {timeLeft(deadline.getTime() - now)}</>}
          </p>
        )}
        <ul className="weekly-lines">
          {s.lines.map((line) => {
            const f = productInfo(line.slug);
            return f ? (
              <li key={line.slug}>
                <img src={f.image} alt="" />
                <span>{f.name}</span>
                <span className="qty-stepper small">
                  <button disabled={locked} onClick={() => setLine(line.slug, line.qty - 1)} aria-label={`One fewer ${f.name} tub`}><Minus size={14} /></button>
                  <span>{line.qty}</span>
                  <button disabled={locked} onClick={() => setLine(line.slug, line.qty + 1)} aria-label={`One more ${f.name} tub`}><Plus size={14} /></button>
                </span>
              </li>
            ) : null;
          })}
        </ul>
        <div className="weekly-tools">
          <select value={adding} disabled={locked} onChange={(e) => setAdding(e.target.value)} aria-label="Add a flavour">
            <option value="">Add a flavour…</option>
            {flavourList.filter((f) => !s.lines.some((l) => l.slug === f.slug)).map((f) => <option key={f.slug} value={f.slug}>{f.name}</option>)}
          </select>
          <button className="details-button" disabled={!adding || locked} onClick={() => { actions.updateStanding(s.id, { lines: [...s.lines, { slug: adding, qty: 1 }] }); setAdding(""); }}><Plus size={14} /> Add</button>
          <label className="weekly-optin-day">Day
            <select value={s.weekday} onChange={(e) => actions.updateStanding(s.id, { weekday: Number(e.target.value) })}>{weekdays.map((d, i) => <option key={d} value={i}>{d}</option>)}</select>
          </label>
          <strong className="weekly-total">{totals.tubs} tubs · {gbp(totals.total)}</strong>
        </div>
        <p className="suggest-note">
          {s.details.method === "collection" ? <MapPin size={14} /> : <Truck size={14} />}
          {s.details.method === "collection" ? `Collect from ${contactInfo.hqName}` : `Deliver to ${s.details.address?.line1}, ${s.details.address?.postcode}`} · {s.details.slot} · {s.details.payment?.label ?? "Card"}{s.details.payment?.detail ? ` ${s.details.payment.detail}` : ""}
        </p>
        {s.details.method === "delivery" && totals.tubs < DELIVERY.minTubs && <p className="form-error">Delivery needs at least {DELIVERY.minTubs} tubs per order.</p>}
        <div className="weekly-actions">
          <button className="details-button" disabled={!s.active} onClick={() => actions.updateStanding(s.id, { skipNext: !s.skipNext })}><SkipForward size={14} /> {s.skipNext ? "Don't skip" : "Skip next week"}</button>
          <button className="details-button" onClick={() => actions.updateStanding(s.id, { active: !s.active })}>{s.active ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Resume</>}</button>
          <button className="details-button" onClick={() => { if (window.confirm("Cancel your weekly order? You can set it up again any time.")) actions.cancelStanding(s.id); }}><Trash2 size={14} /> Cancel</button>
        </div>
        <div className="weekly-demo">
          <span><Info size={14} /> Demo: on the live site this happens automatically on delivery day.</span>
          <button className="details-button primary" onClick={run} disabled={!s.active}><Play size={14} /> Simulate delivery day</button>
        </div>
        {message && <p className="weekly-message">{message}</p>}
      </>
    );
  }

  return (
    <section className={open ? "suggest-card open" : "suggest-card"}>
      {header}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id="weekly-body" className="suggest-body" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
            {body}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────── My profile panel (opened from the avatar on My account) ─────────
   Personal details, saved addresses and saved payment methods — add, edit, delete and set defaults.
   The defaults are what one-tap checkout and the chat assistant use. */

function PaymentIcon({ method, size = 18 }: { method: PaymentMethod; size?: number }) {
  const Icon = method === "invoice" ? FileText : method === "bank" ? Landmark : method === "apple" || method === "google" ? Smartphone : method === "paypal" ? Wallet : method === "collection" ? Banknote : CreditCard;
  return <Icon size={size} />;
}

const cardBrand = (digits: string) => (/^4/.test(digits) ? "Visa" : /^(5[1-5]|2[2-7])/.test(digits) ? "Mastercard" : /^3[47]/.test(digits) ? "Amex" : "Card");
const ukPostcode = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/;
const deliversTo = (postcode: string) => DELIVERY.postcodePrefixes.some((p) => postcode.toUpperCase().startsWith(p) && /\d/.test(postcode.toUpperCase()[p.length] ?? ""));

/** A section of the profile panel with a title and an optional action on the right. */
function ProfileSection({ icon, title, action, children }: { icon: React.ReactNode; title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="pp-section">
      <div className="pp-section-head">
        <h3>{icon} {title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function PersonalDetails() {
  const { user } = useStore();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "" });
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  if (!user) return null;
  const start = () => {
    setForm({ name: user.name, email: user.email, phone: user.phone, company: user.company ?? "" });
    setError("");
    setEditing(true);
  };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const problem = actions.updateProfile(form);
    if (problem) return setError(problem);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  return (
    <ProfileSection icon={<UserRound size={18} />} title="Personal details" action={!editing && <button className="pp-link" onClick={start}><Pencil size={14} /> Edit</button>}>
      {editing ? (
        <form className="pp-form" onSubmit={save}>
          <label>Full name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" required /></label>
          {user.type === "business" && <label>Company<input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} autoComplete="organization" /></label>}
          <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" required /></label>
          <label>Phone<input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="pp-form-actions">
            <button type="submit" className="pp-save">Save changes</button>
            <button type="button" className="pp-cancel" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <ul className="pp-details">
          <li><UserRound size={16} /><span><small>Name</small>{user.name}</span></li>
          {user.company && <li><Building2 size={16} /><span><small>Company</small>{user.company}</span></li>}
          <li><Mail size={16} /><span><small>Email</small>{user.email}</span></li>
          <li><Phone size={16} /><span><small>Phone</small>{user.phone}</span></li>
          {saved && <li className="pp-ok"><Check size={16} /> Saved</li>}
        </ul>
      )}
    </ProfileSection>
  );
}

type AddressDraft = { id?: string; label: string; line1: string; line2: string; city: string; postcode: string; makeDefault: boolean };

function SavedAddresses() {
  const { user, book } = useStore();
  const [draft, setDraft] = useState<AddressDraft | null>(null);
  const [error, setError] = useState("");
  if (!user) return null;
  const b = book[user.email] ?? { addresses: [], payments: [] };
  const defaultId = b.defaultAddress ?? b.addresses[0]?.id;
  const open = (a?: SavedAddress) => {
    setError("");
    setDraft(a ? { id: a.id, label: a.label, line1: a.line1, line2: a.line2 ?? "", city: a.city, postcode: a.postcode, makeDefault: a.id === defaultId } : { label: b.addresses.length ? "" : "Main address", line1: "", line2: "", city: "Leeds", postcode: "", makeDefault: b.addresses.length === 0 });
  };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const postcode = draft.postcode.toUpperCase().trim();
    if (!draft.line1.trim() || !draft.city.trim()) return setError("Please fill in the address and town.");
    if (!ukPostcode.test(postcode)) return setError("Please enter a valid UK postcode, e.g. LS12 2ER.");
    actions.saveAddress({ id: draft.id, label: draft.label.trim() || "Address", line1: draft.line1.trim(), line2: draft.line2.trim() || undefined, city: draft.city.trim(), postcode }, draft.makeDefault);
    setDraft(null);
  };
  return (
    <ProfileSection icon={<MapPin size={18} />} title="Saved addresses" action={!draft && <button className="pp-link" onClick={() => open()}><Plus size={14} /> Add address</button>}>
      {b.addresses.length === 0 && !draft && <p className="pp-empty">No saved addresses yet. Add one for faster delivery orders.</p>}
      <ul className="pp-cards">
        {b.addresses.map((a) => (
          <li key={a.id} className={a.id === defaultId ? "pp-card default" : "pp-card"}>
            <div className="pp-card-main">
              <strong>{a.label} {a.id === defaultId && <em>Default</em>}</strong>
              <span>{[a.line1, a.line2, a.city, a.postcode].filter(Boolean).join(", ")}</span>
              {!deliversTo(a.postcode) && <small className="pp-warn">Outside our delivery area (Leeds LS only) — use collection</small>}
            </div>
            <div className="pp-card-actions">
              {a.id !== defaultId && <button onClick={() => actions.setDefaultAddress(a.id)}>Set as default</button>}
              <button onClick={() => open(a)}><Pencil size={13} /> Edit</button>
              <button className="danger" onClick={() => { if (window.confirm(`Delete "${a.label}"?`)) actions.deleteAddress(a.id); }}><Trash2 size={13} /> Delete</button>
            </div>
          </li>
        ))}
      </ul>
      {draft && (
        <form className="pp-form boxed" onSubmit={save}>
          <h4>{draft.id ? "Edit address" : "New address"}</h4>
          <label>Name for this address<input value={draft.label} onChange={(e) => setDraft({ ...draft, label: e.target.value })} placeholder="e.g. Shop, Warehouse, Home" /></label>
          <label>Address line 1 *<input value={draft.line1} onChange={(e) => setDraft({ ...draft, line1: e.target.value })} autoComplete="address-line1" required /></label>
          <label>Address line 2<input value={draft.line2} onChange={(e) => setDraft({ ...draft, line2: e.target.value })} autoComplete="address-line2" /></label>
          <div className="pp-row">
            <label>Town / city *<input value={draft.city} onChange={(e) => setDraft({ ...draft, city: e.target.value })} autoComplete="address-level2" required /></label>
            <label>Postcode *<input value={draft.postcode} onChange={(e) => setDraft({ ...draft, postcode: e.target.value })} autoComplete="postal-code" placeholder="LS12 2ER" required /></label>
          </div>
          <label className="pp-check"><input type="checkbox" checked={draft.makeDefault} onChange={(e) => setDraft({ ...draft, makeDefault: e.target.checked })} /> Use as my default address</label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="pp-form-actions">
            <button type="submit" className="pp-save">{draft.id ? "Save address" : "Add address"}</button>
            <button type="button" className="pp-cancel" onClick={() => setDraft(null)}>Cancel</button>
          </div>
        </form>
      )}
    </ProfileSection>
  );
}

type PaymentDraft = { id?: string; method: PaymentMethod; number: string; expiry: string; holder: string; paypal: string; bank: string; makeDefault: boolean; detail?: string; label?: string };

function SavedPayments() {
  const { user, book } = useStore();
  const [draft, setDraft] = useState<PaymentDraft | null>(null);
  const [error, setError] = useState("");
  if (!user) return null;
  const b = book[user.email] ?? { addresses: [], payments: [] };
  const defaultId = b.defaultPayment ?? b.payments[0]?.id;
  const types = paymentChoices.filter((p) => p.id !== "collection" && (p.id !== "invoice" || user.type === "business"));
  const open = (p?: SavedPayment) => {
    setError("");
    setDraft(p
      ? { id: p.id, method: p.method, number: "", expiry: p.expiry ?? "", holder: p.holder ?? "", paypal: p.method === "paypal" ? p.detail ?? "" : "", bank: p.method === "bank" ? p.detail ?? "" : "", makeDefault: p.id === defaultId, detail: p.detail, label: p.label }
      : { method: "card", number: "", expiry: "", holder: user.name, paypal: user.email, bank: "", makeDefault: b.payments.length === 0 });
  };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const base = { method: draft.method, status: draft.method === "invoice" ? ("Invoice due" as const) : ("Paid" as const) };
    let entry: Omit<SavedPayment, "id"> & { id?: string };
    if (draft.method === "card") {
      if (!expiryValid(draft.expiry)) return setError("Please check the expiry date (MM/YY).");
      if (!draft.holder.trim()) return setError("Please enter the name on the card.");
      if (draft.id) {
        entry = { ...base, id: draft.id, label: draft.label ?? "Card", detail: draft.detail, expiry: draft.expiry, holder: draft.holder.trim() };
      } else {
        const digits = draft.number.replace(/\D/g, "");
        if (!luhnValid(digits)) return setError("Please check the card number.");
        entry = { ...base, label: cardBrand(digits), detail: `•••• ${digits.slice(-4)}`, expiry: draft.expiry, holder: draft.holder.trim() };
      }
    } else if (draft.method === "paypal") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.paypal.trim())) return setError("Please enter your PayPal email.");
      entry = { ...base, id: draft.id, label: "PayPal", detail: draft.paypal.trim() };
    } else if (draft.method === "bank") {
      if (!draft.bank) return setError("Please choose your bank.");
      entry = { ...base, id: draft.id, label: "Pay by bank", detail: draft.bank };
    } else if (draft.method === "invoice") {
      entry = { ...base, id: draft.id, label: "Credit account", detail: "Invoice due in 30 days" };
    } else {
      entry = { ...base, id: draft.id, label: draft.method === "apple" ? "Apple Pay" : "Google Pay" };
    }
    actions.savePayment(entry, draft.makeDefault);
    setDraft(null);
  };
  return (
    <ProfileSection icon={<CreditCard size={18} />} title="Payment methods" action={!draft && <button className="pp-link" onClick={() => open()}><Plus size={14} /> Add payment</button>}>
      {b.payments.length === 0 && !draft && <p className="pp-empty">No saved payment methods yet. Add one for one-tap checkout.</p>}
      <ul className="pp-cards">
        {b.payments.map((p) => (
          <li key={p.id} className={p.id === defaultId ? "pp-card has-icon default" : "pp-card has-icon"}>
            <span className="pp-pay-icon"><PaymentIcon method={p.method} /></span>
            <div className="pp-card-main">
              <strong>{p.label}{p.detail ? ` · ${p.detail}` : ""} {p.id === defaultId && <em>Default</em>}</strong>
              <span>{p.method === "invoice" ? `Approved credit account · 30-day terms` : p.expiry ? `Expires ${p.expiry}${p.holder ? ` · ${p.holder}` : ""}` : "Approved for one-tap orders"}</span>
            </div>
            <div className="pp-card-actions">
              {p.id !== defaultId && <button onClick={() => actions.setDefaultPayment(p.id)}>Set as default</button>}
              {p.method !== "apple" && p.method !== "google" && p.method !== "invoice" && <button onClick={() => open(p)}><Pencil size={13} /> Edit</button>}
              <button className="danger" onClick={() => { if (window.confirm(`Remove ${p.label}${p.detail ? ` ${p.detail}` : ""}?`)) actions.deletePayment(p.id); }}><Trash2 size={13} /> Delete</button>
            </div>
          </li>
        ))}
      </ul>
      {draft && (
        <form className="pp-form boxed" onSubmit={save}>
          <h4>{draft.id ? `Edit ${draft.label ?? "payment method"}` : "New payment method"}</h4>
          {!draft.id && (
            <div className="pp-types" role="radiogroup" aria-label="Payment type">
              {types.map((t) => {
                const Icon = t.icon;
                return (
                  <button type="button" key={t.id} className={draft.method === t.id ? "active" : ""} onClick={() => { setDraft({ ...draft, method: t.id }); setError(""); }} aria-pressed={draft.method === t.id}>
                    <Icon size={16} /> {t.label}
                  </button>
                );
              })}
            </div>
          )}
          {draft.method === "card" && (
            <>
              {draft.id
                ? <p className="pp-note">{draft.label} {draft.detail} — to use a different card, add a new one.</p>
                : <label>Card number *<input inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={draft.number} onChange={(e) => setDraft({ ...draft, number: formatCardNumber(e.target.value) })} /></label>}
              <div className="pp-row">
                <label>Expiry *<input inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={draft.expiry} onChange={(e) => setDraft({ ...draft, expiry: formatExpiry(e.target.value) })} /></label>
                <label>Name on card *<input autoComplete="cc-name" value={draft.holder} onChange={(e) => setDraft({ ...draft, holder: e.target.value })} /></label>
              </div>
              <p className="pp-note"><ShieldCheck size={14} /> Demo: test card 4242 4242 4242 4242. Only the last 4 digits are kept — on the live site the card is stored by the payment provider.</p>
            </>
          )}
          {draft.method === "paypal" && <label>PayPal email *<input type="email" value={draft.paypal} onChange={(e) => setDraft({ ...draft, paypal: e.target.value })} /></label>}
          {draft.method === "bank" && (
            <label>Your bank *
              <select value={draft.bank} onChange={(e) => setDraft({ ...draft, bank: e.target.value })}>
                <option value="" disabled>Select your bank</option>
                {ukBanks.map((bank) => <option key={bank}>{bank}</option>)}
              </select>
            </label>
          )}
          {(draft.method === "apple" || draft.method === "google") && <p className="pp-note"><Smartphone size={14} /> You'll confirm each payment with {draft.method === "apple" ? "Face ID / Touch ID" : "your Google wallet"}.</p>}
          {draft.method === "invoice" && <p className="pp-note"><FileText size={14} /> Orders are invoiced to {user.company ?? user.name}, payable within 30 days by bank transfer.</p>}
          <label className="pp-check"><input type="checkbox" checked={draft.makeDefault} onChange={(e) => setDraft({ ...draft, makeDefault: e.target.checked })} /> Use as my default payment</label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="pp-form-actions">
            <button type="submit" className="pp-save">{draft.id ? "Save changes" : "Add payment method"}</button>
            <button type="button" className="pp-cancel" onClick={() => setDraft(null)}>Cancel</button>
          </div>
        </form>
      )}
    </ProfileSection>
  );
}

/** How one-tap orders are fulfilled by default: collect, or deliver to the default address. */
function OneTapPreference() {
  const { user, saved, book } = useStore();
  if (!user) return null;
  const prefs = saved[user.email];
  const { address, payment } = defaultsFor(user.email);
  void book; // re-render when the book changes
  const method: FulfilmentMethod = prefs?.method === "collection" || !address ? "collection" : "delivery";
  const choose = (m: FulfilmentMethod) => actions.setOneTapMethod(m, (m === "collection" ? collectionSlots : deliverySlots)[0]);
  return (
    <ProfileSection icon={<Zap size={18} />} title="One-tap checkout">
      <p className="pp-note">Checkout and the chat assistant use your defaults, so ordering takes one tap.</p>
      <div className="pp-types two">
        <button type="button" className={method === "collection" ? "active" : ""} onClick={() => choose("collection")}><MapPin size={16} /> Collect from HQ</button>
        <button type="button" className={method === "delivery" ? "active" : ""} disabled={!address} onClick={() => choose("delivery")}><Truck size={16} /> Deliver to default address</button>
      </div>
      <p className="pp-summary">
        {method === "delivery" && address ? `Deliver to ${address.label} (${address.line1}, ${address.postcode})` : `Collect from ${contactInfo.hqName}`}
        {" · "}
        {payment ? `${payment.label}${payment.detail ? ` ${payment.detail}` : ""}` : "add a payment method to turn on one-tap"}
      </p>
    </ProfileSection>
  );
}

/** Slide-out "My profile" panel. */
function ProfilePanel({ open, onClose, onLogout }: { open: boolean; onClose: () => void; onLogout: () => void }) {
  const { user } = useStore();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!user) return null;
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside className="profile-panel" role="dialog" aria-label="My profile" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 34 }} data-lenis-prevent>
            <div className="pp-head">
              <span className="pp-avatar">{user.name.charAt(0).toUpperCase()}</span>
              <div>
                <strong>{user.name}</strong>
                <small>{user.type === "business" ? <><Building2 size={13} /> Business account</> : <><UserRound size={13} /> Personal account</>}</small>
              </div>
              <button className="icon-button" onClick={onClose} aria-label="Close profile"><X /></button>
            </div>
            <div className="pp-body">
              <PersonalDetails />
              <SavedAddresses />
              <SavedPayments />
              <OneTapPreference />
              <button className="logout-button pp-logout" onClick={onLogout}><LogOut size={17} /> Log out</button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function AccountPage() {
  const { user, orders } = useStore();
  const [ordersOpen, setOrdersOpen] = useState(false);
  const loggingOut = useRef(false); // logging out goes home, not to the login page
  const [profileOpen, setProfileOpen] = useState(false);
  const logout = () => { loggingOut.current = true; actions.logOut(); window.location.replace("/"); };
  useEffect(() => {
    document.title = "My account · Avellino Gelato";
    if (!user && !loggingOut.current) window.location.replace("/login?next=/account");
  }, [user]);
  if (!user) return null;
  const mine = orders.filter((o) => o.email === user.email);
  return (
    <>
      <Header />
      <main className="inner-page account-page">
        <section className="container account-wrap">
          <div className="account-head">
            <div className="account-title">
              <span className="script">Welcome back</span>
              <h1>{user.name.split(" ")[0]}'s <Stroked>account.</Stroked></h1>
            </div>
            <button className="avatar-button" onClick={() => setProfileOpen(true)} aria-label="Open my profile: personal details, addresses and payment methods" title="My profile">
              <span>{user.name.charAt(0).toUpperCase()}</span>
              <small>My profile</small>
            </button>
          </div>
          <div className="account-grid single">
            <div className="orders-list">
              <WeeklyReminder />
              <WeeklyOrderCard />
              <button className={ordersOpen ? "orders-toggle open" : "orders-toggle"} onClick={() => setOrdersOpen((o) => !o)} aria-expanded={ordersOpen} aria-controls="my-orders">
                <span className="orders-toggle-icon"><Package size={22} /></span>
                <span className="orders-toggle-text">
                  <strong>My orders</strong>
                  <small>{mine.length === 0 ? "No orders yet" : `${mine.length} ${mine.length === 1 ? "order" : "orders"} · ${ordersOpen ? "click to hide" : "click to view"}`}</small>
                </span>
                <ChevronDown className="orders-toggle-chevron" size={22} />
              </button>
              <AnimatePresence initial={false}>
              {ordersOpen && (
              <motion.div id="my-orders" className="orders-panel" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
              {mine.length === 0 ? (
                <div className="checkout-empty small">
                  <ShoppingBag size={36} />
                  <p>No orders yet — your first 5 litre tub is waiting.</p>
                  <a className="button" href="/flavours">Browse flavours <ArrowRight size={18} /></a>
                </div>
              ) : (
                mine.map((order, i) => (
                  <motion.article className="order-card" key={order.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                    <div className="order-card-head">
                      <div><strong>{order.id}</strong><small>Placed {new Date(order.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</small></div>
                      <button className="details-button" onClick={() => actions.reorder(order)}><RotateCcw size={15} /> Reorder</button>
                    </div>
                    <OrderMeta order={order} />
                    <div className="order-thumbs">
                      {order.lines.map((line) => {
                        const f = productInfo(line.slug);
                        return f ? <span key={line.slug}><img src={f.image} alt="" />{line.qty} × {f.name}</span> : null;
                      })}
                    </div>
                  </motion.article>
                ))
              )}
              </motion.div>
              )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>
      <ProfilePanel open={profileOpen} onClose={() => setProfileOpen(false)} onLogout={logout} />
      <Footer />
    </>
  );
}

/* ── B2B wholesale homepage sections ──
   Content below is taken from the live avellinogelato.com site (reviews, Great Taste 2026 awards,
   brand facts and delivery promise). Do not add testimonials, ratings or awards that aren't genuine. */

/** Genuine trade testimonials, as published on avellinogelato.com. */
const tradeReviews = [
  { quote: "Working with Avellino Gelato has been one of the best decisions for our business. Our customers immediately notice the difference, and sales have grown since we added their products to our menu.", name: "Dessert By Akbars", detail: "" },
  { quote: "We've worked with several suppliers, but we are now supplied solely by Avellino Gelato. This gelato ice cream stands out for its authentic taste and texture.", name: "Independent dessert business owner", detail: "Dessert shop, Bradford" },
  { quote: "Once we switched to Avellino Gelato every other ice cream feels ordinary. This is truly one of a kind.", name: "Dessert shop owner", detail: "10+ years in the industry" },
];

/** Great Taste 2026 results. Badge artwork is the official award image already used on the live site. */
const awardAsset = (file: string) => `https://avellinogelato.com/cdn/shop/t/10/assets/${file}`;
const greatTaste = [
  { slug: "alphonso-mango", name: "Alphonso Mango", stars: "2 stars", badge: awardAsset("av-great-taste-2026-2-star.png") },
  { slug: "coconut-raffaello", name: "Coconut Raffaello", stars: "1 star", badge: awardAsset("av-great-taste-2026-1-star.png") },
];

/** Verified delivery promise from the live site. */
const deliveryPromise = "Order before cut-off, receive next working day. UK mainland, fully frozen chain.";

function TrustReviews() {
  return (
    <Reveal className="section hb-reviews">
      <div className="container">
        <SectionTitle eyebrow="WHAT OUR CUSTOMERS SAY" script="What our customers say">
          Trusted by gelato lovers. <Stroked>Loved by businesses.</Stroked>
        </SectionTitle>
        <p className="hb-lead">Discover why customers and food businesses choose Avellino for premium gelato.</p>
        <div className="hb-review-track" role="list">
          {tradeReviews.map((r, i) => (
            <figure role="listitem" className={`hb-review hb-review-${i}`} key={r.name}>
              <span className="hb-quote-mark" aria-hidden="true">“</span>
              <blockquote>{r.quote}</blockquote>
              <figcaption>
                <span className="hb-avatar" aria-hidden="true">{r.name[0]}</span>
                <span><strong>{r.name}</strong>{r.detail && <small>{r.detail}</small>}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function AwardsTrust() {
  const facts = [
    ["4", "Flavour families", IceCreamBowl],
    ["23+", "Flavours", Sparkles],
    ["100%", "Made in house", Milk],
    ["UK", "Next-day frozen delivery", Truck],
  ] as const;
  return (
    <Reveal className="section hb-awards">
      <div className="container">
        <div className="hb-awards-card">
          <div className="hb-awards-copy">
            <span className="hb-kicker">Awards &amp; recognition</span>
            <h2>Great Taste winners <Stroked>2026.</Stroked></h2>
            <p>Two award-winning flavours — won in our first year of trading, in blind tastings by food experts.</p>
          </div>
          <ul className="hb-award-list">
            {greatTaste.map((a, i) => (
              <motion.li key={a.slug} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.12, type: "spring", bounce: 0.35 }}>
                <a href={`/flavours/${a.slug}`}>
                  <img src={a.badge} alt={`Great Taste 2026, ${a.stars}`} width={120} height={120} loading="lazy" />
                  <span><strong>{a.name}</strong><small>Great Taste 2026 · {a.stars}</small></span>
                  <em>Try it <ArrowRight size={14} /></em>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
        <ul className="hb-facts">
          {facts.map(([value, label, Icon]) => (
            <li key={label}>
              <span className="hb-fact-icon"><Icon size={20} /></span>
              <strong><Stroked tone="warm">{value}</Stroked></strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/** Next working day (Mon–Fri) after today, as YYYY-MM-DD. */
function nextWorkingDay() {
  const d = new Date();
  do d.setDate(d.getDate() + 1); while (d.getDay() === 0 || d.getDay() === 6);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * Sample box checkout, laid out like the store's Shopify checkout: contact, delivery, payment on the left,
 * order summary on the right. One £30 box (5 × 500ml tubs), free delivery to any UK postcode.
 * Demo only: no payment is taken and card numbers are never stored (only the last 4 digits).
 */
function SampleCheckoutPage() {
  const { user } = useStore();
  const box = productInfo("sample-box")!;
  const [method, setMethod] = useState<FulfilmentMethod>("delivery");
  const [pay, setPay] = useState<"card" | "klarna" | "apple">("card");
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "", name: user?.name ?? "" });
  const [error, setError] = useState("");
  const [discountMsg, setDiscountMsg] = useState("");
  const [busy, setBusy] = useState("");
  const [summaryOpen, setSummaryOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const expressRef = useRef<"" | "shop" | "google">("");
  const [first = "", ...rest] = (user?.name ?? "").split(" ");
  useEffect(() => {
    document.title = "Checkout · Avellino Gelato";
  }, []);

  const express = (which: "shop" | "google") => {
    expressRef.current = which;
    formRef.current?.requestSubmit();
  };
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const viaExpress = expressRef.current;
    expressRef.current = "";
    const email = get("email");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    let address: DeliveryAddress | undefined;
    if (method === "delivery") {
      const postcode = get("postcode").toUpperCase();
      if (!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/.test(postcode)) return setError("Enter a valid UK postcode.");
      address = { line1: get("address"), line2: get("apartment") || undefined, city: get("city"), postcode };
    }
    let payment: Payment;
    if (viaExpress) {
      payment = { method: viaExpress === "google" ? "google" : "card", label: viaExpress === "google" ? "Google Pay" : "Shop Pay", status: "Paid" };
    } else if (pay === "card") {
      const digits = card.number.replace(/\D/g, "");
      if (digits.length < 13 || digits.length > 19) return setError("Enter a valid card number.");
      if (!/^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/.test(card.expiry)) return setError("Enter the expiry date as MM / YY.");
      if (!/^\d{3,4}$/.test(card.cvc)) return setError("Enter the security code from your card.");
      if (!card.name.trim()) return setError("Enter the name on your card.");
      payment = { method: "card", label: "Credit card", detail: `•••• ${digits.slice(-4)}`, status: "Paid" };
    } else {
      payment = { method: pay === "apple" ? "apple" : "card", label: pay === "apple" ? "Apple Pay" : "Klarna", status: "Paid" };
    }
    setError("");
    setBusy("Processing…");
    setCard((c) => ({ ...c, number: "", cvc: "" }));
    setTimeout(() => {
      const order = actions.placeSampleOrder({
        method,
        date: nextWorkingDay(),
        slot: method === "delivery" ? "Next working day · free delivery" : "Ready from 2 hours after ordering",
        address,
        contact: { name: `${get("first")} ${get("last")}`.trim(), email, phone: "", company: get("company") || undefined },
        payment,
      });
      window.location.href = `/order-confirmation?id=${order.id}`;
    }, 1800);
  };

  const summary = (
    <div className="sc-summary-inner">
      <div className="sc-line">
        <span className="sc-thumb"><img src={box.image} alt="" /><b>1</b></span>
        <span className="sc-line-name"><strong>{box.name}</strong><small>{box.size}</small><small>Flavours chosen by our team</small></span>
        <span className="sc-line-price">{gbp(box.price)}</span>
      </div>
      <div className="sc-discount">
        <input type="text" placeholder="Discount code" aria-label="Discount code" onChange={() => setDiscountMsg("")} />
        <button type="button" onClick={() => setDiscountMsg("Discount codes can't be used on the sample box.")}>Apply</button>
      </div>
      {discountMsg && <p className="sc-note">{discountMsg}</p>}
      <div className="sc-row"><span>Subtotal · 1 item</span><span>{gbp(box.price)}</span></div>
      <div className="sc-row"><span>{method === "delivery" ? "Shipping" : "Pickup"}</span><span className="sc-free">FREE</span></div>
      <div className="sc-row sc-total"><span>Total</span><span><small>GBP</small> {gbp(box.price)}</span></div>
    </div>
  );

  return (
    <div className="sc-page">
      <header className="sc-header">
        <div className="sc-header-inner">
          <Logo />
          <a href="/" aria-label="Back to the shop"><ShoppingBag size={20} /></a>
        </div>
      </header>
      <button type="button" className="sc-summary-toggle" aria-expanded={summaryOpen} onClick={() => setSummaryOpen((o) => !o)}>
        <span>{summaryOpen ? "Hide" : "Show"} order summary <ChevronDown size={16} className={summaryOpen ? "open" : ""} /></span>
        <strong>{gbp(box.price)}</strong>
      </button>
      {summaryOpen && <div className="sc-summary sc-summary-mobile">{summary}</div>}
      <div className="sc-grid">
        <main className="sc-main">
          <form ref={formRef} onSubmit={submit} noValidate={false}>
            <p className="sc-express-label">Express checkout</p>
            <div className="sc-express">
              <button type="button" className="sc-shop" onClick={() => express("shop")}>Shop Pay</button>
              <button type="button" className="sc-gpay" onClick={() => express("google")}><b>G</b> Pay</button>
            </div>
            <div className="sc-or"><span>OR</span></div>

            <h2>Contact</h2>
            <input className="sc-input" name="email" type="email" placeholder="Email" defaultValue={user?.email ?? ""} required autoComplete="email" />
            <label className="sc-check"><input type="checkbox" name="news" /> Email me with news and offers</label>

            <h2>Delivery</h2>
            <div className="sc-toggle" role="radiogroup" aria-label="Delivery method">
              <button type="button" role="radio" aria-checked={method === "delivery"} className={method === "delivery" ? "active" : ""} onClick={() => setMethod("delivery")}><Truck size={16} /> Ship</button>
              <button type="button" role="radio" aria-checked={method === "collection"} className={method === "collection" ? "active" : ""} onClick={() => setMethod("collection")}><MapPin size={16} /> Pickup</button>
            </div>
            <label className="sc-field"><small>Country/Region</small>
              <select name="country" defaultValue="United Kingdom"><option>United Kingdom</option></select>
            </label>
            <div className="sc-two">
              <input className="sc-input" name="first" placeholder="First name" defaultValue={first} required autoComplete="given-name" />
              <input className="sc-input" name="last" placeholder="Last name" defaultValue={rest.join(" ")} required autoComplete="family-name" />
            </div>
            {method === "delivery" ? (
              <>
                <input className="sc-input" name="company" placeholder="Company (optional)" defaultValue={user?.company ?? ""} autoComplete="organization" />
                <input className="sc-input" name="address" placeholder="Address" required autoComplete="address-line1" />
                <input className="sc-input" name="apartment" placeholder="Apartment, suite, etc. (optional)" autoComplete="address-line2" />
                <div className="sc-two">
                  <input className="sc-input" name="city" placeholder="City" required autoComplete="address-level2" />
                  <input className="sc-input" name="postcode" placeholder="Postcode" required autoComplete="postal-code" />
                </div>
                <h3>Shipping method</h3>
                <div className="sc-ship">
                  <span><strong>Free sample box delivery</strong><small>Next working day · any UK postcode · frozen</small></span>
                  <strong>FREE</strong>
                </div>
              </>
            ) : (
              <div className="sc-ship">
                <span><strong>{contactInfo.hqName}</strong><small>{contactInfo.hqLines.join(", ")} · Usually ready in 2 hours</small></span>
                <strong>FREE</strong>
              </div>
            )}

            <h2>Payment</h2>
            <p className="sc-sub">All transactions are secure and encrypted.</p>
            <div className="sc-pay">
              <button type="button" className={pay === "card" ? "active" : ""} onClick={() => setPay("card")}><CreditCard size={20} /> Credit card</button>
              <button type="button" className={pay === "klarna" ? "active" : ""} onClick={() => setPay("klarna")}><span className="sc-klarna">Klarna.</span> Klarna</button>
              <button type="button" className={pay === "apple" ? "active" : ""} onClick={() => setPay("apple")}><Smartphone size={20} /> Apple Pay</button>
            </div>
            {pay === "card" ? (
              <div className="sc-card">
                <input className="sc-input" inputMode="numeric" placeholder="Card number" autoComplete="cc-number" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value.replace(/[^\d ]/g, "").slice(0, 23) })} />
                <div className="sc-two">
                  <input className="sc-input" placeholder="Expiration date (MM / YY)" autoComplete="cc-exp" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value.slice(0, 7) })} />
                  <input className="sc-input" inputMode="numeric" placeholder="Security code" autoComplete="cc-csc" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })} />
                </div>
                <input className="sc-input" placeholder="Name on card" autoComplete="cc-name" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} />
                <label className="sc-check"><input type="checkbox" defaultChecked /> Use shipping address as billing address</label>
              </div>
            ) : (
              <p className="sc-redirect">After clicking "Pay now", you'll be asked to confirm with {pay === "apple" ? "Apple Pay" : "Klarna"}.</p>
            )}
            {error && <p className="sc-error" role="alert">{error}</p>}
            <button type="submit" className="sc-pay-now" disabled={!!busy}>{busy || "Pay now"}</button>
            <p className="sc-demo"><Lock size={13} /> Demo checkout: no payment is taken.</p>
          </form>
        </main>
        <aside className="sc-summary sc-summary-desktop" aria-label="Order summary">{summary}</aside>
      </div>
    </div>
  );
}

/** £30 trial box for prospective trade customers: order in two clicks (this button, then pay at checkout). */
function SampleBoxOffer() {
  // the box is a surprise selection, so show a different mix of scoops on each visit
  // (only these flavours have transparent cut-out photos in public/images/flavours/cutout)
  const preview = useMemo(() => pickFlavours("biscoff", "bubblegum-blue", "chocolate-ferrero", "pistachio", "raspberry-ripple", "salted-caramel", "strawberry").sort(() => Math.random() - 0.5).slice(0, 5), []);
  // click 1 of 2: straight to the sample box checkout (click 2 is "Pay now")
  const order = () => {
    window.location.href = "/sample-checkout";
  };
  return (
    <Reveal className="section hb-sample">
      <div className="container" id="sample-box">
        <div className="hb-sample-card">
          <div className="hb-sample-visual" aria-hidden="true">
            <div className="hb-sample-box">
              {preview.map((f, i) => (
                <motion.img key={f.slug} className={`hb-sample-scoop s-${i}`} src={img(`flavours/cutout/${f.slug}.png`)} alt="" initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.08, type: "spring", bounce: 0.45 }} />
              ))}
              <span className="hb-sample-lid">5 surprise flavours</span>
            </div>
          </div>
          <div className="hb-sample-copy">
            <span className="hb-kicker">New to Avellino?</span>
            <h2>Try before <Stroked>you stock.</Stroked></h2>
            <p>Order a sample box and taste 5 of our flavours with your team before you place your first wholesale order.</p>
            <ul className="hb-sample-points">
              <li><Check size={18} /> 5 × 500ml sample tubs, flavours chosen by our team</li>
              <li><Check size={18} /> A mix from our 23+ handcrafted flavours</li>
              <li><Check size={18} /> Free delivery to any UK postcode</li>
            </ul>
            <div className="hb-sample-buy">
              <strong className="hb-sample-price">{gbp(priceOf("sample-box"))}</strong>
              <button type="button" className="button hb-sample-button" onClick={order}>Order sample box <ArrowRight size={18} /></button>
            </div>
            <small className="hb-sample-note">One box per business · You'll go straight to secure checkout.</small>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function WholesaleIntro() {
  const venues = [[Coffee, "Cafés & coffee shops"], [UtensilsCrossed, "Restaurants"], [Hotel, "Hotels & hospitality"], [Store, "Dessert parlours"], [IceCreamBowl, "Ice cream shops"], [PartyPopper, "Caterers"]] as const;
  return (
    <section className="section hb-intro wave-top" id="wholesale" aria-labelledby="hb-intro-title">
      <div className="container hb-intro-grid">
        <motion.div className="hb-intro-photo" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}>
          <img src={photos.parlour} alt="A bright gelato counter in a café" loading="lazy" />
          <span className="hb-intro-tag"><BadgeCheck size={18} /> 100% of our gelato is made in house</span>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
          <span className="script">Wholesale</span>
          <h2 id="hb-intro-title">Bring premium gelato to <Stroked>your business.</Stroked></h2>
          <p>From independent cafés to restaurants and hospitality venues, Avellino helps businesses serve exceptional gelato with a premium range of handcrafted flavours.</p>
          <ul className="hb-venues">
            {venues.map(([Icon, label]) => <li key={label}><Icon size={18} /> {label}</li>)}
          </ul>
          <div className="hero-buttons">
            <a className="button" href="/sell-our-gelato#trade-form">Become a stockist <ArrowRight size={18} /></a>
            <a className="button button-outline" href="/flavours">Explore our range</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WholesaleBenefits() {
  const benefits = [
    [Sparkles, "Premium quality", "Handcrafted gelato made with fresh milk and double cream, with a focus on quality ingredients and flavour."],
    [IceCreamBowl, "A flavour for every menu", "23+ flavours across fruity, chocolate & nutty, cookies & treats and creamy classics — for cafés, restaurants and dessert menus."],
    [Headset, "Business partnership", "A wholesale-focused experience that helps you discover the right products for your customers."],
    [Truck, "UK delivery", "Next-day frozen delivery across the UK mainland, kept in a fully frozen chain."],
  ] as const;
  return (
    <Reveal className="section hb-benefits">
      <div className="container">
        <SectionTitle eyebrow="WHY BUSINESSES CHOOSE US" script="Why businesses choose us">
          Why cafés &amp; restaurants <Stroked>choose Avellino.</Stroked>
        </SectionTitle>
        <div className="hb-benefit-grid">
          {benefits.map(([Icon, title, text], i) => (
            <motion.article className="hb-benefit" key={title} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: i * 0.08, duration: 0.5 }}>
              <span className="hb-benefit-icon"><Icon size={24} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
        <div className="hb-delivery">
          <span className="hb-delivery-icon"><Truck size={26} /></span>
          <div>
            <strong>Questions about delivery or supply?</strong>
            <span>{deliveryPromise} Call our team to talk it through.</span>
          </div>
          <a className="button button-cream" href={contactInfo.phoneHref}><Phone size={17} /> {contactInfo.phone}</a>
        </div>
      </div>
    </Reveal>
  );
}

function WholesaleCta() {
  return (
    <Reveal className="section hb-cta">
      <div className="container">
        <div className="hb-cta-card">
          <img className="hb-cta-scoop hb-cta-scoop-a" src={img("flavours/cutout/pistachio.png")} alt="" loading="lazy" />
          <img className="hb-cta-scoop hb-cta-scoop-b" src={img("flavours/cutout/raspberry-ripple.png")} alt="" loading="lazy" />
          <span className="hb-kicker">Trade &amp; wholesale</span>
          <h2>Looking for a premium gelato supplier?</h2>
          <p>Partner with Avellino Gelato and discover a premium range of flavours for your café, restaurant or hospitality business.</p>
          <div className="hero-buttons">
            <a className="button button-cream" href="/sell-our-gelato#trade-form">Become a stockist <ArrowRight size={18} /></a>
            <a className="button hb-button-ghost" href="/contact">Contact our team</a>
          </div>
          <a className="hb-cta-phone" href={contactInfo.phoneHref}><Phone size={16} /> Enquire now: {contactInfo.phone}</a>
        </div>
      </div>
    </Reveal>
  );
}

function SimplePage({ type }: { type: "about" | "contact" }) {
  const content = {
    about: ["Our Story", "Pure, delicious and made to be remembered."],
    contact: ["Come say hello", "Visit Avellino Gelato HQ in Leeds, give us a call or drop us a sweet note."],
  }[type];
  return (
    <>
      <Header />
      <main className="inner-page">
        <section className="page-hero"><span>AVELLINO GELATO</span><h1>{content[0]}</h1><p>{content[1]}</p></section>
        {type === "about" && <OurStory />}
        {type === "contact" && <div className="contact-page-body wave-top"><ContactNewsletter /></div>}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const reduced = useReducedMotion();
  const path = window.location.pathname;

  useEffect(() => {
    if (!reduced) {
      const lenis = new Lenis({ duration: 1.05 });
      let frame = 0;
      const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
      frame = requestAnimationFrame(raf);
      return () => { cancelAnimationFrame(frame); lenis.destroy(); };
    }
  }, [reduced]);
  useEffect(() => { const timer = setTimeout(() => setLoaded(true), reduced ? 0 : 950); return () => clearTimeout(timer); }, [reduced]);

  const page = path.startsWith("/about") ? "about" : path.startsWith("/contact") ? "contact" : null;
  // storefront pages share the site header and footer; /products and /collections match Shopify's own addresses
  const product = /^\/(?:flavours|products)\/([^/]+)/.exec(path)?.[1];
  const storefront = /^\/(quick-order|bulk-order)\b/.test(path) ? <QuickOrderPage /> : path.startsWith("/cart") ? <CartPage /> : path.startsWith("/wishlist") ? <WishlistPage /> : /^\/(flavours|shop|products|collections)\b/.test(path) ? <ShopPage /> : null;
  if (path.startsWith("/sell-our-gelato") || path.startsWith("/outlets")) return <WholesalePage />;
  if (path.startsWith("/login")) return <LoginPage />;
  if (path.startsWith("/sample-checkout")) return <SampleCheckoutPage />;
  if (path.startsWith("/checkout")) return <CheckoutPage />;
  if (path.startsWith("/order-confirmation")) return <OrderConfirmationPage />;
  if (path.startsWith("/account")) return <AccountPage />;
  if (path.startsWith("/tub-labels")) return <TubLabelsPage />;
  if (path.startsWith("/reorder/")) return <ReorderApprovalPage orderId={path.split("/")[2] ?? ""} />;
  if (path.startsWith("/suggested-order")) return <ReorderApprovalPage suggested />;
  if (path.startsWith("/tub/")) return <TubOrderPage slug={path.split("/")[2] ?? ""} />;
  if (path.startsWith("/track")) return <TrackPage />;
  if (product) return <FlavourDetailPage slug={product} />;
  if (storefront) return <><Header />{storefront}<Footer /></>;
  if (page) return <SimplePage type={page} />;

  return (
    <>
      <AnimatePresence>{!loaded && <motion.div className="intro" exit={{ opacity: 0 }}><motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}><Logo /><span /></motion.div></motion.div>}</AnimatePresence>
      <Header />
      <main>
        <Hero ready={loaded} />
        <Marquee />
        <TrustReviews />
        <AwardsTrust />
        <SampleBoxOffer />
        <WholesaleIntro />
        <WholesaleBenefits />
        <Categories />
        <Bestsellers />
        <Indulgence />
        <WholesaleCta />
      </main>
      <Footer />
    </>
  );
}

function WhatsAppIcon({ size = 30 }: { size?: number }) {
  return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
  );
}
