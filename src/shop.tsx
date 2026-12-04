/** Storefront pieces: shop page, search, product cards, wishlist, basket page, discounts, reviews, order timeline. */
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BadgePercent, Check, ChevronRight, Heart, Minus, Package, Plus, Repeat, Search, ShoppingBag, SlidersHorizontal, Star, Store, Tag, Trash2, Truck, X } from "lucide-react";
import { fl, flavourDetails, flavourFamilies, flavourList, pickFlavours } from "./catalog";
import type { Flavour, FlavourFamily } from "./catalog";
import { actions, cartTotals, DELIVERY, DISCOUNTS, gbp, orderStatuses, TUB, useStore } from "./store";
import type { Order } from "./store";
import { Stroked } from "./ui";

const bySlug = (slug: string) => flavourList.find((f) => f.slug === slug);
const bySlugs = (slugs: string[]) => slugs.map(bySlug).filter((f): f is Flavour => !!f);
const popular = pickFlavours("pistachio", "biscoff", "salted-caramel", "chocolate-ferrero", "alphonso-mango", "raspberry-ripple");

/* ── small shared pieces ── */

export function Breadcrumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {trail.map((step, i) => (
        <span key={step.label}>
          {i > 0 && <ChevronRight size={14} />}
          {step.href ? <a href={step.href}>{step.label}</a> : <b aria-current="page">{step.label}</b>}
        </span>
      ))}
    </nav>
  );
}

export function WishButton({ slug, label = false }: { slug: string; label?: boolean }) {
  const { wishlist } = useStore();
  const on = wishlist.includes(slug);
  const name = bySlug(slug)?.name ?? "this flavour";
  return (
    <button type="button" className={`wish-button${on ? " on" : ""}${label ? " labelled" : ""}`} aria-pressed={on} aria-label={on ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`} onClick={() => actions.toggleWish(slug)}>
      <Heart size={19} fill={on ? "currentColor" : "none"} />
      {label && (on ? "Saved" : "Save")}
    </button>
  );
}

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={size} fill={n <= Math.round(value) ? "currentColor" : "none"} />)}
    </span>
  );
}

/** Average rating for a flavour. Shows nothing until a customer has reviewed it. */
export function Rating({ slug }: { slug: string }) {
  const mine = useStore().reviews.filter((r) => r.slug === slug);
  if (mine.length === 0) return null;
  const average = mine.reduce((sum, r) => sum + r.rating, 0) / mine.length;
  return <span className="rating"><Stars value={average} size={14} /> {average.toFixed(1)} ({mine.length})</span>;
}

export function ProductCard({ flavour: f }: { flavour: Flavour }) {
  return (
    <article className="shop-card">
      <div className="shop-card-media" style={{ background: `color-mix(in srgb, ${f.colour} 32%, #fff)` }}>
        {f.badge && <span className="shop-badge">{f.badge}</span>}
        <WishButton slug={f.slug} />
        <a href={`/flavours/${f.slug}`} tabIndex={-1} aria-hidden="true"><img src={fl(f.slug)} alt="" loading="lazy" /></a>
      </div>
      <div className="shop-card-body">
        <small>{f.family}</small>
        <h3><a href={`/flavours/${f.slug}`}>{f.name}</a></h3>
        <Rating slug={f.slug} />
        <p className="shop-price"><strong>{gbp(TUB.price)}</strong> <span>{TUB.litres}L tub</span></p>
        <button type="button" className="shop-add" onClick={() => actions.addTub(f.slug)} aria-label={`Add ${f.name} to basket`}><ShoppingBag size={17} /> Add to basket</button>
      </div>
    </article>
  );
}

export function ProductRow({ title, flavours }: { title: string; flavours: Flavour[] }) {
  if (flavours.length === 0) return null;
  return (
    <section className="product-row">
      <h2>{title}</h2>
      <div className="product-row-grid">{flavours.slice(0, 4).map((f) => <ProductCard key={f.slug} flavour={f} />)}</div>
    </section>
  );
}

/* ── shop (collection) page ── */

const tastes = [
  { id: "creamy", label: "Extra creamy", test: (f: Flavour) => f.meters[0] >= 84 },
  { id: "sweet", label: "Sweet tooth", test: (f: Flavour) => f.meters[1] >= 78 },
  { id: "light", label: "Less sweet", test: (f: Flavour) => f.meters[1] <= 70 },
  { id: "crunchy", label: "With crunch", test: (f: Flavour) => f.meters[2] >= 30 },
];
const sorts: Record<string, { label: string; compare?: (a: Flavour, b: Flavour) => number }> = {
  featured: { label: "Featured", compare: (a, b) => Number(!!b.badge) - Number(!!a.badge) },
  az: { label: "Name, A–Z", compare: (a, b) => a.name.localeCompare(b.name) },
  za: { label: "Name, Z–A", compare: (a, b) => b.name.localeCompare(a.name) },
  creamy: { label: "Creamiest first", compare: (a, b) => b.meters[0] - a.meters[0] },
  sweet: { label: "Sweetest first", compare: (a, b) => b.meters[1] - a.meters[1] },
};
const matches = (f: Flavour, q: string) => `${f.name} ${f.family} ${f.note} ${flavourDetails[f.slug]?.description ?? ""}`.toLowerCase().includes(q.trim().toLowerCase());

export function ShopPage() {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const [families, setFamilies] = useState<FlavourFamily[]>(() => flavourFamilies.filter((c) => c.toLowerCase() === params.get("category")?.toLowerCase()));
  const [taste, setTaste] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  useEffect(() => {
    document.title = "Shop all gelato · Avellino Gelato";
  }, []);
  useEffect(() => {
    const url = new URL(window.location.href);
    if (families.length === 1) url.searchParams.set("category", families[0]);
    else url.searchParams.delete("category");
    if (query.trim()) url.searchParams.set("q", query.trim());
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }, [families, query]);

  const allTags = [...new Set(flavourList.flatMap((f) => f.badge ?? []))];
  const flip = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  const shown = flavourList
    .filter((f) => (families.length === 0 || families.includes(f.family)) && (taste.length === 0 || tastes.some((t) => taste.includes(t.id) && t.test(f))) && (tags.length === 0 || tags.includes(f.badge ?? "")) && matches(f, query))
    .sort(sorts[sort].compare);
  const active = families.length + taste.length + tags.length + (query.trim() ? 1 : 0);
  const clear = () => { setFamilies([]); setTaste([]); setTags([]); setQuery(""); };
  const box = (label: string, checked: boolean, onChange: () => void, count: number) => (
    <label key={label}><input type="checkbox" checked={checked} onChange={onChange} /> {label} <small>{count}</small></label>
  );

  return (
    <main className="inner-page shop-page">
      <div className="container">
        <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Shop", href: families.length === 1 ? "/flavours" : undefined }, ...(families.length === 1 ? [{ label: families[0] }] : [])]} />
        <div className="shop-head">
          <h1>{families.length === 1 ? families[0] : <>Shop all <Stroked>gelato.</Stroked></>}</h1>
          <p>{flavourList.length} flavours, each in a {TUB.litres} litre tub of about {TUB.scoops} scoops.</p>
        </div>
        <div className="shop-layout">
          <aside className={filtersOpen ? "shop-filters open" : "shop-filters"} id="shop-filters" aria-label="Filters">
            <label className="shop-search"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search in shop" aria-label="Search in shop" /></label>
            <fieldset><legend>Category</legend>{flavourFamilies.map((c) => box(c, families.includes(c), () => setFamilies(flip(families, c)), flavourList.filter((f) => f.family === c).length))}</fieldset>
            <fieldset><legend>Taste</legend>{tastes.map((t) => box(t.label, taste.includes(t.id), () => setTaste(flip(taste, t.id)), flavourList.filter(t.test).length))}</fieldset>
            <fieldset><legend>Highlights</legend>{allTags.map((t) => box(t, tags.includes(t), () => setTags(flip(tags, t)), flavourList.filter((f) => f.badge === t).length))}</fieldset>
          </aside>
          <div className="shop-results">
            <div className="shop-toolbar">
              <button type="button" className="shop-filter-button" onClick={() => setFiltersOpen(!filtersOpen)} aria-expanded={filtersOpen} aria-controls="shop-filters"><SlidersHorizontal size={17} /> Filters{active > 0 && ` (${active})`}</button>
              <span role="status">{shown.length} {shown.length === 1 ? "product" : "products"}</span>
              {active > 0 && <button type="button" className="text-button" onClick={clear}>Clear all</button>}
              <label className="shop-sort">Sort by
                <select value={sort} onChange={(e) => setSort(e.target.value)}>{Object.entries(sorts).map(([id, s]) => <option key={id} value={id}>{s.label}</option>)}</select>
              </label>
            </div>
            {shown.length > 0
              ? <div className="shop-grid">{shown.map((f) => <ProductCard key={f.slug} flavour={f} />)}</div>
              : <div className="checkout-empty"><Search size={38} /><h2>No flavours match</h2><p>Try removing a filter or searching for something else.</p><button type="button" className="button" onClick={clear}>Clear filters</button></div>}
          </div>
        </div>
      </div>
    </main>
  );
}

/* ── search overlay ── */

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const typed = q.trim().length > 0;
  const found = typed ? flavourList.filter((f) => matches(f, q)) : popular;
  return (
    <>
      <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div className="search-panel" role="dialog" aria-label="Search the shop" initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ type: "spring", stiffness: 320, damping: 36 }} data-lenis-prevent>
        <form className="search-bar container" action="/flavours">
          <Search size={22} />
          <input ref={input} name="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search flavours, e.g. mango" aria-label="Search flavours" autoComplete="off" />
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close search"><X /></button>
        </form>
        <div className="container search-results">
          <p role="status">{typed ? `${found.length} ${found.length === 1 ? "result" : "results"} for “${q.trim()}”` : "Popular flavours"}</p>
          <ul>
            {found.slice(0, 6).map((f) => (
              <li key={f.slug}><a href={`/flavours/${f.slug}`}><img src={fl(f.slug)} alt="" /><span><strong>{f.name}</strong><small>{f.family} · {gbp(TUB.price)}</small></span></a></li>
            ))}
          </ul>
          {found.length > 6 && <a className="details-button" href={`/flavours?q=${encodeURIComponent(q.trim())}`}>See all {found.length} results <ArrowRight size={15} /></a>}
        </div>
      </motion.div>
    </>
  );
}

/* ── product page: buying options, reviews, recommendations ── */

export function BuyBox({ flavour }: { flavour: Flavour }) {
  const { weeklyBasket } = useStore();
  const [qty, setQty] = useState(1);
  const [weekly, setWeekly] = useState(weeklyBasket);
  const add = () => {
    actions.setWeeklyBasket(weekly);
    actions.addTub(flavour.slug, qty);
    setQty(1);
  };
  return (
    <div className="buy-box">
      <div className="buy-price"><strong>{gbp(TUB.price)}</strong><span>{TUB.litres} litre tub · about {TUB.scoops} scoops<br />VAT included · demo price</span></div>
      <div className="buy-options" role="radiogroup" aria-label="Purchase options">
        <label className={weekly ? "" : "active"}><input type="radio" name="purchase" checked={!weekly} onChange={() => setWeekly(false)} /><Package size={18} /><span><strong>One-time order</strong></span></label>
        <label className={weekly ? "active" : ""}><input type="radio" name="purchase" checked={weekly} onChange={() => setWeekly(true)} /><Repeat size={18} /><span><strong>Repeat weekly</strong><small>Your whole basket repeats. Pick the day at checkout; skip or cancel any time.</small></span></label>
      </div>
      <div className="buy-actions">
        <div className="qty-stepper" role="group" aria-label="Number of tubs">
          <button type="button" onClick={() => setQty((n) => Math.max(1, n - 1))} aria-label="One fewer tub"><Minus size={16} /></button>
          <span>{qty}</span>
          <button type="button" onClick={() => setQty((n) => Math.min(99, n + 1))} aria-label="One more tub"><Plus size={16} /></button>
        </div>
        <button type="button" className="button buy-add" onClick={add}>Add to basket · {gbp(qty * TUB.price)}</button>
        <WishButton slug={flavour.slug} label />
      </div>
      <button type="button" className="button full" onClick={() => { add(); actions.openCart(false); window.location.href = "/checkout"; }}>Buy it now</button>
      <ul className="buy-facts">
        <li><Store size={17} /> Free collection from our Leeds HQ, no minimum</li>
        <li><Truck size={17} /> Free delivery to Leeds (LS) postcodes on {DELIVERY.minTubs}+ tubs</li>
      </ul>
    </div>
  );
}

export function Reviews({ slug, name }: { slug: string; name: string }) {
  const { reviews, user } = useStore();
  const mine = reviews.filter((r) => r.slug === slug);
  const [writing, setWriting] = useState(false);
  const [rating, setRating] = useState(0);
  const [error, setError] = useState("");
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!rating) return setError("Please choose a star rating.");
    actions.addReview({ slug, rating, name: String(data.get("name")).trim(), text: String(data.get("text")).trim() });
    setWriting(false);
    setRating(0);
    setError("");
  };
  return (
    <section className="reviews" id="reviews">
      <div className="reviews-head">
        <div><h2>Customer reviews</h2>{mine.length > 0 ? <Rating slug={slug} /> : <p>No reviews yet. Be the first to review {name}.</p>}</div>
        <button type="button" className="button button-outline" onClick={() => setWriting(!writing)} aria-expanded={writing}>{writing ? "Cancel" : "Write a review"}</button>
      </div>
      {writing && (
        <form className="review-form" onSubmit={submit}>
          <div className="star-input" role="radiogroup" aria-label="Your rating">
            {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} role="radio" aria-checked={rating === n} aria-label={`${n} ${n === 1 ? "star" : "stars"}`} onClick={() => setRating(n)}><Star size={28} fill={n <= rating ? "currentColor" : "none"} /></button>)}
          </div>
          <label>Your name<input name="name" required defaultValue={user?.name} /></label>
          <label>Your review<textarea name="text" required rows={4} /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button" type="submit">Post review</button>
        </form>
      )}
      <ul>
        {mine.map((r) => (
          <li key={r.id}>
            <Stars value={r.rating} />
            <p>{r.text}</p>
            <small><strong>{r.name}</strong>{r.verified && <em><Check size={12} /> Verified buyer</em>} {new Date(r.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RecentlyViewed({ except }: { except: string }) {
  return <ProductRow title="Recently viewed" flavours={bySlugs(useStore().viewed.filter((s) => s !== except))} />;
}

/* ── wishlist ── */

export function WishlistPage() {
  const saved = bySlugs(useStore().wishlist);
  useEffect(() => {
    document.title = "Wishlist · Avellino Gelato";
  }, []);
  return (
    <main className="inner-page shop-page">
      <div className="container">
        <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
        <div className="shop-head"><h1>Your <Stroked>wishlist.</Stroked></h1></div>
        {saved.length > 0
          ? <div className="shop-grid wide">{saved.map((f) => <ProductCard key={f.slug} flavour={f} />)}</div>
          : <div className="checkout-empty"><Heart size={40} /><h2>Nothing saved yet</h2><p>Tap the heart on any flavour to keep it here.</p><a className="button" href="/flavours">Shop all gelato <ArrowRight size={18} /></a></div>}
      </div>
    </main>
  );
}

/* ── basket ── */

/** How far the basket is from the free local delivery minimum. */
export function DeliveryProgress({ tubs }: { tubs: number }) {
  const left = Math.max(0, DELIVERY.minTubs - tubs);
  return (
    <div className="delivery-progress">
      <p><Truck size={17} /> {left > 0 ? <span>Add <strong>{left} more {left === 1 ? "tub" : "tubs"}</strong> for free Leeds delivery</span> : <span><strong>You qualify for free Leeds delivery</strong></span>}</p>
      <div role="progressbar" aria-label="Tubs towards free delivery" aria-valuemin={0} aria-valuemax={DELIVERY.minTubs} aria-valuenow={Math.min(tubs, DELIVERY.minTubs)}><i style={{ width: `${Math.min(100, (tubs / DELIVERY.minTubs) * 100)}%` }} /></div>
    </div>
  );
}

/** Discount code field. Not a <form>, so it can sit inside the checkout form. */
export function DiscountBox() {
  const { discountCode, cart } = useStore();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const apply = () => {
    const problem = actions.applyDiscount(code);
    setError(problem ?? "");
    if (!problem) setCode("");
  };
  if (discountCode) {
    const active = cartTotals(cart, "collection", discountCode).discount > 0;
    return (
      <div className="discount-applied">
        <span><Tag size={15} /> <strong>{discountCode}</strong> {active ? DISCOUNTS[discountCode]?.label : `needs ${DISCOUNTS[discountCode]?.minTubs} tubs`}</span>
        <button type="button" onClick={actions.removeDiscount} aria-label={`Remove discount ${discountCode}`}><X size={16} /></button>
      </div>
    );
  }
  return (
    <div className="discount-box">
      <div>
        <input value={code} onChange={(e) => { setCode(e.target.value); setError(""); }} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); apply(); } }} placeholder="Discount code" aria-label="Discount code" autoComplete="off" />
        <button type="button" onClick={apply} disabled={!code.trim()}>Apply</button>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <small><BadgePercent size={14} /> Demo codes: {Object.keys(DISCOUNTS).join(", ")}</small>
    </div>
  );
}

export function CartPage() {
  const { cart, discountCode, weeklyBasket } = useStore();
  const totals = cartTotals(cart, "collection", discountCode);
  useEffect(() => {
    document.title = "Your basket · Avellino Gelato";
  }, []);
  const suggestions = popular.filter((f) => !cart.some((l) => l.slug === f.slug));
  return (
    <main className="inner-page shop-page">
      <div className="container">
        <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Basket" }]} />
        <div className="shop-head"><h1>Your <Stroked>basket.</Stroked></h1></div>
        {cart.length === 0 ? (
          <div className="checkout-empty"><ShoppingBag size={42} /><h2>Your basket is empty</h2><a className="button" href="/flavours">Shop all gelato <ArrowRight size={18} /></a></div>
        ) : (
          <div className="cart-layout">
            <ul className="cart-lines">
              <AnimatePresence initial={false}>
                {cart.map((line) => {
                  const f = bySlug(line.slug);
                  return f && (
                    <motion.li key={f.slug} layout exit={{ opacity: 0, x: 40 }}>
                      <a href={`/flavours/${f.slug}`}><img src={fl(f.slug)} alt="" /></a>
                      <div className="cart-line-info"><a href={`/flavours/${f.slug}`}>{f.name}</a><small>{TUB.litres}L tub · {gbp(TUB.price)} each</small></div>
                      <div className="qty-stepper small">
                        <button type="button" onClick={() => actions.setQty(f.slug, line.qty - 1)} aria-label={`One fewer ${f.name} tub`}><Minus size={14} /></button>
                        <span>{line.qty}</span>
                        <button type="button" onClick={() => actions.setQty(f.slug, line.qty + 1)} aria-label={`One more ${f.name} tub`}><Plus size={14} /></button>
                      </div>
                      <strong>{gbp(line.qty * TUB.price)}</strong>
                      <button type="button" className="line-remove" onClick={() => actions.remove(f.slug)} aria-label={`Remove ${f.name}`}><Trash2 size={17} /></button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
            <aside className="cart-summary">
              <h2>Summary</h2>
              <DeliveryProgress tubs={totals.tubs} />
              <DiscountBox />
              <label className="cart-weekly"><input type="checkbox" checked={weeklyBasket} onChange={(e) => actions.setWeeklyBasket(e.target.checked)} /> Repeat this basket weekly</label>
              <div className="summary-row"><span>Subtotal</span><span>{gbp(totals.subtotal)}</span></div>
              {totals.discount > 0 && <div className="summary-row saving"><span>Discount</span><span>−{gbp(totals.discount)}</span></div>}
              <div className="summary-row total"><span>Total</span><strong>{gbp(totals.total)}</strong></div>
              <a className="button full" href="/checkout">Checkout <ArrowRight size={18} /></a>
              <a className="cart-continue" href="/flavours">Continue shopping</a>
            </aside>
          </div>
        )}
        <ProductRow title="You may also like" flavours={suggestions} />
      </div>
    </main>
  );
}

/* ── order progress ── */

export function OrderTimeline({ order }: { order: Order }) {
  const at = orderStatuses.indexOf(order.status);
  const labels = ["Order received", "Being prepared", order.method === "delivery" ? "Out for delivery" : "Ready to collect", order.method === "delivery" ? "Delivered" : "Collected"];
  return (
    <ol className="timeline">
      {labels.map((label, i) => <li key={label} className={i <= at ? "done" : ""} aria-current={i === at ? "step" : undefined}><i>{i <= at ? <Check size={15} /> : i + 1}</i>{label}</li>)}
    </ol>
  );
}
