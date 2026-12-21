import { useEffect, useState } from "react";
import { extraProducts, extraThumb, fl, flavourList, SAMPLE_BOX } from "./catalog";

/**
 * DEMO ordering store: basket, account and orders live in this browser's localStorage only.
 * Swap these actions for real API calls (auth, orders, payments) when the backend is connected.
 */

/** Avellino sells every flavour as a 5 litre tub (≈45 scoops). Price is a placeholder for the demo. */
export const TUB = { litres: 5, scoops: 45, price: 45 };
/**
 * Demo fulfilment rules.
 * Collection from Leeds HQ: no minimum order, free.
 * Online local delivery: Leeds (LS) postcodes, minimum 10 tubs (delivery is free once the minimum is met).
 */
export const DELIVERY = { minTubs: 10, fee: 0, freeFromTubs: 10, postcodePrefixes: ["LS"] };

export const gbp = (amount: number) => `£${amount.toFixed(2)}`;

export type CartLine = { slug: string; qty: number };
export type AccountType = "personal" | "business";
export type Customer = { name: string; email: string; phone: string; type: AccountType; company?: string };
export type FulfilmentMethod = "collection" | "delivery";
export type DeliveryAddress = { line1: string; line2?: string; city: string; postcode: string };
export type PaymentMethod = "card" | "apple" | "google" | "paypal" | "bank" | "invoice" | "collection";
/** Demo payment record — only a label and, for cards, the last 4 digits are kept. */
export type Payment = { method: PaymentMethod; label: string; detail?: string; status: "Paid" | "Invoice due" | "Pay on collection" };
export type Order = {
  id: string;
  createdAt: string;
  email: string;
  lines: CartLine[];
  method: FulfilmentMethod;
  date: string;
  slot: string;
  address?: DeliveryAddress;
  contact: { name: string; email: string; phone: string; company?: string };
  notes?: string;
  payment?: Payment;
  subtotal: number;
  deliveryFee: number;
  discount?: { code: string; amount: number };
  total: number;
  status: OrderStatus;
};
export const orderStatuses = ["Received", "Preparing", "Ready", "Completed"] as const;
export type OrderStatus = (typeof orderStatuses)[number];

/** A customer's review of a flavour. `verified` = they had ordered it when they wrote the review. */
export type Review = { id: string; slug: string; name: string; rating: number; text: string; date: string; verified: boolean };

/** Demo discount codes. On Shopify these are created in the admin under Discounts. */
export const DISCOUNTS: Record<string, { label: string; percent?: number; amount?: number; minTubs?: number }> = {
  GELATO10: { label: "10% off", percent: 10 },
  BULK20: { label: "£20 off 10+ tubs", amount: 20, minTubs: 10 },
};

type State = {
  cart: CartLine[];
  user: Customer | null;
  customers: Customer[];
  orders: Order[];
  cartOpen: boolean;
  /** Tubs each customer says they still have, by email then flavour slug (feeds next week's suggestion). */
  stock: Record<string, Record<string, number>>;
  /** Weekly standing orders (one per customer). */
  standing: StandingOrder[];
  /** One-tap checkout preferences (collection/delivery, time slot), by email. */
  saved: Record<string, SavedCheckout>;
  /** Each customer's saved addresses and payment methods, by email. */
  book: Record<string, AccountBook>;
  /** Saved-for-later flavours, most recent first. */
  wishlist: string[];
  /** Recently viewed flavours, most recent first. */
  viewed: string[];
  reviews: Review[];
  /** Discount code applied to the basket. */
  discountCode: string;
  /** The customer chose "repeat weekly" for this basket (pre-ticks the option at checkout). */
  weeklyBasket: boolean;
};

/** One-tap checkout preferences. The address and payment come from the customer's defaults in their book. */
export type SavedCheckout = { method: FulfilmentMethod; slot: string; allergenOk: boolean };

/** A saved delivery address, e.g. "Shop" or "Warehouse". */
export type SavedAddress = DeliveryAddress & { id: string; label: string };
/**
 * A saved payment method. Only a label and, for cards, the last 4 digits and expiry are kept;
 * on the live site the card itself is stored by the payment provider (e.g. Stripe), never by us.
 */
export type SavedPayment = Payment & { id: string; expiry?: string; holder?: string };
export type AccountBook = { addresses: SavedAddress[]; payments: SavedPayment[]; defaultAddress?: string; defaultPayment?: string };

const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const sameAddress = (a: DeliveryAddress, b: DeliveryAddress) =>
  a.line1.trim().toLowerCase() === b.line1.trim().toLowerCase() && a.postcode.replace(/\s/g, "").toUpperCase() === b.postcode.replace(/\s/g, "").toUpperCase();
const samePayment = (a: Payment, b: Payment) => a.method === b.method && (a.detail ?? "") === (b.detail ?? "");

/** A customer's address book and payment methods (empty if they have none yet). */
export function bookFor(email?: string): AccountBook {
  return (email && state.book[email]) || { addresses: [], payments: [] };
}
/** Their default address and payment (falling back to the first one saved). */
export function defaultsFor(email?: string) {
  const b = bookFor(email);
  return {
    address: b.addresses.find((a) => a.id === b.defaultAddress) ?? b.addresses[0],
    payment: b.payments.find((p) => p.id === b.defaultPayment) ?? b.payments[0],
  };
}

/**
 * Automatic weekly replenishment: the same tubs every week on a chosen day.
 * It keeps the collection/delivery, contact and payment details of the order it was set up from,
 * so each week's order can be placed without the customer checking out again.
 */
export type StandingOrder = {
  id: string;
  email: string;
  lines: CartLine[];
  weekday: number; // 0 = Sunday … 6 = Saturday
  nextDate: string; // ISO date of the next delivery / collection
  active: boolean; // false = paused
  skipNext: boolean;
  details: Pick<Order, "method" | "slot" | "address" | "contact" | "payment">;
};

const KEY = "avellino-demo-store-v1";
const empty: State = { cart: [], user: null, customers: [], orders: [], cartOpen: false, stock: {}, standing: [], saved: {}, book: {}, wishlist: [], viewed: [], reviews: [], discountCode: "", weeklyBasket: false };

/* ── weekly order dates ── */
export function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}
/** The next chosen weekday at least 3 days away, so there is always time to amend before the deadline. */
export function nextWeekday(weekday: number) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + 3);
  while (d.getDay() !== weekday) d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}
/** Changes close at 18:00 two days before the delivery / collection date. */
export const editDeadline = (nextDate: string) => new Date(`${addDays(nextDate, -2)}T18:00:00`);

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const loaded: State = { ...empty, ...JSON.parse(raw), cartOpen: false };
    // older demo data kept one address + payment inside `saved`: move them into the address book
    for (const [email, s] of Object.entries(loaded.saved) as [string, SavedCheckout & { address?: DeliveryAddress; payment?: Payment }][]) {
      if (loaded.book[email] || (!s.address && !s.payment)) continue;
      const address = s.address ? { ...s.address, id: newId("ADR"), label: "Saved address" } : undefined;
      const payment = s.payment ? { ...s.payment, id: newId("PAY") } : undefined;
      loaded.book[email] = { addresses: address ? [address] : [], payments: payment ? [payment] : [], defaultAddress: address?.id, defaultPayment: payment?.id };
    }
    return loaded;
  } catch {
    return empty;
  }
}

let state: State = load();
const listeners = new Set<() => void>();

function update(patch: Partial<State>) {
  state = { ...state, ...patch };
  try {
    const { cartOpen: _ignored, ...persisted } = state;
    localStorage.setItem(KEY, JSON.stringify(persisted));
  } catch {
    /* storage unavailable (private mode) — the demo still works for this page view */
  }
  listeners.forEach((listener) => listener());
}

/** Subscribe a component to the demo store. */
export function useStore() {
  const [, rerender] = useState(0);
  useEffect(() => {
    const listener = () => rerender((n) => n + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);
  return state;
}

const extraBySlug = (slug: string) => extraProducts.find((p) => p.slug === slug);
/** Price of one unit of any product: a gelato tub, or a cake / sauce / packaging case. */
export const priceOf = (slug: string) => extraBySlug(slug)?.price ?? TUB.price;
/** Name, picture, size and link for any product in the basket. */
export function productInfo(slug: string) {
  const extra = extraBySlug(slug);
  if (extra) return { slug, name: extra.name, image: extraThumb(extra.shape, extra.colour), size: extra.size, price: extra.price, href: slug === SAMPLE_BOX ? "/#sample-box" : "/quick-order", isGelato: false };
  const f = flavourList.find((x) => x.slug === slug);
  return f ? { slug, name: f.name, image: fl(f.slug), size: `${TUB.litres}L tub`, price: TUB.price, href: `/flavours/${f.slug}`, isGelato: true } : null;
}
/** Gelato tubs only (delivery minimum and tub discounts count tubs). */
export const tubCount = (lines: CartLine[]) => lines.reduce((sum, line) => sum + (extraBySlug(line.slug) ? 0 : line.qty), 0);
/** A basket holding only the sample box: delivered without the tub minimum. */
export const isSampleOnly = (lines: CartLine[]) => lines.length > 0 && lines.every((l) => l.slug === SAMPLE_BOX);
/** Most units of one product allowed in the basket (one sample box per order). */
const maxQty = (slug: string) => (slug === SAMPLE_BOX ? 1 : 99);
/** Every item in the basket: tubs, cakes, sauces and packaging. */
export const itemCount = (lines: CartLine[]) => lines.reduce((sum, line) => sum + line.qty, 0);

export function orderTotals(lines: CartLine[], method: FulfilmentMethod) {
  const tubs = tubCount(lines);
  const subtotal = lines.reduce((sum, line) => sum + line.qty * priceOf(line.slug), 0);
  const deliveryFee = method === "delivery" && tubs > 0 && tubs < DELIVERY.freeFromTubs ? DELIVERY.fee : 0;
  return { tubs, subtotal, deliveryFee, total: subtotal + deliveryFee };
}

/** Basket totals including the discount code, if it applies to this basket. */
export function cartTotals(lines: CartLine[], method: FulfilmentMethod, code: string) {
  const totals = orderTotals(lines, method);
  const rule = DISCOUNTS[code];
  const applies = !!rule && totals.subtotal > 0 && totals.tubs >= (rule.minTubs ?? 0);
  const discount = applies ? Math.min(totals.subtotal, rule.percent ? Math.round(totals.subtotal * rule.percent) / 100 : rule.amount ?? 0) : 0;
  return { ...totals, discount, total: totals.total - discount };
}

export const actions = {
  toggleWish(slug: string) {
    update({ wishlist: state.wishlist.includes(slug) ? state.wishlist.filter((s) => s !== slug) : [slug, ...state.wishlist] });
  },
  viewProduct(slug: string) {
    if (state.viewed[0] !== slug) update({ viewed: [slug, ...state.viewed.filter((s) => s !== slug)].slice(0, 8) });
  },
  setWeeklyBasket(on: boolean) {
    update({ weeklyBasket: on });
  },
  /** Apply a discount code to the basket. Returns an error message, or null. */
  applyDiscount(input: string): string | null {
    const code = input.trim().toUpperCase();
    const rule: (typeof DISCOUNTS)[string] | undefined = DISCOUNTS[code];
    if (!rule) return "That discount code isn't valid.";
    if (tubCount(state.cart) < (rule.minTubs ?? 0)) return `${code} needs at least ${rule.minTubs} tubs in your basket.`;
    update({ discountCode: code });
    return null;
  },
  removeDiscount() {
    update({ discountCode: "" });
  },
  addReview(review: Pick<Review, "slug" | "name" | "rating" | "text">) {
    const email = state.user?.email;
    const verified = !!email && state.orders.some((o) => o.email === email && o.lines.some((l) => l.slug === review.slug));
    update({ reviews: [{ ...review, id: newId("REV"), date: new Date().toISOString(), verified }, ...state.reviews] });
  },
  /** Demo only: move an order to its next stage (on Shopify, staff do this in the admin). */
  advanceOrder(id: string) {
    update({ orders: state.orders.map((o) => (o.id === id ? { ...o, status: orderStatuses[Math.min(orderStatuses.length - 1, orderStatuses.indexOf(o.status) + 1)] } : o)) });
  },
  addTub(slug: string, qty = 1) {
    const existing = state.cart.find((line) => line.slug === slug);
    const cart = existing
      ? state.cart.map((line) => (line.slug === slug ? { ...line, qty: Math.min(maxQty(slug), line.qty + qty) } : line))
      : [...state.cart, { slug, qty: Math.min(maxQty(slug), qty) }];
    update({ cart, cartOpen: true });
  },
  /** Quick Order: put several products in the basket in one go. */
  addMany(lines: CartLine[]) {
    let cart = state.cart;
    for (const { slug, qty } of lines) {
      if (qty <= 0) continue;
      const existing = cart.find((line) => line.slug === slug);
      cart = existing ? cart.map((line) => (line.slug === slug ? { ...line, qty: Math.min(maxQty(slug), line.qty + qty) } : line)) : [...cart, { slug, qty: Math.min(maxQty(slug), qty) }];
    }
    update({ cart, cartOpen: true });
  },
  setQty(slug: string, qty: number) {
    update({ cart: qty <= 0 ? state.cart.filter((l) => l.slug !== slug) : state.cart.map((l) => (l.slug === slug ? { ...l, qty: Math.min(maxQty(slug), qty) } : l)) });
  },
  /** Sample box "buy now": put one box in the basket (without opening the drawer) so checkout is the next step. */
  buySampleBox() {
    const has = state.cart.some((l) => l.slug === SAMPLE_BOX);
    update({ cart: has ? state.cart : [...state.cart, { slug: SAMPLE_BOX, qty: 1 }], cartOpen: false });
  },
  /** Sample box checkout: one £30 box, free delivery to any UK postcode. Leaves the rest of the basket alone. */
  placeSampleOrder(details: Pick<Order, "method" | "date" | "slot" | "address" | "contact" | "payment">): Order {
    const price = priceOf(SAMPLE_BOX);
    const order: Order = {
      ...details,
      id: `AVG-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      email: state.user?.email ?? details.contact.email,
      lines: [{ slug: SAMPLE_BOX, qty: 1 }],
      notes: "Sample box: 5 × 500ml tubs, flavours chosen by our team",
      subtotal: price,
      deliveryFee: 0,
      total: price,
      status: "Received",
    };
    update({ orders: [order, ...state.orders], cart: state.cart.filter((l) => l.slug !== SAMPLE_BOX) });
    return order;
  },
  remove(slug: string) {
    update({ cart: state.cart.filter((l) => l.slug !== slug) });
  },
  openCart(open: boolean) {
    update({ cartOpen: open });
  },
  signUp(customer: Customer): string | null {
    const email = customer.email.trim().toLowerCase();
    if (state.customers.some((c) => c.email === email)) return "An account with this email already exists — please log in.";
    const saved = { ...customer, email };
    update({ customers: [...state.customers, saved], user: saved });
    return null;
  },
  /** Demo login: any password is accepted for an email that has signed up in this browser. */
  logIn(email: string): string | null {
    const found = state.customers.find((c) => c.email === email.trim().toLowerCase());
    if (!found) return "No account found with that email. Create an account first.";
    update({ user: found });
    return null;
  },
  logOut() {
    update({ user: null });
  },
  /** Place the basket as an order. With `remember`, the address and payment are saved for one-tap checkout. */
  placeOrder(details: Omit<Order, "id" | "createdAt" | "email" | "lines" | "subtotal" | "deliveryFee" | "total" | "status">, remember = true): Order {
    const totals = cartTotals(state.cart, details.method, state.discountCode);
    const order: Order = {
      ...details,
      id: `AVG-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      email: state.user?.email ?? details.contact.email,
      lines: state.cart,
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      discount: totals.discount ? { code: state.discountCode, amount: totals.discount } : undefined,
      total: totals.total,
      status: "Received",
    };
    const email = state.user?.email;
    if (!remember || !email) {
      update({ orders: [order, ...state.orders], cart: [], discountCode: "", weeklyBasket: false });
      return order;
    }
    // remember for one-tap checkout: add the address / payment to the book if new; they become the default only if there is none yet
    const b = bookFor(email);
    let addresses = b.addresses;
    let defaultAddress = b.defaultAddress;
    if (details.address) {
      const existing = addresses.find((a) => sameAddress(a, details.address!));
      const id = existing?.id ?? newId("ADR");
      if (!existing) addresses = [...addresses, { ...details.address, id, label: addresses.length ? `Address ${addresses.length + 1}` : "Main address" }];
      defaultAddress = defaultAddress ?? id;
    }
    let payments = b.payments;
    let defaultPayment = b.defaultPayment;
    if (details.payment && details.payment.method !== "collection") {
      const existing = payments.find((p) => samePayment(p, details.payment!));
      const id = existing?.id ?? newId("PAY");
      if (!existing) payments = [...payments, { ...details.payment, id }];
      defaultPayment = defaultPayment ?? id;
    }
    update({
      orders: [order, ...state.orders],
      cart: [], discountCode: "", weeklyBasket: false,
      saved: { ...state.saved, [email]: { method: details.method, slot: details.slot, allergenOk: true } },
      book: { ...state.book, [email]: { addresses, payments, defaultAddress, defaultPayment } },
    });
    return order;
  },

  /* ── profile: personal details, saved addresses and payment methods ── */

  /** Update the logged-in customer's name, email, phone and company. Returns an error message, or null. */
  updateProfile(patch: { name: string; email: string; phone: string; company?: string }): string | null {
    const user = state.user;
    if (!user) return "Please log in again.";
    const email = patch.email.trim().toLowerCase();
    if (!patch.name.trim()) return "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email address.";
    if (patch.phone.replace(/\D/g, "").length < 7) return "Please enter a valid phone number.";
    if (email !== user.email && state.customers.some((c) => c.email === email)) return "Another account already uses that email.";
    const next: Customer = { ...user, name: patch.name.trim(), email, phone: patch.phone.trim(), company: user.type === "business" ? patch.company?.trim() || user.company : undefined };
    const move = <T,>(rec: Record<string, T>) => {
      if (email === user.email || !(user.email in rec)) return rec;
      const { [user.email]: value, ...rest } = rec;
      return { ...rest, [email]: value };
    };
    update({
      user: next,
      customers: state.customers.map((c) => (c.email === user.email ? next : c)),
      orders: state.orders.map((o) => (o.email === user.email ? { ...o, email } : o)),
      standing: state.standing.map((s) => (s.email === user.email ? { ...s, email } : s)),
      saved: move(state.saved),
      stock: move(state.stock),
      book: move(state.book),
    });
    return null;
  },
  /** Add (no id) or edit (with id) a saved address. The first address becomes the default. */
  saveAddress(address: Omit<SavedAddress, "id"> & { id?: string }, makeDefault = false) {
    const email = state.user?.email;
    if (!email) return;
    const b = bookFor(email);
    const id = address.id ?? newId("ADR");
    const entry: SavedAddress = { ...address, id, postcode: address.postcode.toUpperCase().trim() };
    const addresses = address.id ? b.addresses.map((a) => (a.id === id ? entry : a)) : [...b.addresses, entry];
    const defaultAddress = makeDefault || !b.defaultAddress ? id : b.defaultAddress;
    update({ book: { ...state.book, [email]: { ...b, addresses, defaultAddress } } });
  },
  deleteAddress(id: string) {
    const email = state.user?.email;
    if (!email) return;
    const b = bookFor(email);
    const addresses = b.addresses.filter((a) => a.id !== id);
    update({ book: { ...state.book, [email]: { ...b, addresses, defaultAddress: b.defaultAddress === id ? addresses[0]?.id : b.defaultAddress } } });
  },
  setDefaultAddress(id: string) {
    const email = state.user?.email;
    if (!email) return;
    update({ book: { ...state.book, [email]: { ...bookFor(email), defaultAddress: id } } });
  },
  /** Add (no id) or edit (with id) a saved payment method. The first one becomes the default. */
  savePayment(payment: Omit<SavedPayment, "id"> & { id?: string }, makeDefault = false) {
    const email = state.user?.email;
    if (!email) return;
    const b = bookFor(email);
    const id = payment.id ?? newId("PAY");
    const entry: SavedPayment = { ...payment, id };
    const payments = payment.id ? b.payments.map((p) => (p.id === id ? entry : p)) : [...b.payments, entry];
    const defaultPayment = makeDefault || !b.defaultPayment ? id : b.defaultPayment;
    update({ book: { ...state.book, [email]: { ...b, payments, defaultPayment } } });
  },
  deletePayment(id: string) {
    const email = state.user?.email;
    if (!email) return;
    const b = bookFor(email);
    const payments = b.payments.filter((p) => p.id !== id);
    update({ book: { ...state.book, [email]: { ...b, payments, defaultPayment: b.defaultPayment === id ? payments[0]?.id : b.defaultPayment } } });
  },
  setDefaultPayment(id: string) {
    const email = state.user?.email;
    if (!email) return;
    update({ book: { ...state.book, [email]: { ...bookFor(email), defaultPayment: id } } });
  },
  /** One-tap preference: collect from HQ or deliver to the default address. */
  setOneTapMethod(method: FulfilmentMethod, slot: string) {
    const email = state.user?.email;
    if (!email) return;
    update({ saved: { ...state.saved, [email]: { allergenOk: state.saved[email]?.allergenOk ?? false, method, slot } } });
  },
  /**
   * Place a repeat order approved from a WhatsApp link: these lines, with the same
   * collection/delivery, contact and payment details as a previous order. The basket is left alone.
   */
  /** Place an order straight from the chat assistant with the customer's saved (or last-used) details. */
  placeFromChat(lines: CartLine[], details: Pick<Order, "method" | "slot" | "address" | "contact" | "payment">, date: string, notes: string): Order {
    const email = state.user?.email ?? details.contact.email;
    const totals = orderTotals(lines, details.method);
    const order: Order = {
      ...details,
      id: `AVG-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      email,
      lines: lines.filter((l) => l.qty > 0).map((l) => ({ ...l })),
      date,
      notes,
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      status: "Received",
    };
    update({ orders: [order, ...state.orders] });
    return order;
  },
  placeRepeat(lines: CartLine[], from: Order, date: string, notes = "Reordered via WhatsApp"): Order {
    const totals = orderTotals(lines, from.method);
    const order: Order = {
      method: from.method,
      date,
      slot: from.slot,
      address: from.address,
      contact: from.contact,
      payment: from.payment,
      notes,
      id: `AVG-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      email: from.email,
      lines: lines.map((l) => ({ ...l })),
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      status: "Received",
    };
    update({ orders: [order, ...state.orders] });
    return order;
  },
  /* ── automatic weekly replenishment ── */

  /** Start (or replace) the customer's weekly order, using the details of the order it came from. */
  startStanding(lines: CartLine[], weekday: number, from: Order) {
    const standing: StandingOrder = {
      id: `WKY-${Date.now().toString().slice(-6)}`,
      email: from.email,
      lines: lines.filter((l) => l.qty > 0).map((l) => ({ ...l })),
      weekday,
      nextDate: nextWeekday(weekday),
      active: true,
      skipNext: false,
      details: { method: from.method, slot: from.slot, address: from.address, contact: from.contact, payment: from.payment },
    };
    if (standing.lines.length === 0) return;
    update({ standing: [...state.standing.filter((s) => s.email !== from.email), standing] });
  },
  updateStanding(id: string, patch: Partial<Pick<StandingOrder, "lines" | "weekday" | "active" | "skipNext">>) {
    update({
      standing: state.standing.map((s) => {
        if (s.id !== id) return s;
        const next = { ...s, ...patch, lines: (patch.lines ?? s.lines).filter((l) => l.qty > 0) };
        if (patch.weekday !== undefined && patch.weekday !== s.weekday) next.nextDate = nextWeekday(patch.weekday);
        return next;
      }),
    });
  },
  cancelStanding(id: string) {
    update({ standing: state.standing.filter((s) => s.id !== id) });
  },
  /**
   * Demo stand-in for the server job that runs on delivery day:
   * places this week's order (or skips it) and moves the weekly order on by a week.
   */
  runStanding(id: string): { order?: Order; skipped?: boolean } {
    const s = state.standing.find((x) => x.id === id);
    if (!s || !s.active) return {};
    const moved = { ...s, nextDate: addDays(s.nextDate, 7), skipNext: false };
    if (s.skipNext) {
      update({ standing: state.standing.map((x) => (x.id === id ? moved : x)) });
      return { skipped: true };
    }
    const totals = orderTotals(s.lines, s.details.method);
    const order: Order = {
      ...s.details,
      id: `AVG-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      email: s.email,
      lines: s.lines.map((l) => ({ ...l })),
      date: s.nextDate,
      notes: "Weekly standing order",
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      status: "Received",
    };
    update({ orders: [order, ...state.orders], standing: state.standing.map((x) => (x.id === id ? moved : x)) });
    return { order };
  },

  /** Record how many tubs of a flavour the logged-in customer still has. */
  setStock(slug: string, tubs: number) {
    const user = state.user;
    if (!user) return;
    const mine = { ...(state.stock[user.email] ?? {}), [slug]: Math.max(0, Math.min(99, tubs)) };
    update({ stock: { ...state.stock, [user.email]: mine } });
  },
  /** Demo only: give the logged-in customer 8 weeks of realistic past orders so the suggestion has data. */
  loadSampleHistory() {
    const user = state.user;
    if (!user) return;
    const weekly: [string, number[]][] = [
      // oldest week → newest week
      ["pistachio", [5, 6, 5, 6, 7, 6, 6, 7]],
      ["biscoff", [4, 4, 5, 4, 5, 5, 6, 5]],
      ["alphonso-mango", [2, 3, 3, 3, 4, 4, 4, 5]],
      ["salted-caramel", [3, 3, 2, 3, 3, 3, 4, 3]],
      ["chocolate-ferrero", [2, 2, 2, 3, 2, 3, 3, 3]],
    ];
    const payment: Payment = user.type === "business"
      ? { method: "invoice", label: "Invoice", detail: "Due in 30 days", status: "Invoice due" }
      : { method: "card", label: "Card", detail: "•••• 4242", status: "Paid" };
    const history: Order[] = [];
    for (let week = 0; week < 8; week++) {
      const weeksAgo = 8 - week;
      const placed = new Date();
      placed.setDate(placed.getDate() - weeksAgo * 7);
      const lines = weekly.map(([slug, qtys]) => ({ slug, qty: qtys[week] }));
      const totals = orderTotals(lines, "collection");
      history.unshift({
        id: `AVG-S${weeksAgo}${Date.now().toString().slice(-4)}`,
        createdAt: placed.toISOString(),
        email: user.email,
        lines,
        method: "collection",
        date: placed.toISOString().slice(0, 10),
        slot: "11:00 – 13:00",
        contact: { name: user.name, email: user.email, phone: user.phone, company: user.company },
        payment,
        subtotal: totals.subtotal,
        deliveryFee: totals.deliveryFee,
        total: totals.total,
        status: "Completed",
      });
    }
    const others = state.orders.filter((o) => !(o.email === user.email && o.id.startsWith("AVG-S")));
    update({ orders: [...others, ...history] });
  },
  reorder(order: Order) {
    order.lines.forEach((line) => actions.addTub(line.slug, line.qty));
  },
};

/* ───────── Next week's suggested order (customer side) ───────── */

/** UK gelato demand by month, January → December: busier in summer, quieter in winter. */
const SEASON = [0.8, 0.8, 0.9, 1.0, 1.15, 1.3, 1.35, 1.3, 1.1, 0.95, 0.85, 0.9];

export type SuggestionLine = { slug: string; average: number; trend: number; stock: number; suggested: number };
export type Suggestion = { weekOf: string; season: number; ordersUsed: number; lines: SuggestionLine[] };

/**
 * Suggest next week's order for one customer from:
 *  - their average order of each flavour over their last 6 orders,
 *  - the recent trend (newer orders vs older ones, capped at ±30%),
 *  - seasonal demand for next week's month,
 *  - minus the tubs they say they still have.
 */
export function suggestOrder(myOrders: Order[], stock: Record<string, number>): Suggestion {
  const next = new Date();
  next.setDate(next.getDate() + 7);
  const weekOf = next.toISOString().slice(0, 10);
  const season = SEASON[next.getMonth()];
  const recent = [...myOrders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6);
  if (recent.length === 0) return { weekOf, season, ordersUsed: 0, lines: [] };

  const slugs = [...new Set(recent.flatMap((o) => o.lines.map((l) => l.slug)))];
  const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const lines = slugs.map((slug) => {
    const qtys = recent.map((o) => o.lines.find((l) => l.slug === slug)?.qty ?? 0); // newest first
    const average = mean(qtys);
    const half = Math.ceil(qtys.length / 2);
    const newer = mean(qtys.slice(0, half));
    const older = qtys.length > half ? mean(qtys.slice(half)) : newer;
    const trend = older > 0 ? Math.max(-0.3, Math.min(0.3, (newer - older) / older)) : 0;
    const have = stock[slug] ?? 0;
    const suggested = Math.max(0, Math.round(average * (1 + trend / 2) * season - have));
    return { slug, average, trend, stock: have, suggested };
  });
  // fixed order (most-ordered first) so rows don't jump while the customer edits their stock
  lines.sort((a, b) => b.average - a.average || a.slug.localeCompare(b.slug));
  return { weekOf, season, ordersUsed: recent.length, lines };
}

/** Current state, for code outside React components (the chat assistant). */
export const getState = () => state;
