import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/** Bold the allergens written in capitals (MILK, SOYBEAN, WHEAT…), leaving colour codes like FCF / AC alone. */
export function IngredientText({ text }: { text: string }) {
  const notAllergens = new Set(["AC", "FCF"]);
  return (
    <>
      {text.split(/([A-Z][A-Z]+(?:\s+[A-Z][A-Z]+)*)/).map((part, i) =>
        /^[A-Z][A-Z]+(?:\s+[A-Z][A-Z]+)*$/.test(part) && !notAllergens.has(part) ? <strong key={i}>{part}</strong> : part,
      )}
    </>
  );
}

/** Layered outline text — the copies drift apart as the heading scrolls into view. */
export function Stroked({ children, tone = "pop" }: { children: React.ReactNode; tone?: "pop" | "warm" }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 55%"] });
  const near = useTransform(scrollYProgress, (v) => `translate(${v * 0.045}em, ${v * 0.045}em)`);
  const far = useTransform(scrollYProgress, (v) => `translate(${v * 0.09}em, ${v * 0.09}em)`);
  return (
    <span ref={ref} className={`stroked stroked-${tone}`}>
      <span className="stroked-front">{children}</span>
      <motion.span aria-hidden="true" className="stroked-layer layer-near" style={{ transform: near }}>{children}</motion.span>
      <motion.span aria-hidden="true" className="stroked-layer layer-far" style={{ transform: far }}>{children}</motion.span>
    </span>
  );
}
