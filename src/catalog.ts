/** Product catalogue: every Avellino flavour, its photo, description and ingredients. */

export const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;

export type FlavourFamily = "Fruity" | "Chocolate & Nutty" | "Cookies & Treats" | "Creamy Classics";

export type Flavour = {
  slug: string;
  name: string;
  family: FlavourFamily;
  note: string;
  colour: string;
  ink: string;
  meters: [number, number, number];
  badge?: string;
};

/** Avellino Gelato's flavour photos live in public/images/flavours/<slug>.webp */
export const fl = (slug: string) => img(`flavours/${slug}.webp`);

export const flavourFamilies: FlavourFamily[] = ["Fruity", "Chocolate & Nutty", "Cookies & Treats", "Creamy Classics"];

export const flavourList: Flavour[] = [
  { slug: "alphonso-mango", name: "Alphonso Mango", family: "Fruity", note: "Sweet Alphonso mango churned into silky gelato — sunshine in a scoop.", colour: "#ffc94a", ink: "#5a3410", meters: [72, 82, 8], badge: "Seasonal" },
  { slug: "blueberry", name: "Blueberry", family: "Fruity", note: "Plump blueberries rippled through a smooth, creamy base.", colour: "#c9b8f2", ink: "#3b2466", meters: [70, 72, 10] },
  { slug: "cherry-amarena", name: "Cherry Amarena", family: "Fruity", note: "Italian amarena cherries folded through sweet cream gelato.", colour: "#f7c1d4", ink: "#5e1630", meters: [78, 76, 12] },
  { slug: "lemon", name: "Lemon", family: "Fruity", note: "Bright, zesty and refreshing — a clean, citrusy scoop.", colour: "#fff09a", ink: "#5a4a10", meters: [60, 64, 4] },
  { slug: "pineapple", name: "Pineapple", family: "Fruity", note: "Tropical, tangy and juicy, like summer on a spoon.", colour: "#ffe27a", ink: "#5a4410", meters: [58, 70, 6] },
  { slug: "raspberry-ripple", name: "Raspberry Ripple", family: "Fruity", note: "Classic vanilla with a ribbon of tangy raspberry sauce.", colour: "#f6b6c5", ink: "#62182c", meters: [80, 74, 6], badge: "Classic" },
  { slug: "strawberry", name: "Strawberry", family: "Fruity", note: "Ripe strawberries in a smooth, artisanal gelato.", colour: "#f9b8c7", ink: "#62182c", meters: [74, 76, 10] },
  { slug: "wild-berry", name: "Wild Berry", family: "Fruity", note: "A deep, jammy mix of forest berries with a fruity tang.", colour: "#6e2a52", ink: "#ffe8f1", meters: [66, 70, 12] },
  { slug: "chocolate", name: "Chocolate", family: "Chocolate & Nutty", note: "Rich, smooth cocoa gelato for true chocolate lovers.", colour: "#7a4a33", ink: "#fff7ca", meters: [88, 70, 6] },
  { slug: "chocolate-ferrero", name: "Chocolate Ferrero", family: "Chocolate & Nutty", note: "Ferrero Rocher inspired hazelnut and chocolate.", colour: "#5b3424", ink: "#fff7ca", meters: [90, 74, 60], badge: "Fan favourite" },
  { slug: "hazelnut-white-bueno", name: "Hazelnut White Bueno", family: "Chocolate & Nutty", note: "Smooth white chocolate and roasted hazelnut.", colour: "#e3c9a6", ink: "#4f321c", meters: [88, 76, 56], badge: "New" },
  { slug: "pistachio", name: "Pistachio", family: "Chocolate & Nutty", note: "Select Sicilian pistachios in creamy, nutty gelato.", colour: "#d3e9a8", ink: "#3f3a12", meters: [86, 62, 40], badge: "Bestseller" },
  { slug: "mint-chocolate-chip", name: "Mint Chocolate Chip", family: "Chocolate & Nutty", note: "Cool, fresh mint loaded with dark chocolate chips.", colour: "#bfeedd", ink: "#1f4a3c", meters: [78, 66, 48] },
  { slug: "coconut-raffaello", name: "Coconut Raffaello", family: "Chocolate & Nutty", note: "Coconut, creamy white chocolate and a hint of almond.", colour: "#f4efe6", ink: "#4f3a2c", meters: [90, 72, 30] },
  { slug: "biscoff", name: "Biscoff", family: "Cookies & Treats", note: "Caramelised Biscoff biscuit swirled through creamy gelato.", colour: "#e7b97f", ink: "#4f2c12", meters: [84, 80, 52], badge: "Bestseller" },
  { slug: "brownie-fudge", name: "Brownie Fudge", family: "Cookies & Treats", note: "Dark chocolate gelato with fudgy brownie pieces.", colour: "#b98763", ink: "#3a2010", meters: [86, 80, 62] },
  { slug: "cookie-and-cream", name: "Cookie and Cream", family: "Cookies & Treats", note: "Vanilla cream loaded with crunchy chocolate cookie pieces.", colour: "#e9e4dc", ink: "#33261c", meters: [84, 72, 58] },
  { slug: "bubblegum-blue", name: "Bubblegum Blue", family: "Cookies & Treats", note: "Sweet, nostalgic bubblegum in a bright blue scoop.", colour: "#9fe3f5", ink: "#0f3d52", meters: [72, 86, 4], badge: "Kids' pick" },
  { slug: "luxury-vanilla", name: "Luxury Vanilla", family: "Creamy Classics", note: "Made with real vanilla pods — smooth and creamy.", colour: "#fbf1d6", ink: "#4f3a1c", meters: [92, 70, 4], badge: "Classic" },
  { slug: "coffee-latte", name: "Coffee Latte", family: "Creamy Classics", note: "Smooth latte gelato with a rich, roasted coffee kick.", colour: "#d9b892", ink: "#3d2514", meters: [86, 64, 8] },
  { slug: "salted-caramel", name: "Salted Caramel", family: "Creamy Classics", note: "Buttery caramel balanced with a pinch of sea salt.", colour: "#e9b56a", ink: "#4a2a0c", meters: [88, 82, 10], badge: "Bestseller" },
  { slug: "honeycomb", name: "Honeycomb", family: "Creamy Classics", note: "Creamy vanilla with crunchy honey biscuit pieces.", colour: "#f3d58e", ink: "#4f3610", meters: [84, 80, 54] },
  { slug: "rose", name: "Rose", family: "Creamy Classics", note: "Delicate rose essence — like Rooh Afza in gelato form.", colour: "#f9c9d4", ink: "#5e2236", meters: [80, 70, 4] },
];

/** Official descriptions and ingredient lists supplied by Avellino Gelato (allergens in CAPITALS are shown in bold). */
export const flavourDetails: Record<string, { description: string; ingredients: string }> = {
  "alphonso-mango": { description: "Bright and velvety, this mango gelato captures the pure sweetness of ripe fruit, crafted with Italian artistry for a taste of effortless elegance.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK), dextrose, sugar, glucose syrup, mango alphonso puree 15%, water, acid (malic acid, citric acid) colours (tumeric, caramel (E150c), carotenes), flavourings, thickeners, (agar-agar, pectin)" },
  "biscoff": { description: "Our Biscoff Gelato combines creamy caramelized goodness with the irresistible crunch of Biscoff biscuit crumbs. Smooth, spiced, and indulgently sweet, it’s the perfect treat for cookie butter lovers.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK), caramel (glucose syrup, caramel (sugar, water) natural flavouring, flavourings water, sugar, thickener (agar-agar) modified starch, colour ( caramel (E150c) cinnamon powder," },
  "blueberry": { description: "Delight in the vibrant taste of our Blueberry Gelato, bursting with the natural sweetness and tartness of ripe blueberries. Smooth, creamy, and refreshingly fruity, it’s a perfect balance of summer flavor in every scoop.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, Dextrose, glucose syrup, frozen blueberries (15%), water, acidifier: citric acid, concentrated blueberry juice (6%), colours: caramel (E150c), anthocyanins, indigotine, flavourings, thickeners: pectin, tara gum." },
  "brownie-fudge": { description: "Our Brownie Fudge Gelato is a luxurious marriage of rich dark chocolate gelato infused with chewy velvety pockets of baked fudge brownie pieces.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, Dextrose, glucose syrup, Cocoa, rapeseed oil, cocoa biscuits (WHEAT flour, palm vegetable fat, sugar, cocoa, raising agent sodium bicarbonate, salt);emulsifier SOY lecithin." },
  "bubblegum-blue": { description: "Bubble Gum Gelato, Playful yet sophisticated. The product aims to evoke a sense of nostalgia and joy for consumers of all ages, offering a unique and eye-catching treat for gelato shops.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, Dextrose, glucose syrup, modified starch, flavourings, colour (patent blue V)." },
  "cherry-amarena": { description: "Our Cherry Amarena Gelato is crafted with ripe, juicy cherries blended into a creamy base, complete with real cherry pieces for a natural texture. Bright, fruity, and refreshingly sweet, it’s summer in every scoop.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK), sour cherries, glucose syrup, water, acid: citric acid, acidity regulator sodium citrate, flavours, modified starch, colours: azorubine, sulphite ammonia caramel; preservative potassium sorbate." },
  "chocolate": { description: "Rich and indulgent chocolate, blending intense cocoa flavour with a velvety smooth texture.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, Dextrose, glucose syrup, low fat cocoa powder, 60%, vegetable oils, (rapeseed, sunflower), vegetable fat, emulsifier ( SOYBEAN lecithin) cocoa paste, flavourings cocoa extract, salt," },
  "chocolate-ferrero": { description: "A rich, Ferrero Rocher inspired paste featuring creamy hazelnut and chocolate notes.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, Dextrose, glucose syrup,hazelnut paste, low fat cocoa powder, vegetable oils (rapeseed, sunflower), vegetable fat (palm), emulsifier (SOYBEAN lecithin), flavourings, salt." },
  "coconut-raffaello": { description: "Our Coconut Raffaello Gelato captures the tropical sweetness of coconut blended with creamy white chocolate and hints of almond. Luxuriously smooth and delicately nutty, it’s inspired by the classic Raffaello treat.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, dextrose, rapeseed oil, coconut flakes, caramelised almonds pieces, whey powder (MILK), whole milk powder (MILK), emulsifiers: SOY lecithyn, flavours, cocoa butter (MILK), iodized salt." },
  "coffee-latte": { description: "Our Coffee Latte Gelato blends the bold aroma of freshly brewed coffee with the smooth richness of creamy milk. Perfectly balanced and velvety, it’s a refreshing pick-me-up for coffee lovers.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK), Sugar, Glucose syrup, coffee extract, colorant: sulphite ammonia caramel, modified starch, flavor, acidity regulator: tartaric acid, preservative potassium sorbate, whole MILK powder." },
  "cookie-and-cream": { description: "Our Cookie Cream Gelato combines smooth, velvety cream with crunchy cookie pieces for the perfect balance of texture and flavor. Rich, indulgent, and irresistibly creamy, it’s a timeless favorite for cookie lovers.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, dextrose, maltodextrine, cream powder (MILK), natural flavourings." },
  "hazelnut-white-bueno": { description: "Indulge in our White Hazelnut Bueno Gelato, a luxuriously creamy blend of smooth white chocolate and roasted hazelnut.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM, dextrose, sugar, glucose syrup, HAZELNUT paste, CREAM powder, flavourings, cocoa butter, emulsifier (SOYBEAN lecithin). vegetable fat (palm)" },
  "honeycomb": { description: "Our Honeycomb Gelato is a golden blend of creamy vanilla and crunchy honey biscuit pieces.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),vegetable oil (rapeseed, sunflower), biscuits (WHEAT flour, sugar, cocoa, palm oil, whole MILK powder), HAZELNUT paste, cocoa, whole MILK powder, maltodextrin, WHEAT starch, WHEAT gluten, emulsifiers: polyglycerol polyricinoleate, soy lecithin; flavors." },
  "lemon": { description: "Our Lemon Gelato is a refreshing burst of citrus made with real lemon juice and zest. Smooth, tangy, and perfectly balanced, it delivers a bright, zesty flavor that awakens the senses.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, Dextrose, glucose syrup, glucose syrup, lemon juice concentrate, acid: citric acid, modified starch, acidity regulator: sodium citrate, preservative potassium sorbate, natural lemon flavour with other natural flavours." },
  "luxury-vanilla": { description: "Crafted with real vanilla pods, this gelato reveals a smooth creamy texture and the quiet depth of true Italian refinement.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, Dextrose, glucose syrup, water, flavourings, salt, ground vanilla pods, colour (E150c) thickeners, ( agar agar, pectin) natural flavour, vanilla extract." },
  "mint-chocolate-chip": { description: "Our Mint Chocolate Chip Gelato combines cool, refreshing mint with rich, crunchy chocolate pieces. Smooth, creamy, and delightfully indulgent, it’s a classic treat for mint lovers.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK), Sugar, Dextrose, glucose syrup, natural flavouring, modified starch, natural mint flavouring, colours: brilliant blue FCF. dark chocolate chips (SOY)" },
  "pineapple": { description: "Our Pineapple Gelato is a refreshing tropical treat made with juicy, sun-ripened pineapples. Smooth, tangy, and naturally sweet, it delivers a bright burst of island flavor in every creamy spoonful.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),frozen pineapple, concentrated juice of pineapple, glucose syrup, acidifier: citric acid, water, flavourings, thickener: pectin, colour: turmeric." },
  "pistachio": { description: "Crafted from select Sicilian pistachios, this gelato offers a creamy, nutty elegance that embodies true Italian refinement.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, Dextrose, glucose syrup, PISTACHIO paste 97.57%, salt, colour (E141, turmeric). maltodextrin, emulsifiers (E472b, E477)gum), MILK proteins, SOYBEAN flour, salt." },
  "raspberry-ripple": { description: "Raspberry Ripple gelato features a rich vanilla gelato base rippled with a tangy, sweet raspberry sauce that contains frozen raspberries, offering bursts of fruit flavour and a visually appealing cascade of red throughout the creamy white ice cream.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, Dextrose, glucose syrup, frozen raspberry puree, thickeners ( agar-agar) acid (citric acid, malic acid) flavourings colours ( caramel (E150c) anthocyanins) natural flavourings." },
  "rose": { description: "Delicately infused with rose essence, this gelato embodies quiet luxury and is comparable to the Rooh Afza drink.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK), Sugar, Dextrose, Rose paste, thickeners (agar-agar,pectin), colour (allura red AC*).vegetable fat (coconut), maltodextrin, dried glucose syrup, emulsifiers (E472b, E477), MILK proteins,SOYBEAN flour, salt." },
  "salted-caramel": { description: "Sweet buttery caramel with a contrasting harmonious touch of salt.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, Glucose syrup, sweetened condensed MILK , natural flavour, colour caramel (E150c) flavourings, water, salt, modified starch." },
  "strawberry": { description: "Bursting with the sweet taste and aroma of ripe strawberries, this gelato is a smooth, artisanal delight that captures the essence of summer.", ingredients: "PASTEURISED MILK, SKIMMED MILK POWDER, DOUBLE CREAM (MILK),Sugar, Dextrose, glucose syrup, frozen strawberries, glucose syrup, water, acid (citric acid), concentrated strawberry juice, strawberry seeds, flavourings, thickeners (pectin, tara gum), colours (turmeric, azorubine*).maltodextrin, dried glucose syrup, emulsifiers (E472b, E477), MILK proteins, SOYBEAN flour, salt." },
  "wild-berry": { description: "Refined and authentic, our Wild Berry Gelato balances vibrant fruit with delicate cream for a taste of understated luxury.", ingredients: "PASTEURISED (MILK), DOUBLE CREAM (MILK), SKIMMED MILK POWDER, Sugar, Dextrose, Glucose Syrup, Frozen Mixed Berries (blackcurrant, blueberries, blackberries, raspberries), Citric Acid, Concentrated Strawberry Juice, Natural Flavourings, Colours: anthocyanins, indigotine, thickeners: pectin." },
};

export const flavourMayContain = "SOYBEANS, MILK, EGG, ALMONDS, HAZELNUTS, WALNUTS, PISTACHIO NUTS.";
export const flavourAllergenAdvice = "For allergens, see ingredients in bold. Also, not suitable for customers with an allergy to nuts due to the manufacturing methods.";

export const pickFlavours = (...slugs: string[]) => slugs.map((slug) => {
  const found = flavourList.find((f) => f.slug === slug);
  if (!found) throw new Error(`Unknown flavour: ${slug}`);
  return found;
});

/* ── Trade extras: cakes, sauces and packaging (DEMO items — names, sizes and prices are placeholders) ── */

export type ExtraGroup = "Gelato Cakes" | "Sauces & Toppings" | "Packaging" | "Sample Box";
export type ExtraProduct = { slug: string; name: string; group: ExtraGroup; size: string; price: number; colour: string; shape: "cake" | "bottle" | "cup" | "spoon" | "cone" | "box" };

/** Simple drawn thumbnail for products that don't have a photo yet. */
export const extraThumb = (shape: ExtraProduct["shape"], colour: string) => {
  const art: Record<ExtraProduct["shape"], string> = {
    cake: `<path d="M14 46 L50 46 L50 30 L14 30 Z" fill="${colour}"/><path d="M14 30 Q32 18 50 30 Z" fill="#fff7ca"/><rect x="14" y="37" width="36" height="3" fill="#fff7ca"/><circle cx="32" cy="22" r="4" fill="#f00540"/>`,
    bottle: `<rect x="24" y="14" width="16" height="8" rx="2" fill="#6b3d2b"/><path d="M20 24 h24 v22 a4 4 0 0 1 -4 4 h-16 a4 4 0 0 1 -4 -4 Z" fill="${colour}"/><rect x="22" y="31" width="20" height="10" rx="2" fill="#fff7ca"/>`,
    cup: `<path d="M17 20 h30 l-4 28 h-22 Z" fill="${colour}"/><rect x="15" y="16" width="34" height="5" rx="2" fill="#6b3d2b"/><rect x="21" y="29" width="22" height="6" fill="#fff7ca"/>`,
    spoon: `<ellipse cx="32" cy="20" rx="8" ry="10" fill="${colour}"/><rect x="29" y="28" width="6" height="22" rx="3" fill="${colour}"/>`,
    box: `<rect x="12" y="26" width="40" height="24" rx="3" fill="${colour}"/><path d="M12 26 L20 16 H44 L52 26 Z" fill="#fff7ca"/><rect x="29" y="16" width="6" height="34" fill="#f00540"/><circle cx="20" cy="38" r="3" fill="#fff7ca"/><circle cx="44" cy="38" r="3" fill="#fff7ca"/>`,
    cone: `<path d="M20 24 L44 24 L32 52 Z" fill="${colour}"/><path d="M24 30 L40 30 M26 36 L38 36 M28 42 L36 42" stroke="#6b3d2b" stroke-width="1.5"/><circle cx="32" cy="20" r="10" fill="#f9b8c7"/>`,
  };
  return `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#fff4d6"/>${art[shape]}</svg>`)}`;
};

export const extraGroups: ExtraGroup[] = ["Gelato Cakes", "Sauces & Toppings", "Packaging"];

export const extraProducts: ExtraProduct[] = [
  { slug: "cake-biscoff", name: "Biscoff Gelato Cake", group: "Gelato Cakes", size: "8 portions", price: 28, colour: "#e7b97f", shape: "cake" },
  { slug: "cake-ferrero", name: "Chocolate Ferrero Gelato Cake", group: "Gelato Cakes", size: "8 portions", price: 28, colour: "#5b3424", shape: "cake" },
  { slug: "cake-strawberry", name: "Strawberry Cheesecake Gelato Cake", group: "Gelato Cakes", size: "8 portions", price: 28, colour: "#f9b8c7", shape: "cake" },
  { slug: "sauce-chocolate", name: "Chocolate Sauce", group: "Sauces & Toppings", size: "1kg bottle", price: 9.5, colour: "#5b3424", shape: "bottle" },
  { slug: "sauce-caramel", name: "Salted Caramel Sauce", group: "Sauces & Toppings", size: "1kg bottle", price: 9.5, colour: "#e9b56a", shape: "bottle" },
  { slug: "sauce-strawberry", name: "Strawberry Sauce", group: "Sauces & Toppings", size: "1kg bottle", price: 9.5, colour: "#f6b6c5", shape: "bottle" },
  { slug: "sauce-pistachio", name: "Pistachio Cream", group: "Sauces & Toppings", size: "1kg tub", price: 18, colour: "#b5d17a", shape: "bottle" },
  { slug: "cups-4oz", name: "Gelato Cups 4oz", group: "Packaging", size: "Case of 1000", price: 32, colour: "#f00540", shape: "cup" },
  { slug: "cups-8oz", name: "Gelato Cups 8oz", group: "Packaging", size: "Case of 1000", price: 45, colour: "#f00540", shape: "cup" },
  { slug: "cups-12oz", name: "Gelato Cups 12oz", group: "Packaging", size: "Case of 500", price: 38, colour: "#f00540", shape: "cup" },
  { slug: "spoons-wooden", name: "Wooden Tasting Spoons", group: "Packaging", size: "Case of 1000", price: 12, colour: "#d9b892", shape: "spoon" },
  { slug: "cones-waffle", name: "Waffle Cones", group: "Packaging", size: "Box of 200", price: 24, colour: "#e3a857", shape: "cone" },
  // Trial box for new trade customers (sold from the homepage, not listed in Quick Order)
  { slug: "sample-box", name: "Sample Box – 5 Flavours", group: "Sample Box", size: "5 × 500ml sample tubs", price: 30, colour: "#6b3d2b", shape: "box" },
];

export const SAMPLE_BOX = "sample-box";
