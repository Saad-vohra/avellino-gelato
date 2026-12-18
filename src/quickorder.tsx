import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, RotateCcw, Search, ShoppingBag, Truck, X } from "lucide-react";
import { extraGroups, extraProducts, extraThumb, fl, flavourList } from "./catalog";
import { actions, DELIVERY, gbp, tubCount, TUB, useStore } from "./store";
import "./quickorder.css";

/**
 * Quick Order / bulk order sheet for trade buyers: every product on one page,
 * set quantities down the list, then add the lot to the basket in one click.
 */

type Row = { slug: string; name: string; size: string; price: number; image: string; group: string };

const GELATO = "Gelato";
const rows: Row[] = [
  // all gelato flavours together first, then cakes, sauces and packaging in their own groups
  ...flavourList.map((f) => ({ slug: f.slug, name: f.name, size: `${TUB.litres}L tub`, price: TUB.price, image: fl(f.slug), group: GELATO })),
  ...extraProducts.map((p) => ({ slug: p.slug, name: p.name, size: p.size, price: p.price, image: extraThumb(p.shape, p.colour), group: p.group })),
];
const groups = [GELATO, ...extraGroups];

function Stepper({ name, qty, onChange, onStep }: { name: string; qty: number; onChange: (n: number) => void; onStep: (delta: number) => void }) {
  return (
    <div className={qty > 0 ? "qo-stepper on" : "qo-stepper"}>
      <button type="button" onClick={() => onStep(-1)} disabled={qty === 0} aria-label={`One fewer ${name}`}><Minus size={15} /></button>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        max={99}
        value={qty}
        onFocus={(e) => e.target.select()}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        aria-label={`Quantity of ${name}`}
      />
      <button type="button" onClick={() => onStep(1)} aria-label={`One more ${name}`}><Plus size={15} /></button>
    </div>
  );
}

export default function QuickOrderPage() {
  const { cart, user, orders } = useStore();
  const [qty, setQty] = useState<Record<string, number>>({});
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("All");
  const [added, setAdded] = useState<string | null>(null);

  const clamp = (n: number) => Math.max(0, Math.min(99, Math.round(n)));
  const set = (slug: string, n: number) => setQty((q) => ({ ...q, [slug]: clamp(n) }));
  const step = (slug: string, delta: number) => setQty((q) => ({ ...q, [slug]: clamp((q[slug] ?? 0) + delta) }));

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return rows.filter((r) => (group === "All" || r.group === group) && (!term || `${r.name} ${r.size} ${r.group}`.toLowerCase().includes(term)));
  }, [query, group]);

  const selected = rows.filter((r) => (qty[r.slug] ?? 0) > 0);
  const items = selected.reduce((s, r) => s + qty[r.slug], 0);
  const total = selected.reduce((s, r) => s + qty[r.slug] * r.price, 0);
  const tubsSelected = selected.filter((r) => r.group === GELATO).reduce((s, r) => s + qty[r.slug], 0);
  const tubsAfter = tubCount(cart) + tubsSelected;
  const toFree = Math.max(0, DELIVERY.minTubs - tubsAfter);

  const lastOrder = user ? orders.filter((o) => o.email === user.email).sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0] : undefined;

  const addAll = () => {
    if (!selected.length) return;
    actions.addMany(selected.map((r) => ({ slug: r.slug, qty: qty[r.slug] })));
    setAdded(`${items} ${items === 1 ? "item" : "items"} added`);
    setQty({});
    setTimeout(() => setAdded(null), 3500);
  };
  const addOne = (r: Row) => {
    const n = qty[r.slug] || 1;
    actions.addMany([{ slug: r.slug, qty: n }]);
    setQty((q) => ({ ...q, [r.slug]: 0 }));
  };
  const fillFromLastOrder = () => {
    if (!lastOrder) return;
    setGroup("All");
    setQuery("");
    setQty(Object.fromEntries(lastOrder.lines.map((l) => [l.slug, l.qty])));
  };

  return (
    <main className="inner-page qo-page">
      <div className="container">
        <header className="qo-head">
          <h1>Quick Order</h1>
          <p>Set quantities, then add everything to your cart in one tap.</p>
        </header>

        <div className="qo-tools">
          <label className="qo-search">
            <Search size={17} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search…" aria-label="Search products" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={15} /></button>}
          </label>
          <div className="qo-chips" role="group" aria-label="Filter by category">
            {["All", ...groups].map((g) => (
              <button type="button" key={g} className={group === g ? "active" : ""} onClick={() => setGroup(g)}>
                {g === "Sauces & Toppings" ? "Sauces" : g === "Gelato Cakes" ? "Cakes" : g}
              </button>
            ))}
          </div>
          {lastOrder && (
            <button type="button" className="qo-reorder" onClick={fillFromLastOrder}>
              <RotateCcw size={16} /> Repeat last order
            </button>
          )}
        </div>

        <div className="qo-table" role="table" aria-label="Quick order sheet">
          <div className="qo-row qo-header" role="row">
            <span role="columnheader" className="qo-c-img"><span className="sr-only">Picture</span></span>
            <span role="columnheader">Product &amp; size</span>
            <span role="columnheader" className="qo-c-price">Unit / case price</span>
            <span role="columnheader" className="qo-c-qty">Quantity</span>
            <span role="columnheader" className="qo-c-total">Line total</span>
            <span role="columnheader" className="qo-c-add"><span className="sr-only">Add</span></span>
          </div>

          {groups.map((g) => {
            const list = visible.filter((r) => r.group === g);
            if (!list.length) return null;
            return (
              <div role="rowgroup" key={g}>
                <div className="qo-group" role="row">
                  <span role="cell">{g}</span>
                </div>
                {list.map((r) => {
                  const n = qty[r.slug] ?? 0;
                  return (
                    <div className={n > 0 ? "qo-row selected" : "qo-row"} role="row" key={r.slug}>
                      <span role="cell" className="qo-c-img"><img src={r.image} alt="" loading="lazy" /></span>
                      <span role="cell" className="qo-c-name">
                        <strong>{r.name}</strong>
                        <small>{r.size}<span className="qo-m-price"> · {gbp(r.price)}</span></small>
                        {n > 0 && <em className="qo-m-total">{gbp(n * r.price)}</em>}
                      </span>
                      <span role="cell" className="qo-c-price">{gbp(r.price)}</span>
                      <span role="cell" className="qo-c-qty"><Stepper name={r.name} qty={n} onChange={(v) => set(r.slug, v)} onStep={(d) => step(r.slug, d)} /></span>
                      <span role="cell" className="qo-c-total">{n > 0 ? gbp(n * r.price) : "—"}</span>
                      <span role="cell" className="qo-c-add">
                        <button type="button" className="qo-add-one" onClick={() => addOne(r)} aria-label={`Add ${n || 1} ${r.name} to basket`}>Add</button>
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          })}
          {!visible.length && <p className="qo-empty">No products match “{query}”.</p>}
        </div>
        <p className="qo-note">Demo: cakes, sauces and packaging prices are samples.</p>
      </div>

      <div className="qo-bar" aria-live="polite">
        <div className="container qo-bar-inner">
          <div className="qo-bar-summary">
            <strong>{items} {items === 1 ? "item" : "items"} · {gbp(total)}</strong>
            <span className="qo-bar-delivery"><Truck size={14} /> {toFree === 0 ? "Free delivery" : `${toFree} ${toFree === 1 ? "tub" : "tubs"} to free delivery`}</span>
          </div>
          <button type="button" className="qo-clear" onClick={() => setQty({})} disabled={!selected.length}>Clear</button>
          <button type="button" className="button qo-add-all" onClick={addAll} disabled={!selected.length}>
            <ShoppingBag size={18} /> Add to cart
          </button>
        </div>
      </div>

      <AnimatePresence>
        {added && (
          <motion.div className="qo-toast" role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            <Check size={18} /> {added}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
