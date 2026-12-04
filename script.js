/* =========================================================
   MG Print – site script
   ---------------------------------------------------------
   EDIT THE SETTINGS BELOW. Everything else works on its own.
   A price of 0 shows as "Price on request" until you fill it in.
   ========================================================= */

const SETTINGS = {
  // Your WhatsApp number with country code, digits only (e.g. "919876543210")
  whatsapp: "919370467551",
};

// Homepage categories. "item" opens that product's personalise page (see PRODUCT_PAGES below).
// Add an "image" path like "image/frames.jpg" to show a real photo instead of the drawn mockup.
const CATEGORIES = [
  { name: "Photo Frames", item: "frames" },
  { name: "Wall Clocks", item: "clocks", image: "image/wallclock.jpg" },
  { name: "Photo Mugs", item: "mugs", image: "image/mug.jpg" },
  { name: "Magic Photo Mug", item: "magicmugs", image: "image/magic.jpg" },
  { name: "Sipper & Travel Bottles", item: "bottles", image: "image/sipper.jpg" },
  { name: "Mobile Cases", item: "cases", image: "image/mobilecase.jpg" },
  { name: "Keychains", item: "keychains", image: "image/keychain.jpg" },
  { name: "Coasters", item: "coasters", image: "image/squarecoaster.jpg" },
  { name: "Cushions", item: "cushions", image: "image/cousin.jpg" },
  { name: "Photo Lamps", item: "lamps", image: "image/rotatinglamp.jpg" },
  { name: "T-Shirts", item: "tshirts", image: "image/tshirt.jpg" },
  { name: "Polo T-Shirts", item: "polos", image: "image/polo.jpg" },
  { name: "Hoodies", item: "hoodies", image: "image/kangaroohoddie.jpg" },
  { name: "Mouse Pads", item: "mousepads", image: "image/mousepad.jpg" },
];

// Bestseller cards on the homepage (price = starting price in ₹)
const PRODUCTS = [
  { name: "Acrylic Photo Frame", note: "Crystal-clear, wall or table", price: 549, item: "frames" },
  { name: "Personalised Wall Clock", note: "Your photo, silent movement", price: 0, item: "clocks", image: "image/wallclock.jpg" },
  { name: "Magic Photo Mug", note: "Photo appears with hot drinks", price: 0, item: "magicmugs", image: "image/magic.jpg" },
  { name: "Custom Mobile Case", note: "For most phone models", price: 299, item: "cases" },
  { name: "Photo Lamp", note: "Warm glow, your memory", price: 0, item: "lamps", image: "image/rotatinglamp.jpg" },
  { name: "Photo Keychain", note: "Carry your memory everywhere", price: 149, item: "keychains", image: "image/keychain.jpg" },
  { name: "Square Photo Coaster", note: "Set of coasters with your photos", price: 0, item: "coasters", image: "image/squarecoaster.jpg" },
  { name: "LED Pillow – Square", note: "Glowing photo pillow, with or without remote", price: 0, item: "cushions", image: "image/led-pillow-square.jpg", link: "customize.html?item=cushions&style=1" },
  { name: "LED Pillow – Heart", note: "Heart-shaped glowing photo pillow", price: 0, item: "cushions", image: "image/led-pillow-heart.jpg", link: "customize.html?item=cushions&style=2" },
  { name: "Custom Hoodie", note: "Your photo, name or design printed", price: 0, item: "hoodies", image: "image/kangaroohoddie.jpg" },
  { name: "Premium Mouse Pad", note: "Smooth surface, anti-slip base", price: 299, item: "mousepads", image: "image/mousepad.jpg" },
];

// Product page: Acrylic Photo Frame sizes and prices (₹) per shape
const FRAME_OPTIONS = {
  landscape: { label: "Landscape", w: 420, h: 315, sizes: [
    { label: "8 × 6 in", price: 0 }, { label: "12 × 9 in", price: 0 },
    { label: "16 × 12 in", price: 0 }, { label: "24 × 18 in", price: 0 } ] },
  portrait: { label: "Portrait", w: 300, h: 400, sizes: [
    { label: "6 × 8 in", price: 0 }, { label: "9 × 12 in", price: 0 },
    { label: "12 × 16 in", price: 0 }, { label: "18 × 24 in", price: 0 } ] },
  square: { label: "Square", w: 320, h: 320, sizes: [
    { label: "8 × 8 in", price: 0 }, { label: "12 × 12 in", price: 0 },
    { label: "16 × 16 in", price: 0 }, { label: "20 × 20 in", price: 0 } ] },
};

// Every product: one "your photo" print. The designer opens right on the product page.
const PHOTO_ONLY = [{ name: "Your Photo", tag: "Custom photo", layout: "full", bg: "#EFE4D3", fg: "#FFFFFF", title: "" }];

// T-shirts, polos & hoodies: the photo sits straight on the cloth and can be resized, stretched, shaped, moved and rotated
const GARMENT_DESIGNS = [{ name: "Your Design", tag: "Custom print", layout: "free", bg: "transparent", fg: "#161616", title: "" }];
// Print positions on T-shirts & hoodies (view = which side of the garment it's on).
// Left/right are the wearer's, so the left chest shows on the right of the picture.
// Each product lists where every position starts in its "places" (left, top, width, height in %):
// "photo" on the white product photo, "drawn" on the drawn garment. The photo can then be moved anywhere.
const PRINT_PLACES = {
  front: { label: "Front", view: "front" },
  lchest: { label: "Left chest", view: "front" },
  rchest: { label: "Right chest", view: "front" },
  lsleeve: { label: "Left sleeve", view: "front" },
  rsleeve: { label: "Right sleeve", view: "front" },
  back: { label: "Back", view: "back" },
};

// Clothing colours (name + colour code). White shows the real photo; other colours show a drawn garment.
const GARMENT_COLORS = [
  { name: "White", hex: "#FFFFFF" }, { name: "Black", hex: "#1F1F1F" }, { name: "Navy Blue", hex: "#1B2A4A" },
  { name: "Royal Blue", hex: "#1F4FBF" }, { name: "Red", hex: "#C62828" }, { name: "Maroon", hex: "#6D1B2B" },
  { name: "Grey Melange", hex: "#9E9E9E" }, { name: "Bottle Green", hex: "#1E5631" }, { name: "Yellow", hex: "#F5C518" },
];
const HOODIE_COLORS = [
  { name: "White", hex: "#FFFFFF" }, { name: "Black", hex: "#1F1F1F" }, { name: "Grey Melange", hex: "#9E9E9E" },
  { name: "Navy Blue", hex: "#1B2A4A" },
];
// Real clothing photos (a style's "cover" / "coverByColor") with each print position marked on them,
// so the customer's design is shown on that same photo: [left, top, width, height] in % of the photo
const GARMENT_SHOTS = {
  "image/kangaroohoddie.jpg": { ar: "736 / 1104", front: [33.5, 34.5, 33, 19], lchest: [57, 35, 11, 7.5], rchest: [32, 35, 11, 7.5], lsleeve: [81, 38, 9, 7], rsleeve: [9, 38, 9, 7] },
  "image/whiteh2.jpg": { ar: "556 / 741", front: [33, 33, 34, 24], lchest: [57, 29, 11, 8], rchest: [32, 29, 11, 8], lsleeve: [82, 38, 10, 8], rsleeve: [8, 38, 10, 8] },
  "image/greyh2.jpg": { ar: "1 / 1", front: [35, 31, 30, 24], lchest: [55.5, 29, 10, 9], rchest: [34.5, 29, 10, 9], lsleeve: [78.5, 40, 10, 9], rsleeve: [11.5, 40, 10, 9] },
  "image/navyh2.jpg": { ar: "1 / 1", front: [33.5, 30.5, 31, 28], lchest: [55, 30, 10, 9], rchest: [36, 30, 10, 9], lsleeve: [71, 34, 9, 9], rsleeve: [18, 39, 9, 9] },
  "image/zipperhoddie.jpg": { ar: "659 / 879", front: [30.5, 28.5, 38, 25], lchest: [55, 27, 12, 9], rchest: [33, 27, 12, 9], lsleeve: [79, 38, 13, 9], rsleeve: [8, 38, 13, 9] },
  "image/whiteh1.jpg": { ar: "1 / 1", front: [35, 37.5, 31, 24], lchest: [55, 36, 10, 8.5], rchest: [37, 36, 10, 8.5], lsleeve: [74, 38, 9, 9], rsleeve: [17, 38, 9, 9] },
  "image/greyh1.jpg": { ar: "1122 / 1402", front: [30.5, 30, 39, 27], lchest: [56, 29, 12, 9], rchest: [32, 29, 12, 9], lsleeve: [82, 33, 12, 9], rsleeve: [6, 33, 12, 9] },
  "image/navyh1.jpg": { ar: "1122 / 1402", front: [30.5, 30, 39, 27], lchest: [56, 29, 12, 9], rchest: [32, 29, 12, 9], lsleeve: [82, 33, 12, 9], rsleeve: [6, 33, 12, 9] },
};

// Heart collage wall clock (your own photo). Each slot is one heart window: [centre left %, centre top %, size %, rotation°]
const HEART_CLOCK = {
  src: "image/wallclock.jpg", ar: "1 / 1",
  slots: [[49.3, 23.8, 25, 0], [69.8, 29.6, 25, 45], [76.4, 50.5, 25, 90], [69.9, 71.3, 25, 135],
    [49.3, 77.2, 25, 180], [29, 71.3, 25, 225], [22.2, 50.5, 25, 270], [26.8, 29.8, 25, 315]],
};

// LED pillow photos (your own). box = where the customer's design goes, in % (left, top, width, height)
const LED_SQUARE = { src: "image/led-pillow-square.jpg", ar: "1 / 1", box: [21.5, 23.3, 54.3, 55.8], cls: "led" };
const LED_HEART = { src: "image/led-pillow-heart.jpg", ar: "1 / 1", box: [21.8, 27.6, 56, 49.4], cls: "led heart" };

// The white sipper photo: its own sunflower design shows until the customer adds a photo or name, then theirs is printed over it
const BOTTLE_SIPPER = { src: "image/sipper.jpg", ar: "1 / 1", box: [40, 39, 24.2, 44], cls: "sipper", bare: true };

// Mobile cases: brands and models customers can pick from (newest first).
// Edit these lists to match the models you can supply. Model names are shown after the brand, e.g. "Samsung" + "Galaxy S25".
const PHONE_BRANDS = [
  { key: "apple", name: "Apple", models: ["iPhone 18 Pro Max", "iPhone 18 Pro", "iPhone 17 Pro Max", "iPhone 17 Pro", "iPhone 17 Air", "iPhone 17", "iPhone 17e", "iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16 Plus", "iPhone 16", "iPhone 16e", "iPhone 15 Pro Max", "iPhone 15", "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14 Plus", "iPhone 14", "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13", "iPhone 13 Mini", "iPhone 12 Pro Max", "iPhone 12 Pro", "iPhone 12", "iPhone 12 Mini", "iPhone 11 Pro Max", "iPhone 11 Pro", "iPhone 11"] },
  { key: "samsung", name: "Samsung", models: ["Galaxy S25 Ultra", "Galaxy S25+", "Galaxy S25", "Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24", "Galaxy S24 FE", "Galaxy S23 Ultra", "Galaxy S23", "Galaxy S23 FE", "Galaxy A56", "Galaxy A55", "Galaxy A36", "Galaxy A35", "Galaxy A26", "Galaxy A25", "Galaxy A16", "Galaxy A15", "Galaxy M55", "Galaxy M35", "Galaxy M15", "Galaxy F55"] },
  { key: "oneplus", name: "OnePlus", models: ["13", "13R", "12", "12R", "11", "11R", "Nord 5", "Nord CE5", "Nord 4", "Nord CE4", "Nord CE4 Lite", "Nord 3", "Nord CE3"] },
  { key: "redmi", name: "Redmi", models: ["Note 14 Pro+", "Note 14 Pro", "Note 14", "Note 13 Pro+", "Note 13 Pro", "Note 13", "14C", "13C", "13", "A4"] },
  { key: "xiaomi", name: "Xiaomi", models: ["15", "14", "14 Civi"] },
  { key: "poco", name: "Poco", models: ["F7", "F6", "X7 Pro", "X7", "X6 Pro", "X6", "M7 Pro", "M6 Pro", "M6", "C75"] },
  { key: "vivo", name: "Vivo", models: ["X200 Pro", "X200", "X100 Pro", "V50", "V40 Pro", "V40", "V30 Pro", "V30", "T4", "T3 Ultra", "T3", "Y58", "Y29", "Y28"] },
  { key: "realme", name: "Realme", models: ["GT 7 Pro", "GT 6", "14 Pro+", "14 Pro", "13 Pro+", "13 Pro", "13", "12 Pro+", "12 Pro", "P3 Pro", "P2 Pro", "Narzo 70 Pro", "C75", "C65"] },
  { key: "oppo", name: "Oppo", models: ["Find X8 Pro", "Reno 13 Pro", "Reno 13", "Reno 12 Pro", "Reno 12", "Reno 11 Pro", "F29 Pro", "F27 Pro+", "K13", "A3 Pro", "A79"] },
  { key: "iqoo", name: "iQOO", models: ["13", "12", "Neo 10R", "Neo 9 Pro", "Z10", "Z9s", "Z9", "Z9x"] },
  { key: "google", name: "Google", models: ["Pixel 10 Pro XL", "Pixel 10 Pro", "Pixel 10", "Pixel 9 Pro XL", "Pixel 9 Pro", "Pixel 9", "Pixel 9a", "Pixel 8 Pro", "Pixel 8", "Pixel 8a", "Pixel 7a"] },
  { key: "nothing", name: "Nothing", models: ["Phone (3)", "Phone (3a) Pro", "Phone (3a)", "Phone (2)", "Phone (2a) Plus", "Phone (2a)", "Phone (1)", "CMF Phone 2 Pro", "CMF Phone 1"] },
  { key: "motorola", name: "Motorola", models: ["Edge 60 Pro", "Edge 60 Fusion", "Edge 50 Pro", "Edge 50 Fusion", "Edge 50 Neo", "Moto G85", "Moto G64", "Moto G45", "Moto G35"] },
  { key: "infinix", name: "Infinix", models: ["GT 20 Pro", "Zero 40", "Note 40 Pro", "Hot 50", "Smart 8"] },
];

// Camera layouts on the back of phones (used by the case preview, the 3D view and the model list).
// All sizes are fractions of the phone width, from its top-left corner:
// box = [left, top, width, height, "rect" | "round" | "pill", corner] (null = separate lenses with no island),
// lenses = [[x, y]…], lr = lens radius, flash = [x, y]
const CASE_CAMS = {
  // iPhone 11–16 Pro: square island, three lenses in a triangle
  sq3: { box: [0.06, 0.05, 0.42, 0.42, "rect"], lenses: [[0.17, 0.16], [0.17, 0.36], [0.36, 0.26]], lr: 0.085, flash: [0.37, 0.11] },
  // iPhone 13–15: square island, two lenses on a diagonal
  sq2d: { box: [0.06, 0.05, 0.42, 0.42, "rect"], lenses: [[0.17, 0.16], [0.36, 0.36]], lr: 0.085, flash: [0.37, 0.13] },
  // iPhone 11–12: square island, two lenses one above the other
  sq2v: { box: [0.06, 0.05, 0.42, 0.42, "rect"], lenses: [[0.17, 0.16], [0.17, 0.36]], lr: 0.085, flash: [0.36, 0.16] },
  // iPhone 17 Pro / 18 Pro: camera plateau across the whole top
  plateau: { box: [0, 0.04, 1, 0.38, "rect", 0.06], lenses: [[0.16, 0.14], [0.16, 0.32], [0.34, 0.23]], lr: 0.08, flash: [0.82, 0.13] },
  // iPhone 17 Air: thin bar across the top with one lens
  bar1: { box: [0, 0.06, 1, 0.17, "rect", 0.03], lenses: [[0.16, 0.145]], lr: 0.065, flash: [0.32, 0.145] },
  // iPhone 16 / 17, OnePlus Nord, Vivo V40 / V50: tall pill with two lenses
  pill2v: { box: [0.06, 0.05, 0.22, 0.44, "pill"], lenses: [[0.17, 0.16], [0.17, 0.38]], lr: 0.08, flash: [0.36, 0.16] },
  // iPhone 16e / 17e: one lens, no island
  single: { box: null, lenses: [[0.15, 0.13]], lr: 0.085, flash: [0.15, 0.28] },
  // Samsung Galaxy S, most A / M / F models: three separate lenses down the left
  vert3: { box: null, lenses: [[0.16, 0.15], [0.16, 0.33], [0.16, 0.51]], lr: 0.075, flash: [0.32, 0.15] },
  // Two big separate lenses down the left
  vert2: { box: null, lenses: [[0.17, 0.17], [0.17, 0.4]], lr: 0.095, flash: [0.35, 0.17] },
  // Samsung Galaxy S Ultra: three big lenses plus a second column
  ultra: { box: null, lenses: [[0.15, 0.14], [0.15, 0.31], [0.15, 0.48], [0.33, 0.235], [0.33, 0.4]], lr: 0.07, flash: [0.33, 0.1] },
  // Samsung Galaxy A26 / A36 / A56: raised pill island with three lenses
  pill3v: { box: [0.06, 0.05, 0.22, 0.62, "pill"], lenses: [[0.17, 0.16], [0.17, 0.34], [0.17, 0.52]], lr: 0.075, flash: [0.36, 0.16] },
  // OnePlus 11–13, Xiaomi 14 Civi, Redmi A4 / 14C: round module towards the left
  roundL: { box: [0.06, 0.05, 0.46, 0.46, "round"], lenses: [[0.2, 0.19], [0.38, 0.19], [0.29, 0.36]], lr: 0.075, flash: [0.6, 0.1] },
  // Vivo X, Realme number series, Oppo Find: big round module in the middle
  roundC: { box: [0.24, 0.06, 0.52, 0.52, "round"], lenses: [[0.39, 0.21], [0.61, 0.21], [0.5, 0.42]], lr: 0.08, flash: [0.66, 0.4] },
  // Xiaomi 14 / 15: square island with three lenses and the flash in a 2 × 2 grid
  sq4: { box: [0.06, 0.05, 0.44, 0.44, "rect"], lenses: [[0.18, 0.17], [0.38, 0.17], [0.18, 0.37]], lr: 0.08, flash: [0.38, 0.37] },
  // Big squircle island (Redmi Note 14, Motorola Edge, Oppo Reno 13, iQOO 13, Realme GT…)
  sqbig: { box: [0.06, 0.05, 0.5, 0.5, "rect"], lenses: [[0.2, 0.19], [0.42, 0.19], [0.2, 0.41]], lr: 0.085, flash: [0.42, 0.41] },
  // Tall rectangle island with three lenses (Redmi Note 13, Moto G, iQOO Z9…)
  rect3: { box: [0.06, 0.05, 0.26, 0.6, "rect"], lenses: [[0.19, 0.17], [0.19, 0.35], [0.19, 0.53]], lr: 0.075, flash: [0.41, 0.13] },
  // Google Pixel 9 Pro / 10: floating visor with three lenses
  visor: { box: [0.06, 0.22, 0.88, 0.17, "pill"], lenses: [[0.2, 0.305], [0.38, 0.305], [0.56, 0.305]], lr: 0.065, flash: [0.8, 0.305] },
  // Google Pixel 9: floating visor with two lenses
  visor2: { box: [0.06, 0.22, 0.88, 0.17, "pill"], lenses: [[0.22, 0.305], [0.42, 0.305]], lr: 0.065, flash: [0.8, 0.305] },
  // Google Pixel 7a / 8 / 8a: bar from edge to edge, two lenses
  bar2: { box: [0, 0.22, 1, 0.17, "rect", 0.02], lenses: [[0.2, 0.305], [0.4, 0.305]], lr: 0.065, flash: [0.8, 0.305] },
  // Google Pixel 8 Pro: bar from edge to edge, three lenses
  bar3: { box: [0, 0.22, 1, 0.17, "rect", 0.02], lenses: [[0.2, 0.305], [0.38, 0.305], [0.56, 0.305]], lr: 0.065, flash: [0.8, 0.305] },
  // Google Pixel 9a: flat, two small lenses side by side
  flat2h: { box: [0.06, 0.06, 0.36, 0.15, "pill"], lenses: [[0.15, 0.135], [0.33, 0.135]], lr: 0.06, flash: [0.5, 0.135] },
  // Nothing Phone (3a): wide pill in the middle with three lenses
  pillH3: { box: [0.22, 0.06, 0.56, 0.18, "pill"], lenses: [[0.34, 0.15], [0.5, 0.15], [0.66, 0.15]], lr: 0.065, flash: [0.85, 0.15] },
  // Nothing Phone (1) / (2) / (2a), CMF Phone 1: pill with two lenses side by side
  pillH2: { box: [0.06, 0.06, 0.42, 0.18, "pill"], lenses: [[0.17, 0.15], [0.37, 0.15]], lr: 0.07, flash: [0.56, 0.15] },
};
// Which layout each model has: per brand, the first pattern that matches the model name wins.
// Edit or add a line here if a phone looks wrong (patterns are lower case).
const PHONE_CAMS = {
  apple: [[/1[78] pro/, "plateau"], [/air/, "bar1"], [/1[67]e$/, "single"], [/1[67]( plus)?$/, "pill2v"], [/pro/, "sq3"], [/1[345]( plus| mini)?$/, "sq2d"], [/1[12]( mini)?$/, "sq2v"]],
  samsung: [[/ultra/, "ultra"], [/a(26|36|56)/, "pill3v"], [/./, "vert3"]],
  oneplus: [[/nord 3|nord ce3/, "vert2"], [/nord/, "pill2v"], [/./, "roundL"]],
  redmi: [[/note 14/, "sqbig"], [/a4|14c/, "roundL"], [/13c/, "rect3"], [/^13$/, "vert2"], [/./, "vert3"]],
  xiaomi: [[/civi/, "roundL"], [/./, "sq4"]],
  poco: [[/f6/, "vert2"], [/c75|m6$/, "roundC"], [/./, "sqbig"]],
  vivo: [[/x\d/, "roundC"], [/v(40|50)|t3 ultra/, "pill2v"], [/v30|t3$/, "sqbig"], [/./, "roundC"]],
  realme: [[/gt|c65/, "sqbig"], [/./, "roundC"]],
  oppo: [[/find/, "roundC"], [/reno 13|k13/, "sqbig"], [/reno 1[12]/, "pill2v"], [/a79/, "vert2"], [/./, "roundC"]],
  iqoo: [[/neo/, "pill2v"], [/z9/, "rect3"], [/./, "sqbig"]],
  google: [[/9a/, "flat2h"], [/9 pro|10/, "visor"], [/pixel 9/, "visor2"], [/8 pro/, "bar3"], [/./, "bar2"]],
  nothing: [[/cmf phone 2/, "vert3"], [/\(3a\)|\(3\)/, "pillH3"], [/./, "pillH2"]],
  motorola: [[/edge/, "sqbig"], [/./, "rect3"]],
  infinix: [[/note/, "roundC"], [/./, "sqbig"]],
};
function camFor(brand, model) {
  const m = model.toLowerCase();
  const hit = (PHONE_CAMS[brand] || []).find(([re]) => re.test(m));
  return hit ? hit[1] : "sqbig";
}
// The camera parts as SVG shapes (100 units = the phone width)
function camShapes(cam) {
  const c = CASE_CAMS[cam] || CASE_CAMS.sqbig;
  const u = (n) => +(n * 100).toFixed(1);
  let box = "";
  if (c.box) {
    const [x, y, w, h, shape, corner] = c.box;
    const r = shape === "rect" ? (corner ?? Math.min(w, h) * 0.24) : Math.min(w, h) / 2;
    box = shape === "round"
      ? `<circle cx="${u(x + w / 2)}" cy="${u(y + h / 2)}" r="${u(w / 2)}" class="cam-box"/>`
      : `<rect x="${u(x)}" y="${u(y)}" width="${u(w)}" height="${u(h)}" rx="${u(r)}" class="cam-box"/>`;
  }
  const lenses = c.lenses.map(([x, y]) => `<circle cx="${u(x)}" cy="${u(y)}" r="${u(c.lr)}" class="cam-lens"/><circle cx="${u(x)}" cy="${u(y)}" r="${u(c.lr * 0.42)}" class="cam-glass"/>`).join("");
  return `${box}${lenses}<circle cx="${u(c.flash[0])}" cy="${u(c.flash[1])}" r="2.6" class="cam-flash"/>`;
}
// The camera drawn on the case preview (laid over the print, sized by the case width)
const caseCamSVG = (cam) => `<svg class="case-cam" viewBox="0 0 100 100" aria-hidden="true">${camShapes(cam)}</svg>`;
// Small picture of the back of a phone, for the model list
const phoneThumbSVG = (cam) => `<svg class="phone-thumb" viewBox="0 0 100 205" aria-hidden="true"><rect x="1.5" y="1.5" width="97" height="202" rx="16" class="thumb-body"/>${camShapes(cam)}</svg>`;

// Mug colour choices (name + colour code)
const MUG_COLORS_PATCH = [
  { name: "Black", hex: "#1F1F1F" }, { name: "Sky Blue", hex: "#7EC8E3" }, { name: "Yellow", hex: "#F5C518" },
];
const MUG_COLORS_INNER = [
  { name: "Red", hex: "#D62828" }, { name: "Green", hex: "#2A9D4B" }, { name: "Blue", hex: "#1F5FBF" },
  { name: "Yellow", hex: "#F5C518" }, { name: "Pink", hex: "#F28DB2" }, { name: "Orange", hex: "#F28C28" },
];
const MUG_COLORS_TONE = [
  { name: "Black", hex: "#1F1F1F" }, { name: "Sky Blue", hex: "#7EC8E3" }, { name: "Red", hex: "#D62828" },
  { name: "Pink", hex: "#F28DB2" }, { name: "Mint Green", hex: "#98DDCA" }, { name: "Yellow", hex: "#F5C518" },
  { name: "Orange", hex: "#F28C28" }, { name: "Dark Blue", hex: "#1B2A6B" }, { name: "Maroon", hex: "#7A1F2B" },
];

// Personalise pages – one entry per product, opened as customize.html?item=KEY
// types = options the customer picks (size, material…) with prices in ₹
const SIZES = ["S", "M", "L", "XL", "XXL"];
const PRODUCT_PAGES = {
  frames: {
    name: "Photo Frame", title: "Photo Frames", shape: "frame", photo: { src: "image/mockups/frame.jpg", ar: "800 / 600", box: [12.6, 18.7, 74.8, 55.8] }, typeLabel: "Choose size",
    intro: "Choose a size, upload your favourite photo and we print it on a premium acrylic frame — ready for your wall or table.",
    about: "Your photo is printed on premium clear acrylic for a glossy, glass-like finish with vivid colours. Comes ready to hang or stand.",
    types: [
      { label: "8 × 6 in", note: "Table size", price: 549 },
      { label: "12 × 9 in", note: "Wall or table", price: 0 },
      { label: "16 × 12 in", note: "Wall size", price: 0 },
      { label: "24 × 18 in", note: "Large wall size", price: 0 },
    ],
    details: {
      highlights: [
        { title: "Glass-like finish", text: "Printed on crystal-clear acrylic for a glossy, gallery-style look that makes colours pop." },
        { title: "Wall or table", text: "Hang it on the wall or stand it on a table, desk or shelf." },
        { title: "Vivid, fade-resistant print", text: "Sharp, bright colours that keep your memory looking new for years." },
        { title: "Gift-ready", text: "Packed safely so it arrives perfect — a lovely gift for any occasion." },
      ],
      specs: [
        ["Material", "Premium clear acrylic"],
        ["Finish", "Glossy"],
        ["Sizes", "8 × 6, 12 × 9, 16 × 12, 24 × 18 in"],
        ["Mounting", "Wall hanging or table stand"],
        ["Print", "Full-colour photo print"],
      ],
      care: ["Wipe with a soft, dry microfibre cloth", "Avoid harsh cleaners and rough cloths", "Keep away from direct sunlight for long periods"],
      faqs: [
        ["Which photos work best?", "Clear, well-lit photos taken on a phone or camera. Avoid screenshots and very small images."],
        ["Can I hang it on the wall?", "Yes — the frame can be hung on the wall or placed on a table."],
        ["Is the acrylic easy to scratch?", "Acrylic is durable for everyday use. Clean it with a soft cloth to keep it scratch-free."],
      ],
    },
  },
  clocks: {
    name: "Wall Clock", title: "Wall Clocks", shape: "clock", photo: { src: "image/mockups/clock.jpg", ar: "1 / 1", box: [10.8, 10.8, 78.4, 78.4] }, typeLabel: "Choose style & size",
    intro: "Turn your favourite photos into a wall clock. Choose a style, upload a photo (or a different photo for every heart) and see it on your clock.",
    about: "Photo wall clocks with a silent, non-ticking movement — a heart collage clock with eight photos, or a round clock with one photo on the dial. Battery not included.",
    // group = style button. A type's "collage" shows the real product photo with the customer's photo in every window.
    types: [
      { label: "Heart collage clock", note: "8 heart-shaped photos", price: 0, group: "Heart Collage", collage: HEART_CLOCK },
      { label: "10 in round", note: "Silent movement", price: 0, group: "Round Photo" },
      { label: "12 in round", note: "Silent movement", price: 0, group: "Round Photo" },
      { label: "14 in round", note: "Silent movement", price: 0, group: "Round Photo" },
    ],
    details: {
      highlights: [
        { title: "Heart collage or round", text: "Eight heart-shaped photos around the dial, or one favourite photo filling a round clock face." },
        { title: "Silent movement", text: "No ticking sound — perfect for bedrooms, living rooms and offices." },
        { title: "See it before you order", text: "Upload a photo and see it on your clock straight away — even in 3D." },
        { title: "Ready to hang", text: "Comes ready to hang — just add a battery." },
      ],
      specs: [
        ["Styles", "Heart collage (8 photos) or round (1 photo)"],
        ["Round sizes", "10, 12 and 14 inch"],
        ["Movement", "Silent, non-ticking"],
        ["Power", "1 × AA battery (not included)"],
        ["Print", "Full-colour photo print"],
      ],
      care: ["Dust with a soft, dry cloth", "Keep away from water and direct sunlight", "Replace the battery when the clock slows down"],
      faqs: [
        ["Does the clock tick?", "No, it has a silent movement, so there is no ticking sound."],
        ["Is a battery included?", "No — it uses one AA battery, available at any store."],
        ["Will the hands cover my photo?", "The hands are slim, so your photo stays clearly visible."],
        ["Can each heart have a different photo?", "Yes. Tap a heart and upload a photo just for it, or choose up to 8 photos at once and they fill the hearts in order. Each heart has its own zoom, position and filters."],
      ],
    },
  },
  mugs: {
    name: "Photo Mug", title: "Photo Mugs", shape: "mug", photo: { src: "image/mockups/mug.jpg", ar: "700 / 590", box: [19.4, 20.7, 43.1, 61.5] }, typeLabel: "Choose mug type",
    designs: PHOTO_ONLY, sample: "", direct: true,
    intro: "Choose your mug type and colour, upload your photo and add a name — we print it and deliver it to your door.",
    about: "Premium photo mugs printed with vivid, long-lasting colours. Choose from classic white, colourful patch and inner-colour mugs, heart-handle and two- or three-tone mugs, couple sets, shiny golden and silver mugs, and frosted glass and beer mugs.",
    // Each type: group = mug-type button above the designs. "mug" = how the preview mug is drawn
    // (body, inner, handle, rim colours; heart handle, patch, glass, pair). "$c" = the colour the customer picks.
    // Types without "mug" use the real mug photo.
    types: [
      { label: "White Mug", note: "Classic 11 oz ceramic", price: 299, group: "White Mug" },
      { label: "Patch Mug", note: "Coloured mug, white print patch", price: 0, group: "Patch Mug",
        colorLabel: "Mug colour", colors: MUG_COLORS_PATCH, mug: { body: "$c", inner: "$c", handle: "$c", patch: true } },
      { label: "Inner Colour", note: "Coloured inside & handle", price: 0, group: "Inner Colour",
        colorLabel: "Inner colour", colors: MUG_COLORS_INNER, mug: { inner: "$c", handle: "$c" } },
      { label: "White Heart Handle Mug", note: "Heart-shaped handle", price: 0, group: "Heart Handle",
        mug: { heart: true } },
      { label: "White Inner Heart Handle Mug", note: "Handle with a heart-shaped opening", price: 0, group: "Heart Handle",
        mug: { innerHeart: true } },
      { label: "2 Tone Mug", note: "Coloured inside & handle", price: 0, group: "2 & 3 Tone",
        colorLabel: "Colour", colors: MUG_COLORS_TONE, mug: { inner: "$c", handle: "$c" } },
      { label: "3 Tone Mug – Heart Handle", note: "Coloured inside, rim & heart handle", price: 0, group: "2 & 3 Tone",
        colorLabel: "Colour", colors: MUG_COLORS_TONE, mug: { inner: "$c", handle: "$c", rim: "$c", heart: true } },
      { label: "White Couple Mug (Set)", note: "Set of 2 mugs", price: 0, group: "Couple Set",
        mug: { pair: true } },
      { label: "Golden Mug", note: "Shiny metallic gold", price: 0, group: "Golden & Silver",
        mug: { body: "linear-gradient(90deg,#8C6A1C,#E9CB6B 35%,#FFF1B8 48%,#C99A2E 70%,#7A5A14)", inner: "#C99A2E", handle: "#D4AF37", patch: true } },
      { label: "Silver Mug", note: "Shiny metallic silver", price: 0, group: "Golden & Silver",
        mug: { body: "linear-gradient(90deg,#7D8288,#D9DDE1 35%,#FFFFFF 48%,#B4B9BF 70%,#6E7379)", inner: "#B4B9BF", handle: "#C9CDD2", patch: true } },
      { label: "Frosted Beer Mug", note: "Frosted glass beer mug", price: 0, group: "Frosted Glass",
        mug: { glass: true, tall: true } },
      { label: "Frosted Glass Mug", note: "Frosted glass coffee mug", price: 0, group: "Frosted Glass",
        mug: { glass: true } },
    ],
    details: {
      highlights: [
        { title: "12 mug styles", text: "White, patch, inner colour, heart handle, 2 & 3 tone, couple set, golden, silver and frosted glass." },
        { title: "Pick your colour", text: "Patch, inner-colour and tone mugs come in a range of bright colours." },
        { title: "Vivid, long-lasting print", text: "Your photo is printed in sharp, glossy colour that lasts." },
        { title: "Perfect gift", text: "Birthdays, anniversaries, Valentine's, Mother's and Father's Day — a mug suits every occasion." },
      ],
      specs: [
        ["Material", "Ceramic (frosted mugs: glass)"],
        ["Capacity", "11 oz (325 ml) standard mugs"],
        ["Print", "Full-colour photo print"],
        ["Styles", "12 styles — see the options above"],
        ["Packaging", "Safe, breakage-proof box"],
      ],
      care: ["Hand wash gently for the longest life", "Avoid scrubbing the print with abrasive pads", "Golden and silver mugs are not microwave safe"],
      faqs: [
        ["Which mug type should I choose?", "A white mug is the classic choice. For a pop of colour try patch, inner-colour or tone mugs; for a special gift try golden, silver or a couple set."],
        ["Can I add a name or message?", "Yes — type it in the designer and see it on the mug instantly."],
        ["Is the mug microwave safe?", "Ceramic mugs are. Golden and silver mugs have a metallic finish and should not go in the microwave."],
      ],
    },
  },
  magicmugs: {
    name: "Magic Photo Mug", title: "Magic Photo Mugs", shape: "mug", typeLabel: "Choose mug",
    // bare: the real magic mug photo shows as it is until the customer uploads; then their photo goes on the mug
    photo: { src: "image/magic.jpg", ar: "1 / 1", box: [31.8, 38.4, 43.8, 55.2], cls: "magic", bare: true },
    designs: PHOTO_ONLY, sample: "", direct: true,
    intro: "Add hot or cold water to see the magic.",
    about: "A colour-changing magic mug printed with your photo and name. Pour in a drink and watch your photo appear — a fun surprise gift for birthdays, anniversaries and friends.",
    types: [
      { label: "Magic Mug – 11 oz", note: "Colour-changing ceramic", price: 0 },
    ],
    details: {
      highlights: [
        { title: "A magical reveal", text: "The mug looks plain until you pour in a drink — then your photo appears." },
        { title: "Hot or cold", text: "Add hot or cold water to see the magic happen." },
        { title: "Your photo & name", text: "Print a favourite photo with a name or short message." },
        { title: "A gift that surprises", text: "Fun for birthdays, anniversaries and friends." },
      ],
      specs: [
        ["Material", "Colour-changing ceramic"],
        ["Capacity", "11 oz (325 ml)"],
        ["Print", "Full-colour photo print"],
        ["Packaging", "Safe, breakage-proof box"],
      ],
      care: ["Hand wash only — no dishwasher", "Not microwave safe", "Avoid scrubbing the outside with abrasive pads"],
      faqs: [
        ["How does the magic mug work?", "A special coating hides the photo. Pour in a drink and the coating changes, revealing your photo."],
        ["Can I put it in the microwave?", "No — please hand wash and avoid the microwave to protect the magic coating."],
        ["Will the magic effect last?", "Yes, with gentle hand washing the effect lasts a long time."],
      ],
    },
  },
  bottles: {
    name: "Sipper Bottle", title: "Sipper & Travel Bottles", shape: "bottle", typeLabel: "Choose bottle",
    photo: BOTTLE_SIPPER,
    intro: "Sipper bottles and travel mugs printed with your photo and name — perfect for school, office, gym and travel.",
    about: "Durable 750 ml sipper bottles in classic, straw cap, sports cap, flip cap and silver styles, plus a silver travelling mug for tea and coffee on the go. Printed with your photo, name or logo — a useful gift for kids, friends, staff and teams.",
    // group = style button above the designs; each style shows its own bottle photo
    types: [
      { label: "Sipper Bottle 750 ml", note: "Classic cap", price: 499, group: "Sipper Bottles" },
      { label: "Sipper Bottle 750 ml – Straw Cap", note: "Sip through a straw", price: 0, group: "Sipper Bottles" },
      { label: "Sipper Bottle 750 ml – Sports Cap", note: "Push-pull sports cap", price: 0, group: "Sipper Bottles" },
      { label: "Sipper Bottle 750 ml – Flip Cap", note: "One-touch flip cap", price: 0, group: "Sipper Bottles" },
      { label: "Sipper Bottle 750 ml – Silver", note: "Silver finish", price: 0, group: "Silver Sipper" },
      { label: "Travelling Mug – Silver", note: "With lid, for tea & coffee", price: 0, group: "Travelling Mug" },
    ],
    details: {
      highlights: [
        { title: "Take it everywhere", text: "School, office, gym or travel — a bottle that's unmistakably yours." },
        { title: "Choose your cap", text: "Classic, straw, sports or flip cap — or go for the silver sipper or travelling mug." },
        { title: "Your photo & name", text: "Printed with your photo, name or logo so it never gets mixed up." },
        { title: "Great for teams", text: "A useful gift for kids, staff, clubs and events — bulk orders welcome." },
      ],
      specs: [
        ["Capacity", "750 ml sipper bottles"],
        ["Cap options", "Classic, straw, sports, flip cap"],
        ["Also available", "Silver sipper, silver travelling mug"],
        ["Print", "Full-colour photo print"],
      ],
      care: ["Hand wash with warm, soapy water", "Do not put in the dishwasher or microwave", "Wipe the print gently — don't scrub it"],
      faqs: [
        ["Which cap should I choose?", "Straw and flip caps are easy for kids; sports caps are great for the gym; the classic cap suits everyday use."],
        ["Can I order bottles for my team or school?", "Yes — message us on WhatsApp for bulk pricing."],
        ["Is the travelling mug good for hot drinks?", "Yes, it comes with a lid and is made for tea and coffee on the go."],
      ],
    },
  },
  cases: {
    name: "Mobile Case", title: "Mobile Cases", shape: "case", typeLabel: "Choose case type",
    phones: PHONE_BRANDS,
    // One design only: the customer's photo across the whole case (name is optional)
    designs: PHOTO_ONLY,
    sample: "",
    intro: "Put your photo on your phone. Choose your phone brand and model, then upload your photo.",
    about: "Custom mobile cases made just for you — print a favourite photo, your name, a logo or one of our ready designs. Every case is made for your exact phone model, printed with vivid, long-lasting colours, and checked before it is packed and shipped. A thoughtful gift for friends, couples and family, or a fresh new look for your own phone.",
    extra: { label: "Your phone model", placeholder: "e.g. iPhone 13, Redmi Note 12", required: true },
    types: [
      { label: "Hard case", note: "Slim, glossy print", price: 299 },
      { label: "Soft case", note: "Flexible silicone", price: 0 },
      { label: "Glass case", note: "Toughened glass back", price: 0 },
    ],
    details: {
      highlights: [
        { title: "Your photo, your case", text: "Print a favourite photo, a name, a logo or one of our ready designs — no design skills needed." },
        { title: "Vivid, long-lasting print", text: "Sharp, bright colours printed to handle everyday use without fading or peeling." },
        { title: "Made for your model", text: "Each case fits your exact phone, with precise cut-outs for the camera, buttons, ports and speakers." },
        { title: "Hard, soft or glass", text: "Pick a slim hard case, a flexible soft case or a premium glass-back case." },
      ],
      steps: [
        { title: "Choose your brand", text: "Pick your phone brand — Apple, Samsung, OnePlus, Redmi and more." },
        { title: "Choose your model", text: "Select your exact phone model so the case fits perfectly." },
        { title: "Upload your photo & order", text: "Upload your photo, add a name if you like, select hard, soft or glass, then add to cart or order on WhatsApp." },
      ],
      stepsNote: "Need help with your design? Message us on WhatsApp and we'll help you create it.",
      specs: [
        ["Case types", "Hard case, soft case, glass case"],
        ["Print", "Full-colour print on the back"],
        ["Cut-outs", "Camera, buttons, ports & speakers"],
        ["Phone models", "Most popular models — enter yours when ordering"],
        ["Personalise with", "Photo, name, logo or ready design"],
        ["Packaging", "Safe, protective packaging"],
      ],
      brands: PHONE_BRANDS.map((b) => b.name),
      brandsNote: "Don't see your phone? Message us on WhatsApp — we'll check if your model is available.",
      care: [
        "Remove the phone before cleaning the case",
        "Wipe with a soft, damp cloth and mild soap",
        "Avoid alcohol, harsh chemicals and abrasive cleaners",
        "Don't leave the case in hot sun for long periods",
      ],
      faqs: [
        ["How do I clean my mobile case?", "Take the phone out, wipe the case with a soft cloth dampened with mild soapy water, then dry it. Avoid alcohol and harsh cleaners."],
        ["Will the print fade or peel?", "No — the print is made for everyday use. With normal care, the colours stay bright and the print stays in place."],
        ["Can I still use the buttons, ports and camera?", "Yes. Every case has precise cut-outs, so buttons, charging port, speakers and camera all work normally."],
        ["What's the difference between hard, soft and glass cases?", "Hard cases are slim and rigid. Soft cases are flexible and grippy and absorb small bumps. Glass cases have a toughened glass back for a shiny, premium look."],
        ["My phone model isn't listed — what should I do?", "Type your exact model when ordering, or message us on WhatsApp and we'll confirm if we can make it."],
      ],
    },
  },
  keychains: {
    name: "Photo Keychain", title: "Keychains", shape: "keychain", typeLabel: "Choose shape",
    samplePhoto: "image/shivba-art.jpg",
    intro: "Carry your favourite memory everywhere. Choose MDF or metal, pick a shape, upload a photo and add a name.",
    about: "Personalised photo keychains in MDF wood or metal, in square, rectangle, round, heart and oval shapes — with a strong metal ring.",
    // group = MDF / Metal buttons; key = how the preview keychain is drawn (shape, metal edge or MDF wood edge)
    types: [
      { label: "MDF Keychain – Square", note: "Wooden MDF", price: 149, group: "MDF Keychain", key: { shape: "square" } },
      { label: "MDF Keychain – Rectangle", note: "Wooden MDF", price: 149, group: "MDF Keychain", key: { shape: "rect" } },
      { label: "MDF Keychain – Round", note: "Wooden MDF", price: 149, group: "MDF Keychain", key: { shape: "round" } },
      { label: "MDF Keychain – Heart", note: "Wooden MDF", price: 149, group: "MDF Keychain", key: { shape: "heart" } },
      { label: "MDF Keychain – Oval", note: "Wooden MDF", price: 149, group: "MDF Keychain", key: { shape: "oval" } },
      { label: "Metal Keychain – Rectangle", note: "Silver metal", price: 0, group: "Metal Keychain", key: { shape: "rect", metal: true } },
      { label: "Metal Keychain – Heart", note: "Silver metal", price: 0, group: "Metal Keychain", key: { shape: "heart", metal: true } },
      { label: "Metal Keychain – Round", note: "Silver metal", price: 0, group: "Metal Keychain", key: { shape: "round", metal: true } },
    ],
    details: {
      highlights: [
        { title: "MDF or metal", text: "Lightweight MDF wood with a natural edge, or premium silver metal." },
        { title: "Five shapes", text: "Square, rectangle, round, heart and oval in MDF; rectangle, heart and round in metal." },
        { title: "Strong ring", text: "A sturdy metal ring that holds your keys securely." },
        { title: "Great return gift", text: "Perfect for birthdays, weddings and events — bulk orders welcome." },
      ],
      specs: [
        ["Materials", "MDF wood or metal"],
        ["MDF shapes", "Square, rectangle, round, heart, oval"],
        ["Metal shapes", "Rectangle, heart, round"],
        ["Ring", "Metal key ring"],
        ["Print", "Full-colour photo print"],
        ["Bulk orders", "Available — message us on WhatsApp"],
      ],
      care: ["Wipe with a soft, dry cloth", "Keep MDF keychains away from water", "Avoid scratching the print with keys or sharp objects"],
      faqs: [
        ["What's the difference between MDF and metal?", "MDF is a light, wood-based board with a warm natural look. Metal keychains feel heavier and more premium, with a shiny silver finish."],
        ["Which shape should I choose?", "Rectangle and oval suit portrait photos, square and round suit close-up faces, and heart is perfect for couples."],
        ["Can I order keychains as return gifts?", "Yes — message us on WhatsApp for bulk pricing."],
      ],
    },
  },
  coasters: {
    name: "Photo Coaster", title: "Coasters", shape: "coaster", typeLabel: "Choose set",
    intro: "Photo coasters for your home or as a gift. Choose a set, upload a photo and add a name.",
    about: "Square photo coasters with a heat-resistant surface and non-slip base.",
    types: [
      { label: "Set of 2", note: "Square coasters", price: 0 },
      { label: "Set of 4", note: "Square coasters", price: 0 },
      { label: "Set of 6", note: "Square coasters", price: 0 },
    ],
    details: {
      highlights: [
        { title: "Your photos on the table", text: "Every cup of tea comes with a smile." },
        { title: "Heat-resistant top", text: "Protects your table from hot mugs and cold glasses." },
        { title: "Non-slip base", text: "Stays in place on any surface." },
        { title: "Sets of 2, 4 or 6", text: "Perfect for gifting or for your own home." },
      ],
      specs: [
        ["Shape", "Square"],
        ["Sets", "2, 4 or 6 coasters"],
        ["Surface", "Heat-resistant, glossy print"],
        ["Base", "Non-slip"],
      ],
      care: ["Wipe with a damp cloth", "Do not soak in water or put in the dishwasher"],
      faqs: [
        ["Can each coaster have a different photo?", "Yes — upload one photo here and send the others on WhatsApp after ordering."],
        ["Are they heat resistant?", "Yes, they're made to hold hot mugs safely."],
      ],
    },
  },
  cushions: {
    name: "Photo Cushion", title: "Cushions", shape: "cushion", cover: "image/cousin.jpg", coverFill: true, photo: { src: "image/mockups/cushion.jpg", ar: "1 / 1", box: [21.2, 23.1, 56.2, 55] }, typeLabel: "Choose style & size",
    intro: "Soft photo cushions and glowing LED photo pillows. Choose a style, upload a photo and add a name.",
    about: "Choose a classic soft-touch photo cushion, or a fluffy LED pillow that lights up your photo — available in square and heart shapes, with or without a remote. Filler included.",
    // group = style button above the designs; a type's own "photo" replaces the product photo in the preview
    types: [
      { label: "Cushion 12 × 12 in", note: "With filler", price: 499, group: "Photo Cushion" },
      { label: "Cushion 16 × 16 in", note: "With filler", price: 0, group: "Photo Cushion" },
      { label: "LED Square – with remote", note: "Glowing lights + remote", price: 0, group: "LED Pillow – Square", photo: LED_SQUARE },
      { label: "LED Square – without remote", note: "Glowing lights", price: 0, group: "LED Pillow – Square", photo: LED_SQUARE },
      { label: "LED Heart – with remote", note: "Glowing lights + remote", price: 0, group: "LED Pillow – Heart", photo: LED_HEART },
      { label: "LED Heart – without remote", note: "Glowing lights", price: 0, group: "LED Pillow – Heart", photo: LED_HEART },
    ],
    details: {
      highlights: [
        { title: "Soft & cuddly", text: "A plush cushion with your favourite photo printed on the front." },
        { title: "LED glow", text: "LED pillows light up your photo — a magical night light." },
        { title: "Square or heart", text: "Choose a square or heart-shaped LED pillow, with or without a remote." },
        { title: "Filler included", text: "Arrives ready to use — no extra filling needed." },
      ],
      specs: [
        ["Styles", "Photo cushion, LED pillow – square, LED pillow – heart"],
        ["Cushion sizes", "12 × 12 in, 16 × 16 in"],
        ["LED options", "With or without remote"],
        ["Filler", "Included"],
        ["Print", "Full-colour photo print"],
      ],
      care: ["Spot clean with a damp cloth", "Remove the LED unit before cleaning LED pillows", "Do not machine wash or iron the print"],
      faqs: [
        ["What does the remote do?", "The remote lets you switch the lights on and off and change the light effect without touching the pillow."],
        ["How is the LED pillow powered?", "It runs on batteries or a USB power source — ask us on WhatsApp for details of the model you choose."],
        ["Is the filler included?", "Yes, every cushion and pillow comes filled and ready to use."],
      ],
    },
  },
  lamps: {
    name: "Photo Lamp", title: "Photo Lamps", shape: "lamp", photo: { src: "image/mockups/lamp.jpg", ar: "730 / 970", box: [28.2, 13.9, 43.6, 66.5] }, typeLabel: "Choose lamp",
    intro: "Light up your memories. Choose a lamp, upload a photo and add a name.",
    about: "Photo lamp with a warm LED glow — a lovely night light and gift.",
    types: [
      { label: "Rotating Lamp", note: "Spins your photos", price: 0 },
      { label: "Warm Glow Lamp", note: "Soft warm light", price: 0 },
    ],
    details: {
      highlights: [
        { title: "Memories that glow", text: "Your photo lights up with a soft, warm LED glow." },
        { title: "Rotating or still", text: "A rotating lamp that spins your photos, or a calm warm-glow lamp." },
        { title: "Perfect night light", text: "Gentle light for bedrooms and living rooms." },
        { title: "A heartfelt gift", text: "Anniversaries, birthdays and housewarmings." },
      ],
      specs: [
        ["Types", "Rotating lamp, warm glow lamp"],
        ["Light", "Warm LED"],
        ["Print", "Full-colour photo print"],
      ],
      care: ["Switch off and unplug before cleaning", "Dust with a soft, dry cloth", "Keep away from water"],
      faqs: [
        ["Can I add more than one photo to the rotating lamp?", "Yes — upload one photo here and send the rest on WhatsApp after ordering."],
        ["Is it safe to leave on at night?", "Yes, it uses a low-heat LED that's made to be used as a night light."],
      ],
    },
  },
  tshirts: {
    name: "Photo T-Shirt", title: "T-Shirts", shape: "tshirt", cover: "image/tshirt.jpg", photo: { src: "image/mockups/tshirt.jpg", ar: "600 / 570", box: [34.2, 19.3, 31.7, 40.4] }, typeLabel: "Choose size",
    colorLabel: "T-shirt colour", colors: GARMENT_COLORS, designs: GARMENT_DESIGNS, sides: true,
    places: {
      front: { photo: [34.2, 19.3, 31.7, 40.4], drawn: [33, 24, 34, 36] },
      lchest: { photo: [55, 22, 12, 12], drawn: [58, 19, 13, 13] },
      rchest: { photo: [33, 22, 12, 12], drawn: [29, 19, 13, 13] },
      lsleeve: { photo: [83, 25, 9, 9], drawn: [84, 22, 10, 10] },
      rsleeve: { photo: [8, 25, 9, 9], drawn: [6, 22, 10, 10] },
      back: { drawn: [30, 16, 40, 46] },
    },
    intro: "Wear your memories. Choose a size and colour, upload a photo or logo for the front, back or both, then resize and place it exactly where you want.",
    about: "A soft, breathable unisex T-shirt printed with your photo, name or logo. Great for birthdays, couples, family trips, teams, events and businesses. Order one piece or many — bulk orders get special pricing.",
    types: SIZES.map((s) => ({ label: s, note: "", price: 399 })),
    // Detailed description shown below the designs. Text in [brackets] is for you to fill in.
    details: {
      highlights: [
        { title: "Bright, long-lasting print", text: "Your photo, logo or text is printed with high-quality inks that stay bright wash after wash." },
        { title: "Front, back or both", text: "Print on the chest, across the back, or on both sides — switch between Front and Back in the designer and add a photo to each." },
        { title: "Unisex regular fit", text: "A comfortable straight cut that suits men, women and teens. Sizes S to XXL." },
        { title: "Soft, breathable fabric", text: "[e.g. 100% cotton, 180 GSM] — gentle on the skin and comfortable to wear all day." },
      ],
      specs: [
        ["Fabric", "[e.g. 100% cotton / poly-cotton blend]"],
        ["Fabric weight", "[e.g. 180 GSM]"],
        ["Fit", "Unisex regular fit"],
        ["Neck & sleeves", "Round neck, half sleeves"],
        ["Print method", "[e.g. DTF / sublimation / screen print]"],
        ["Print area", "Front, back or both"],
        ["Colours", "White, Black, Navy, Royal Blue, Red, Maroon, Grey, Bottle Green, Yellow"],
        ["Minimum order", "1 piece"],
      ],
      sizeChart: {
        cols: ["Size", "Chest (in)", "Length (in)", "Shoulder (in)"],
        rows: [["S", 38, 27, 17], ["M", 40, 28, 18], ["L", 42, 29, 19], ["XL", 44, 30, 20], ["XXL", 46, 31, 21]],
        note: "Measured with the T-shirt laid flat. Tip: measure a T-shirt that fits you well and compare. [Edit to match your supplier's size chart.]",
      },
      bulk: [
        { qty: "1–9 pieces", price: 0 },
        { qty: "10–24 pieces", price: 0 },
        { qty: "25–49 pieces", price: 0 },
        { qty: "50+ pieces", price: 0 },
      ],
      care: [
        "Turn inside out before washing",
        "Machine or hand wash in cold water",
        "Do not bleach",
        "Do not iron directly on the print",
        "Dry in shade",
      ],
      faqs: [
        ["Can I print a logo instead of a photo?", "Yes. Upload your logo as a JPG or PNG — a high-resolution file with a plain background prints best."],
        ["Can I print on the back?", "Yes — front, back or both. Tap Back in the designer to flip the T-shirt and add a photo or text there."],
        ["Is there a minimum order?", "No, you can order a single T-shirt. Bulk orders for teams, events and businesses get special pricing."],
        ["Which size should I choose?", "Check the size chart on this page. Measure a T-shirt that fits you well, laid flat, and pick the closest size."],
      ],
    },
  },
  polos: {
    name: "Polo T-Shirt", title: "Polo T-Shirts", shape: "polo", cover: "image/polo.jpg", typeLabel: "Choose size",
    photo: { src: "image/mockups/polo.jpg", ar: "700 / 780", box: [55, 31.4, 12.9, 11.5] },
    colorLabel: "Polo colour", colors: GARMENT_COLORS, designs: GARMENT_DESIGNS, sides: true, startSide: "lchest", logo: true,
    // Front sits below the button placket
    places: {
      front: { photo: [28.6, 45, 34.3, 32], drawn: [33, 30, 34, 34] },
      lchest: { photo: [55, 31.4, 12.9, 11.5], drawn: [55, 26, 13, 13] },
      rchest: { photo: [23.6, 31.4, 12.9, 11.5], drawn: [32, 26, 13, 13] },
      lsleeve: { photo: [76, 30, 8, 10], drawn: [84, 22, 10, 10] },
      rsleeve: { photo: [10, 31, 8, 10], drawn: [6, 22, 10, 10] },
      back: { drawn: [30, 16, 40, 46] },
    },
    textLabel: "Company or team name", placeholder: "e.g. Sharma Traders", sample: "Your Company",
    intro: "Polo T-shirts with your logo printed on the chest — ideal for staff uniforms, teams, events and businesses. Choose a size and colour, upload your logo for the chest, back or sleeves, then resize, stretch, shape and place it exactly where you want.",
    about: "Smart collared polo T-shirts with your logo printed on the left chest, and optionally on the back. A professional look for offices, shops, restaurants, sports teams, colleges and events. Special prices on bulk orders.",
    types: SIZES.map((s) => ({ label: s, note: "", price: 599 })),
    details: {
      highlights: [
        { title: "Crisp logo print", text: "Your logo is printed sharp and clear, with colours that stay bright after many washes." },
        { title: "Chest and back printing", text: "Logo on the left chest as standard. Add your company name or a large logo on the back too — tap Back in the designer." },
        { title: "Smart unisex fit", text: "A classic collared polo with a button placket that looks neat on men and women. Sizes S to XXL." },
        { title: "Comfortable pique fabric", text: "[e.g. Poly-cotton pique, 220 GSM] — breathable, durable and comfortable for a full working day." },
      ],
      specs: [
        ["Fabric", "[e.g. Poly-cotton pique / 100% cotton]"],
        ["Fabric weight", "[e.g. 220 GSM]"],
        ["Fit", "Unisex regular fit"],
        ["Collar", "Ribbed collar, 2–3 button placket"],
        ["Sleeves", "Half sleeves with ribbed cuffs"],
        ["Print method", "[e.g. DTF / screen print / embroidery]"],
        ["Logo position", "Left chest (back optional)"],
        ["Colours", "White, Black, Navy, Royal Blue, Red, Maroon, Grey, Bottle Green, Yellow"],
        ["Minimum order", "[e.g. 1 piece / 5 pieces]"],
      ],
      sizeChart: {
        cols: ["Size", "Chest (in)", "Length (in)", "Shoulder (in)"],
        rows: [["S", 38, 27, 16.5], ["M", 40, 28, 17.5], ["L", 42, 29, 18.5], ["XL", 44, 30, 19.5], ["XXL", 46, 31, 20.5]],
        note: "Measured with the polo laid flat. Tip: measure a polo that fits you well and compare. [Edit to match your supplier's size chart.]",
      },
      bulk: [
        { qty: "5–9 pieces", price: 0 },
        { qty: "10–24 pieces", price: 0 },
        { qty: "25–49 pieces", price: 0 },
        { qty: "50–99 pieces", price: 0 },
        { qty: "100+ pieces", price: 0 },
      ],
      care: [
        "Turn inside out before washing",
        "Wash in cold water with similar colours",
        "Do not bleach",
        "Do not iron directly on the logo",
        "Dry in shade",
      ],
      faqs: [
        ["What logo file should I upload?", "A high-resolution JPG or PNG works best. A PNG with a transparent background gives the cleanest print."],
        ["Can I order different sizes in one order?", "Yes. Add each size to your cart, or tell us the size breakup on WhatsApp for bulk orders."],
        ["Can you print on the back as well?", "Yes — tap Back in the designer and add your company name or a large logo there."],
        ["Do you offer bulk pricing?", "Yes, the price per piece goes down as quantity goes up. See the bulk pricing table or ask us for a quote."],
      ],
    },
  },
  hoodies: {
    name: "Custom Hoodie", title: "Hoodies", shape: "hoodie", photo: { src: "image/mockups/hoodie.jpg", ar: "1 / 1", box: [34.2, 24.2, 31.7, 30] }, typeLabel: "Choose style & size",
    colorLabel: "Hoodie colour", colors: HOODIE_COLORS, designs: GARMENT_DESIGNS, sides: true,
    places: {
      front: { photo: [34.2, 24.2, 31.7, 30], drawn: [35, 27, 30, 32] },
      lchest: { photo: [56, 25, 9, 10], drawn: [57, 21, 12, 12] },
      rchest: { photo: [33, 25, 9, 10], drawn: [31, 21, 12, 12] },
      lsleeve: { photo: [76, 34, 7, 12], drawn: [81, 28, 9, 13] },
      rsleeve: { photo: [17, 34, 7, 12], drawn: [10, 28, 9, 13] },
      back: { drawn: [31, 29, 38, 40] },
    },
    intro: "A cosy hoodie with your photo or name on it. Choose a size and colour, add a photo to the front, back or both, and place it where you want.",
    about: "Warm fleece hoodie with your design printed on the front, back or both.",
    // group = style button; cover = that style's photo (coverByColor: a photo per colour), shown until the customer adds a design
    types: [
      ...SIZES.map((s) => ({ label: s, note: "", price: 0, group: "Pullover Hoodie", cover: "image/kangaroohoddie.jpg",
        coverByColor: { "White": "image/whiteh2.jpg", "Grey Melange": "image/greyh2.jpg", "Navy Blue": "image/navyh2.jpg" } })),
      ...SIZES.map((s) => ({ label: s, note: "", price: 0, group: "Zipper Hoodie", cover: "image/zipperhoddie.jpg",
        coverByColor: { "White": "image/whiteh1.jpg", "Grey Melange": "image/greyh1.jpg", "Navy Blue": "image/navyh1.jpg" } })),
    ],
    details: {
      highlights: [
        { title: "Warm & cosy", text: "Soft fleece inside to keep you warm on cool days." },
        { title: "Front, back or both", text: "Your photo, name or logo printed on the chest, across the back, or both." },
        { title: "Four colours", text: "White, Black, Grey Melange and Navy Blue." },
        { title: "Kangaroo pocket", text: "A roomy front pocket and an adjustable drawstring hood." },
      ],
      specs: [
        ["Fabric", "Fleece-lined cotton blend"],
        ["Fit", "Unisex regular fit"],
        ["Sizes", "S, M, L, XL, XXL"],
        ["Colours", "White, Black, Grey Melange, Navy Blue"],
        ["Print", "Front, back or both"],
      ],
      care: ["Turn inside out before washing", "Wash in cold water with similar colours", "Do not iron directly on the print", "Dry in shade"],
      faqs: [
        ["Which size should I choose?", "Hoodies have a relaxed fit. Pick your usual size, or one size up for a looser fit."],
        ["Can I order hoodies for my team or college?", "Yes — message us on WhatsApp for bulk pricing."],
      ],
    },
  },
  mousepads: {
    name: "Mouse Pad", title: "Mouse Pads", shape: "mousepad", typeLabel: "Choose size",
    intro: "A premium mouse pad with your photo. Choose a size, upload a photo and add a name.",
    about: "Smooth cloth surface with an anti-slip rubber base.",
    types: [
      { label: "Standard", note: "9 × 7.5 in", price: 299 },
      { label: "Large", note: "12 × 10 in", price: 0 },
      { label: "Desk mat", note: "31 × 12 in", price: 0 },
    ],
    details: {
      highlights: [
        { title: "Smooth glide", text: "A soft cloth surface for precise, smooth mouse movement." },
        { title: "Anti-slip base", text: "A rubber base keeps the pad firmly in place." },
        { title: "Three sizes", text: "Standard, large or a full desk mat." },
        { title: "Brighten your desk", text: "Your favourite photo, every working day." },
      ],
      specs: [
        ["Sizes", "9 × 7.5 in, 12 × 10 in, 31 × 12 in"],
        ["Surface", "Smooth cloth"],
        ["Base", "Anti-slip rubber"],
        ["Print", "Full-colour photo print"],
      ],
      care: ["Spot clean with a damp cloth and mild soap", "Let it dry flat before use"],
      faqs: [
        ["Which size should I choose?", "Standard fits most desks, large gives more room, and the desk mat fits both keyboard and mouse."],
        ["Will the print wear off?", "The print is made for daily use and stays bright with normal care."],
      ],
    },
  },
};

/* ================== no need to edit below ================== */

// Every product opens its designer right on the page (no design gallery); no "Your Name" sample text
Object.values(PRODUCT_PAGES).forEach((p) => {
  if (p.direct === undefined) p.direct = true;
  if (p.sample === undefined && !p.designs) p.sample = "";
});

const TINTS = ["--t1", "--t2", "--t3", "--t4", "--t5", "--t6"];
const $ = (id) => document.getElementById(id);
// Photos smaller than this (shortest side, in pixels) get a "may print blurry" warning
const MIN_PHOTO_PX = 800;
// A price of 0 means "not filled in yet": customers see "Price on request" and can ask on WhatsApp
const rupees = (n) => (n > 0 ? "₹" + n.toLocaleString("en-IN") : "Price on request");
const fromRupees = (n) => (n > 0 ? "From " + rupees(n) : "Price on request");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---- Cart (saved in the visitor's browser) ---- */
function getCart() {
  try { return JSON.parse(localStorage.getItem("cw-cart")) || []; } catch (e) { return []; }
}
function saveCart(cart) {
  try { localStorage.setItem("cw-cart", JSON.stringify(cart)); } catch (e) { /* storage blocked */ }
  updateCartCount();
}
/* ---- Account (sign-in itself lives in auth.js; these bits are used on every page) ---- */
function getProfile() {
  try { return JSON.parse(localStorage.getItem("cw-profile")) || {}; } catch (e) { return {}; }
}
function saveProfile(p) {
  try { localStorage.setItem("cw-profile", JSON.stringify(p)); } catch (e) { /* storage blocked */ }
}
function signedInUser() {
  try { return JSON.parse(localStorage.getItem("cw-user")); } catch (e) { return null; }
}
// "Sign in" / "Hi, Name" link in the header, placed just before the cart
function setupAccountLink() {
  const nav = document.querySelector(".header-nav");
  if (!nav) return;
  let link = nav.querySelector(".account-link");
  if (!link) {
    link = document.createElement("a");
    link.href = "account.html";
    link.className = "nav-link account-link" + (nav.querySelector(".nav-icon") ? " nav-icon" : "");
    nav.insertBefore(link, nav.querySelector("a[href='cart.html']"));
  }
  const user = signedInUser();
  const label = user ? `Hi, ${esc((user.name || "").split(" ")[0] || "you")}` : "Sign in";
  link.innerHTML = (link.classList.contains("nav-icon")
    ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>`
    : "") + label;
  if (location.pathname.endsWith("account.html")) link.setAttribute("aria-current", "page");
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach((el) => (el.textContent = count));
}

/* ---- WhatsApp links ---- */
function setupWhatsApp() {
  document.querySelectorAll(".wa-link").forEach((a) => {
    const msg = encodeURIComponent(a.dataset.msg || "Hi MG Print");
    a.href = "https://wa.me/" + SETTINGS.whatsapp + "?text=" + msg;
    a.target = "_blank";
    a.rel = "noopener";
  });
}

function toast(text) {
  const t = $("toast");
  if (!t) return;
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2500);
}

/* ---- Product mockups (drawn with CSS, used on the homepage and personalise pages) ---- */
const PHOTO_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/></svg>`;
const pageLink = (item) => "customize.html?item=" + encodeURIComponent(item);
const designsFor = (p) => p.designs || PHOTO_ONLY;

// Customer's size (%), stretch (width/height %), move (% of the print box) and rotation (°) for a photo
const adjTransform = (a) => `translate(${a.x}%, ${a.y}%) rotate(${a.rot}deg) scale(${((a.flip ? -1 : 1) * a.scale * a.sw) / 10000}, ${(a.scale * a.sh) / 10000})`;

// Photo looks (Filters tab). Brightness, contrast and saturation (Adjust tab) go on top, 100 = unchanged.
const PHOTO_FILTERS = {
  none: { label: "Original", css: "" },
  bw: { label: "B & W", css: "grayscale(1)" },
  sepia: { label: "Sepia", css: "sepia(.8)" },
  warm: { label: "Warm", css: "sepia(.3) saturate(1.3)" },
  cool: { label: "Cool", css: "saturate(.9) hue-rotate(15deg) brightness(1.05)" },
  vivid: { label: "Vivid", css: "saturate(1.6) contrast(1.1)" },
  fade: { label: "Faded", css: "contrast(.85) brightness(1.1) saturate(.7)" },
};
const adjFilter = (a) => [PHOTO_FILTERS[a.look].css, a.br !== 100 && `brightness(${a.br}%)`,
  a.ct !== 100 && `contrast(${a.ct}%)`, a.sat !== 100 && `saturate(${a.sat}%)`].filter(Boolean).join(" ");
// All of the customer's edits as one inline style for the photo
const adjStyle = (a) => `transform:${adjTransform(a)}` + (a.clip ? `;clip-path:${a.clip}` : "") +
  (adjFilter(a) ? `;filter:${adjFilter(a)}` : "") + (a.fit ? `;object-fit:${a.fit}` : "");
// For the order, e.g. "size 120%, rotated 90°, b & w"
const adjSummary = (a) => [`size ${a.scale}%`, a.fit === "contain" && "whole photo fitted", a.shape !== "none" && `${PHOTO_SHAPES[a.shape].label.toLowerCase()} shape`,
  a.sw !== 100 && `width stretched ${a.sw}%`, a.sh !== 100 && `height stretched ${a.sh}%`, a.rot && `rotated ${a.rot}°`, a.flip && "mirrored",
  a.x && `moved ${Math.abs(a.x)}% ${a.x < 0 ? "left" : "right"}`, a.y && `moved ${Math.abs(a.y)}% ${a.y < 0 ? "up" : "down"}`,
  a.look !== "none" && `${PHOTO_FILTERS[a.look].label.toLowerCase()} filter`,
  a.br !== 100 && `brightness ${a.br}%`, a.ct !== 100 && `contrast ${a.ct}%`, a.sat !== 100 && `saturation ${a.sat}%`].filter(Boolean).join(", ");

// Shapes the photo can be cut to. pts(w, h) gives the outline around the centre, in px of the fitted photo (w × h).
// "fit" shapes use the shorter side so they stay round/square; the others fill the whole photo.
const ring = (rx, ry, n = 64) => Array.from({ length: n }, (_, i) => [rx * Math.cos((i / n) * 2 * Math.PI), ry * Math.sin((i / n) * 2 * Math.PI)]);
const PHOTO_SHAPES = {
  none: { label: "Original" },
  square: { label: "Square", fit: true, pts: (s) => [[-s, -s], [s, -s], [s, s], [-s, s]] },
  circle: { label: "Circle", fit: true, pts: (s) => ring(s, s) },
  oval: { label: "Oval", pts: (w, h) => ring(w, h) },
  rounded: { label: "Rounded", pts: (w, h) => {
    const r = Math.min(w, h) * 0.25;
    return [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([sx, sy], c) => Array.from({ length: 9 }, (_, i) => {
      const t = ((c + i / 8) * Math.PI) / 2;
      return [sx * (w - r) + r * Math.cos(t), sy * (h - r) + r * Math.sin(t)];
    }));
  } },
  heart: { label: "Heart", fit: true, pts: (s) => Array.from({ length: 72 }, (_, i) => {
    const t = (i / 72) * 2 * Math.PI, k = s / 16;
    return [k * 16 * Math.sin(t) ** 3, -k * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 2.5)];
  }) },
  star: { label: "Star", fit: true, pts: (s) => Array.from({ length: 10 }, (_, i) => {
    const t = (i / 10) * 2 * Math.PI - Math.PI / 2, r = i % 2 ? s * 0.45 : s;
    return [r * Math.cos(t), r * Math.sin(t) + s * 0.1];
  }) },
  hexagon: { label: "Hexagon", fit: true, pts: (s) => ring(s, s, 6).map(([x, y]) => [y, x]) },
};

function printHTML(d, photo, name, adj) {
  const move = adj ? ` style="${adjStyle(adj)}"` : "";
  return `<div class="print"><div class="mp mp-${esc(d.layout)}" style="background:${esc(d.bg)};color:${esc(d.fg)}">
      ${d.title ? `<span class="mp-title">${esc(d.title)}</span>` : ""}
      <span class="mp-photo">${photo ? `<img src="${esc(photo)}" alt=""${move}>` : PHOTO_ICON}</span>
      ${d.noText || !name ? "" : `<span class="mp-name">${esc(name)}</span>`}
    </div></div>`;
}

// T-shirts & hoodies: one print per chosen position (front, chest, sleeve…), each starting at its own box
function printsHTML(prints, d) {
  return prints.map((x) => {
    const [l, t, w, h] = x.box;
    return `<div class="garment-print${x.active ? " active" : ""}" data-place="${esc(x.key)}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%">${printHTML(d, x.photo, x.name, x.adj)}</div>`;
  }).join("");
}

// Heart outline as a CSS clip-path (for photo windows in collage products)
const heartClip = () => `polygon(${PHOTO_SHAPES.heart.pts(50).map(([x, y]) => `${(50 + x).toFixed(1)}% ${(50 + y).toFixed(1)}%`).join(", ")})`;

// Collage products (e.g. the heart clock): before a photo is uploaded the real product photo shows as it is;
// after, each window shows its own photo. slots = [centre left %, centre top %, size %, rotation°].
// fills[i] = { photo, adj } for window i (null = keep the product photo there), active = the window being edited (outlined).
function collageHTML(c, fills, active = -1) {
  const place = (x, y, s, rot) => `left:${x}%;top:${y}%;width:${s}%;transform:translate(-50%, -50%) rotate(${rot}deg)`;
  const slots = fills ? c.slots.map(([x, y, s, rot], i) => {
    const f = fills[i];
    return `<div class="collage-slot${f ? "" : " empty"}${i === active ? " active" : ""}" data-i="${i}" data-x="${x}" data-y="${y}" data-s="${s}" data-rot="${rot}" style="${place(x, y, s, rot)};clip-path:${heartClip()}">
      ${f ? `<span style="transform:rotate(${-rot}deg) scale(1.42)"><img src="${esc(f.photo)}" alt=""${f.adj ? ` style="${adjStyle(f.adj)}"` : ""}></span>` : ""}
    </div>` + (i === active ? `<svg class="collage-ring" viewBox="0 0 100 100" style="${place(x, y, s, rot)}" aria-hidden="true"><polygon points="${heartPoints()}"/></svg>` : "");
  }).join("") : "";
  return `<div class="obj obj-photo obj-collage" style="aspect-ratio:${esc(c.ar)}"><img class="obj-bg" src="${esc(c.src)}" alt="" loading="lazy">${slots}</div>`;
}
const heartPoints = () => PHOTO_SHAPES.heart.pts(50).map(([x, y]) => `${(50 + x).toFixed(1)},${(50 + y).toFixed(1)}`).join(" ");

function mockupHTML(p, d, photo, name, accent) {
  // Design cards: one photo in every window. The designer passes each window's own photo in p.fills.
  if (p.collage) return collageHTML(p.collage, p.fills || (photo ? p.collage.slots.map(() => ({ photo, adj: p.adj })) : null), p.slot ?? -1);
  // "Your Name" is only a hint on an empty design; once there's a photo, show just the customer's own text
  const pr = p.prints ? printsHTML(p.prints, d) : printHTML(d, photo, name || (photo ? "" : p.sample ?? "Your Name"), p.adj);
  // Real product photo with the design placed on its printable area (box = left, top, width, height in %)
  if (p.photo) {
    const [l, t, w, h] = p.photo.box;
    const hands = p.shape === "clock" ? `<i class="clock-hand h"></i><i class="clock-hand m"></i><i class="clock-pin"></i>` : "";
    const extra = (p.photo.cls || "").split(" ").filter(Boolean).map((c) => " obj-photo-" + esc(c)).join("");
    return `<div class="obj obj-photo obj-photo-${esc(p.shape)}${extra}" style="aspect-ratio:${esc(p.photo.ar)}">
        <img class="obj-bg" src="${esc(p.photo.src)}" alt="" loading="lazy">
        ${p.prints ? pr : `<div class="photo-print" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%${p.photo.bare && !photo && !name ? ";visibility:hidden" : ""}">${pr}${hands}</div>`}
      </div>`;
  }
  const inner = {
    mug: "",
    frame: `<div class="frame-board">${pr}</div>`,
    clock: `<div class="clock-face">${pr}<i class="clock-ticks"></i><i class="clock-hand h"></i><i class="clock-hand m"></i><i class="clock-pin"></i></div>`,
    album: `<div class="album-book"><i class="album-pages"></i>${pr}<i class="album-spine"></i></div>`,
    case: `<div class="case-body">${pr}${caseCamSVG(p.cam)}</div>`,
    keychain: `<i class="key-ring"></i><i class="key-link"></i><div class="key-tag"><div class="key-face">${pr}</div><i class="key-hole"></i></div>`,
    coaster: `<i class="coaster-back"></i><div class="coaster-top">${pr}</div>`,
    cushion: `<div class="cushion-body">${pr}</div>`,
    lamp: `<i class="lamp-glow"></i><i class="lamp-base"></i><div class="lamp-shade">${pr}</div>`,
    nameplate: `<div class="plate">${pr}<i class="screw s1"></i><i class="screw s2"></i><i class="screw s3"></i><i class="screw s4"></i></div>`,
    tshirt: `<div class="garment"><i class="cloth"></i>${pr}</div>`,
    hoodie: `<div class="garment"><i class="hood"></i><i class="cloth"></i><i class="pocket"></i>${pr}</div>`,
    polo: `<div class="garment"><i class="cloth"></i><i class="collar l"></i><i class="collar r"></i><i class="placket"></i>${pr}</div>`,
    mousepad: `<div class="pad">${pr}</div>`,
  }[p.shape];
  if (p.shape === "mug") return drawnMugHTML(p.mugSpec || { handle: accent && accent !== "#fff" ? accent : null, inner: accent && accent !== "#fff" ? accent : null }, pr);
  const keyCls = p.keySpec ? ` k-${esc(p.keySpec.shape)} ${p.keySpec.metal ? "k-metal" : "k-mdf"}` : "";
  return `<div class="obj obj-${esc(p.shape)}${keyCls}${p.dark ? " on-dark" : ""}${p.back ? " obj-back" : ""}" style="--accent:${esc(accent || "#fff")};--cloth:${esc(p.color || "#fff")}">${inner}</div>`;
}

// Drawn mug: m = { body, inner, handle, rim, heart, innerHeart, patch, glass, tall, pair }
const HANDLE_PATHS = {
  plain: `<path class="hs" d="M0 9C30 7 37 19 37 30S30 53 0 51"/>`,
  heart: `<path class="hs thin" d="M2 30C10 22 13 6 25 6c10 0 14 9 11 16-2 4-6 6-8 8 2 2 6 4 8 8 3 7-1 16-11 16C13 54 10 38 2 30z"/>`,
  innerHeart: `<path class="hf" fill-rule="evenodd" d="M0 3C34 1 40 17 40 30S34 59 0 57zM11 30c4-4 6-10 12-10 5 0 7 5 5 8-1 1-2 2-3 2 1 0 2 1 3 2 2 3 0 8-5 8-6 0-8-6-12-10z"/>`,
};
function drawnMugHTML(m, pr) {
  const vars = [["--body", m.body], ["--inner", m.inner], ["--handle", m.handle], ["--rim", m.rim]]
    .filter(([, v]) => v).map(([k, v]) => `${k}:${esc(v)}`).join(";");
  const cls = ["patch", "glass", "tall"].filter((k) => m[k]).map((k) => " mug-" + k).join("");
  const handle = HANDLE_PATHS[m.innerHeart ? "innerHeart" : m.heart ? "heart" : "plain"];
  const one = (extra) => `<div class="obj obj-mug${cls}${extra}" style="${vars}">
      <svg class="mug-handle" viewBox="0 0 40 60" aria-hidden="true">${handle}</svg>
      <div class="mug-body">${m.rim ? `<i class="mug-rim"></i>` : ""}${pr}</div>
      <i class="mug-top"></i>
    </div>`;
  return m.pair ? `<div class="obj obj-mugpair">${one("")}${one(" mug-mirror")}</div>` : one("");
}

// Real photo if there is one (falls back to the mockup if the file is missing), else the mockup
function thumbHTML(x, alt) {
  const p = x.item && PRODUCT_PAGES[x.item];
  const first = p && p.types[0];
  const mock = p ? `<div class="obj-stage">${mockupHTML({ ...p, keySpec: first.key }, designsFor(p)[0], p.samplePhoto)}</div>` : "";
  const img = x.image ? `<img class="thumb-photo" src="${esc(x.image)}" alt="${esc(alt)}" onerror="this.remove()">` : "";
  return mock + img || "[photo]";
}

function productCard(p, i) {
  const link = p.link || (p.item ? pageLink(p.item) : "#");
  return `<a class="card" href="${esc(link)}">
      <div class="card-img ph" style="background: var(${TINTS[i % TINTS.length]})">${thumbHTML(p, p.name)}</div>
      <div class="card-body">
        <h3>${esc(p.name)}</h3>
        ${p.note ? `<p>${esc(p.note)}</p>` : ""}
        <div class="card-foot">
          <span class="price${p.price > 0 ? "" : " ask"}">${fromRupees(p.price)}</span>
          <span class="btn-small">Personalise</span>
        </div>
      </div>
    </a>`;
}

/* ---- Homepage ---- */
function renderHome() {
  const catGrid = $("cat-grid");
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map((c, i) => {
      const link = c.link || (c.item ? pageLink(c.item) : "#");
      return `<a class="cat" href="${esc(link)}">
          <span class="cat-img" style="background: var(${TINTS[i % TINTS.length]})">${thumbHTML(c, "")}</span>
          ${esc(c.name)}
        </a>`;
    }).join("");
  }
  const grid = $("product-grid");
  if (grid) grid.innerHTML = PRODUCTS.map(productCard).join("");
}

// Homepage banner slider: arrows, dots and auto-advance every 5 seconds
function setupSlider() {
  const track = $("slides");
  if (!track) return;
  const count = track.children.length;
  const dots = $("slide-dots");
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = (i) => track.scrollTo({ left: ((i + count) % count) * track.clientWidth });
  dots.innerHTML = Array.from({ length: count }, (_, i) => `<button type="button" aria-label="Show banner ${i + 1}"></button>`).join("");
  const mark = () => [...dots.children].forEach((d, i) => d.classList.toggle("active", i === current()));
  dots.addEventListener("click", (e) => { const i = [...dots.children].indexOf(e.target); if (i >= 0) go(i); });
  $("slide-prev").addEventListener("click", () => go(current() - 1));
  $("slide-next").addEventListener("click", () => go(current() + 1));
  track.addEventListener("scroll", mark, { passive: true });
  mark();
  let paused = false;
  track.parentElement.addEventListener("mouseenter", () => (paused = true));
  track.parentElement.addEventListener("mouseleave", () => (paused = false));
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => { if (!paused && !document.hidden) go(current() + 1); }, 5000);
  }
}

// Arrow buttons that scroll a row sideways (e.g. customer reviews)
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-scroll]");
  if (!b) return;
  const row = $(b.dataset.scroll);
  row.scrollBy({ left: Number(b.dataset.dir) * row.clientWidth * 0.8, behavior: "smooth" });
});

/* ---- Product page ---- */
function setupProductPage() {
  if (!$("frame")) return;

  const state = { shape: "landscape", size: 1, qty: 1, photo: null, caption: "" };

  function render() {
    const opt = FRAME_OPTIONS[state.shape];
    const size = opt.sizes[state.size];
    const scale = [0.8, 0.9, 1, 1.1][state.size] || 1;

    // Frame preview size
    $("frame").style.width = Math.round(opt.w * scale) + "px";
    $("frame").style.height = Math.round(opt.h * scale) + "px";

    // Shape chips
    $("shape-chips").innerHTML = Object.keys(FRAME_OPTIONS).map((key) =>
      `<button type="button" class="chip ${key === state.shape ? "active" : ""}" data-shape="${key}" aria-pressed="${key === state.shape}">${FRAME_OPTIONS[key].label}</button>`
    ).join("");

    // Size options
    $("size-grid").innerHTML = opt.sizes.map((s, i) =>
      `<button type="button" class="size-opt ${i === state.size ? "active" : ""}" data-size="${i}" aria-pressed="${i === state.size}"><b>${s.label}</b>${s.price > 0 ? `<small>${rupees(s.price)}</small>` : ""}</button>`
    ).join("");

    $("price").textContent = rupees(size.price * state.qty);
    $("qty").textContent = state.qty;
    $("spec-size").textContent = size.label;
    $("preview-note").textContent = `Live preview · ${size.label} · ${opt.label}`;
    $("frame-caption").textContent = state.caption;
  }

  $("shape-chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-shape]");
    if (!b) return;
    state.shape = b.dataset.shape;
    render();
  });

  $("size-grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-size]");
    if (!b) return;
    state.size = Number(b.dataset.size);
    render();
  });

  // Photo upload with live preview (stays on the visitor's device)
  $("photo").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!/^image\/(jpeg|png)$/.test(file.type)) { alert("Please choose a JPG or PNG photo."); return; }
    if (file.size > 20 * 1024 * 1024) { alert("Please choose a photo smaller than 20 MB."); return; }
    const reader = new FileReader();
    reader.onload = () => {
      state.photo = { name: file.name, data: reader.result };
      $("frame-img").src = reader.result;
      $("frame-img").hidden = false;
      $("frame-empty").hidden = true;
      $("upload-box").classList.add("done");
      $("upload-title").textContent = file.name + " added ✓";
      $("upload-sub").textContent = "Tap to change photo";
      $("photo-alert").hidden = true;
    };
    reader.readAsDataURL(file);
  });

  $("caption").addEventListener("input", (e) => { state.caption = e.target.value; render(); });

  $("qty-minus").addEventListener("click", () => { state.qty = Math.max(1, state.qty - 1); render(); });
  $("qty-plus").addEventListener("click", () => { state.qty = Math.min(99, state.qty + 1); render(); });

  function addToCart() {
    if (!state.photo) { $("photo-alert").hidden = false; return false; }
    const opt = FRAME_OPTIONS[state.shape];
    const size = opt.sizes[state.size];
    const cart = getCart();
    cart.push({
      product: "Acrylic Photo Frame",
      shape: opt.label,
      size: size.label,
      price: size.price,
      qty: state.qty,
      caption: state.caption,
      photoName: state.photo.name,
    });
    saveCart(cart);
    return true;
  }

  $("add-to-cart").addEventListener("click", () => {
    if (addToCart()) toast("Added to cart ✓");
  });

  // Until you connect a payment gateway, "Buy now" sends the order on WhatsApp
  $("buy-now").addEventListener("click", () => {
    if (!state.photo) { $("photo-alert").hidden = false; return; }
    const opt = FRAME_OPTIONS[state.shape];
    const size = opt.sizes[state.size];
    const msg = `Hi MG Print, I want to order:
Acrylic Photo Frame – ${opt.label}, ${size.label}
Quantity: ${state.qty}
Message on frame: ${state.caption || "(none)"}
I will send my photo here.`;
    window.open("https://wa.me/" + SETTINGS.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  $("pin-check").addEventListener("click", () => {
    const pin = $("pin").value.trim();
    $("pin-result").textContent = /^[1-9][0-9]{5}$/.test(pin)
      ? "✓ We deliver to " + pin + "."
      : "Please enter a valid 6-digit pincode.";
    $("pin-result").style.color = /^[1-9][0-9]{5}$/.test(pin) ? "var(--teal)" : "#7A2410";
  });

  const related = $("related-grid");
  if (related) related.innerHTML = PRODUCTS.filter((p) => p.name !== "Acrylic Photo Frame").slice(0, 4).map(productCard).join("");

  render();
}

/* ---- Product details (highlights, specs, size chart, bulk prices, care, FAQs) ---- */
// "How to order" steps for products that don't list their own
function defaultSteps(p) {
  const what = p.logo ? "logo" : "photo";
  const step2 = p.photoOptional
    ? { title: `Add your ${(p.textLabel || "name").toLowerCase()}`, text: "Type it in the designer — the preview updates instantly. Add a photo too if the design has one." }
    : { title: `Upload your ${what} & add a name`, text: `Upload a clear ${what} and add a name or message — the preview updates instantly.` };
  if (p.direct) return [
    { title: p.typeLabel, text: "Pick your option above — and a colour, if it has colour choices." },
    { title: "Upload your photo & add a name", text: "Upload a clear photo and add a name or message — the preview updates instantly." },
    { title: "Add to cart or order", text: "Choose the quantity, then add to cart or order on WhatsApp." },
  ];
  return [
    { title: "Pick a design", text: "Browse the designs above and tap Start design on the one you like." },
    step2,
    { title: `${p.typeLabel} & order`, text: "Pick your option and quantity, then add to cart or order on WhatsApp." },
  ];
}

// Text in [brackets] is a note for you to fill in: customers never see it.
// A spec that is only a [note] is hidden; a [note] inside other text is removed.
const dropNotes = (s) => {
  const t = String(s).replace(/\s*\[[^\]]*\]\s*(—\s*)?/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

function renderDetails(p) {
  const x = { steps: defaultSteps(p), stepsNote: "Need help with your design? Message us on WhatsApp and we'll help you create it.", ...(p.details || {}) };
  if (x.specs) x.specs = x.specs.filter(([, v]) => dropNotes(v));
  if (x.sizeChart && x.sizeChart.note) x.sizeChart = { ...x.sizeChart, note: dropNotes(x.sizeChart.note) };
  const block = (title, body) => `<div class="info-card"><h3>${esc(title)}</h3>${body}</div>`;
  const parts = [];
  if (x.highlights) {
    parts.push(`<div class="feature-grid">${x.highlights.map((h, i) =>
      `<div class="feature"><span class="feature-num">${i + 1}</span><h3>${esc(h.title)}</h3><p>${esc(dropNotes(h.text))}</p></div>`
    ).join("")}</div>`);
  }
  if (x.steps) {
    parts.push(`${p.details ? `<h3 class="details-sub">How to order</h3>` : ""}<div class="feature-grid steps-grid">${x.steps.map((s, i) =>
      `<div class="feature"><span class="feature-num step-badge">${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`
    ).join("")}</div>${x.stepsNote ? `<p class="small-note details-note"><a class="wa-link" data-msg="Hi MG Print, I need help with my ${esc(p.name.toLowerCase())} design." href="#">${esc(x.stepsNote)}</a></p>` : ""}`);
  }
  const cards = [];
  if (x.specs) {
    cards.push(block("Specifications", x.specs.map(([k, v]) => `<div class="spec"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")));
  }
  if (x.sizeChart) {
    const s = x.sizeChart;
    cards.push(block("Size chart", `<div class="table-wrap"><table class="size-table">
        <thead><tr>${s.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>
        <tbody>${s.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>${s.note ? `<p class="small-note">${esc(s.note)}</p>` : ""}`));
  }
  if (x.bulk) {
    cards.push(block("Bulk pricing", x.bulk.map((b) => `<div class="spec"><span>${esc(b.qty)}</span><b>${b.price > 0 ? rupees(b.price) + " / piece" : "Ask for a quote"}</b></div>`).join("") +
      `<p class="small-note">Ordering for a team, school, event or business? <a class="wa-link" data-msg="Hi MG Print, I want a bulk quote for ${esc(p.title.toLowerCase())}." href="#">Get a bulk quote on WhatsApp</a></p>`));
  }
  if (x.brands) {
    cards.push(block("Supported brands", `<div class="brand-list">${x.brands.map((b) => `<span>${esc(b)}</span>`).join("")}</div>` +
      (x.brandsNote ? `<p class="small-note">${esc(x.brandsNote)}</p>` : "")));
  }
  if (x.care) {
    cards.push(block("Care instructions", `<ul class="care-list">${x.care.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`));
  }
  if (cards.length) parts.push(`<div class="details-grid">${cards.join("")}</div>`);
  $("details").innerHTML = parts.join("");
  $("details-title").textContent = p.details ? `${p.name} details` : "How to order";
  $("details-section").hidden = false;
  if (x.faqs) {
    $("extra-faqs").innerHTML = x.faqs.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  }
}

/* ---- Phone picker for mobile cases: brand → model → designs ----
   Uses the link: customize.html?item=cases&brand=apple&model=iPhone%2015
   Returns the full phone name once a model is chosen, otherwise null. */
function renderPhonePicker(p, key) {
  const params = new URLSearchParams(location.search);
  const base = pageLink(key);
  const brand = p.phones.find((b) => b.key === params.get("brand"));
  const model = brand && brand.models.includes(params.get("model")) ? params.get("model") : null;
  // A phone the customer typed in themselves (not in our list)
  const custom = (params.get("custom") || "").replace(/\s+/g, " ").trim().slice(0, 40);
  const step = custom ? 3 : !brand ? 1 : !model ? 2 : 3;
  const box = $("phone-picker");
  const request = (msg, start = "") => `<form class="custom-model" action="customize.html" method="get">
      <input type="hidden" name="item" value="${esc(key)}">
      <label for="custom-model">Phone not in the list? Type your model</label>
      <div class="pin-row">
        <input id="custom-model" name="custom" type="text" maxlength="40" required value="${esc(start)}" placeholder="e.g. Samsung Galaxy M14">
        <button type="submit">Continue</button>
      </div>
      <p class="small-note">We'll check we can make it before printing. Or <a class="wa-link" data-msg="${esc(msg)}" href="#">ask us on WhatsApp</a>.</p>
    </form>`;

  $("design-steps").innerHTML = ["Choose brand", "Choose model", "Upload photo & buy"].map((s, i) =>
    `<li class="${i + 1 === step ? "current" : ""}"><b>${i + 1}</b> ${s}</li>`).join("");
  box.hidden = false;

  if (step === 1) {
    box.innerHTML = `<div class="picker-head"><h2>Select your phone brand</h2></div>
      <div class="brand-grid">${p.phones.map((b) =>
        `<a class="brand-tile" href="${base}&brand=${encodeURIComponent(b.key)}">
          <span class="brand-mark">${esc(b.name.charAt(0))}</span>
          <b>${esc(b.name)}</b><small>${b.models.length} models</small>
        </a>`).join("")}</div>
      ${request("Hi MG Print, I want a mobile case. My phone is: ")}`;
    return null;
  }

  if (step === 2) {
    box.innerHTML = `<div class="picker-head">
        <div><a class="picker-back" href="${base}">← All brands</a><h2>Choose your ${esc(brand.name)} model</h2></div>
        <label class="sr-only" for="model-search">Search models</label>
        <input class="text-input model-search" id="model-search" type="search" placeholder="Search ${esc(brand.name)} models…">
      </div>
      <div class="model-grid" id="model-grid">${brand.models.map((m) =>
        `<a class="model-tile" href="${base}&brand=${encodeURIComponent(brand.key)}&model=${encodeURIComponent(m)}">${phoneThumbSVG(camFor(brand.key, m))}<span>${esc(m)}</span></a>`).join("")}</div>
      <p class="small-note" id="model-none" hidden>No model matches your search.</p>
      ${request(`Hi MG Print, I want a mobile case for my ${brand.name} phone. My model is: `, brand.name + " ")}`;
    $("model-search").addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      let shown = 0;
      $("model-grid").querySelectorAll(".model-tile").forEach((a) => {
        const hit = a.textContent.toLowerCase().includes(q);
        a.hidden = !hit;
        if (hit) shown++;
      });
      $("model-none").hidden = shown > 0;
    });
    return null;
  }

  const phone = custom || `${brand.name} ${model}`;
  p.cam = custom ? "sqbig" : camFor(brand.key, model);
  box.innerHTML = `<div class="phone-bar">
      <span class="phone-bar-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg></span>
      <div><small>Designing a case for</small><b>${esc(phone)}</b>${custom ? `<small>Model typed by you · we'll confirm it fits before printing</small>` : ""}</div>
      ${custom ? "" : `<a href="${base}&brand=${encodeURIComponent(brand.key)}">Change model</a>`}
      <a href="${base}">${custom ? "Choose from the list" : "Change brand"}</a>
    </div>`;
  return phone;
}

/* ---- Personalise page (customize.html?item=…) ---- */
function setupDesignPage() {
  if (!$("design-grid")) return;

  const keys = Object.keys(PRODUCT_PAGES);
  const asked = new URLSearchParams(location.search).get("item");
  const key = keys.includes(asked) ? asked : "mugs";
  const p = PRODUCT_PAGES[key];
  const designs = designsFor(p);
  const tags = ["All", ...new Set(designs.map((d) => d.tag))];
  const state = { tag: "All", design: 0, type: 0, color: 0, qty: 1, photo: null, photoName: "", name: "", extra: "" };
  const dialog = $("designer");
  const priced = p.types.map((t) => t.price).filter((n) => n > 0);
  const fromPrice = priced.length ? Math.min(...priced) : 0;
  const accentFor = (d) => (p.types[state.type].accent ? d.fg : "#fff");
  const needsPhoto = (d) => !p.photoOptional && d.layout !== "text";
  // Styles (e.g. classic cushion / LED square / LED heart): each style can have its own product photo
  const groups = [...new Set(p.types.map((t) => t.group).filter(Boolean))];
  // e.g. "Zipper Hoodie – M" when the style buttons are only sizes inside a style
  const typeName = (t) => (groups.length > 1 && SIZES.includes(t.label) ? `${t.group} – ${t.label}` : t.label);
  // What the preview shows for the chosen type: its own photo, a drawn mug (with the chosen colour), or the product photo
  // Colours can belong to a type (mugs) or to the whole product (T-shirts, polos, hoodies)
  const colorList = () => p.types[state.type].colors || p.colors || [];
  const colorOf = () => { const list = colorList(); return list.length ? list[state.color] || list[0] : null; };
  const colorLabel = () => p.types[state.type].colorLabel || p.colorLabel || "Colour";
  const isDark = (hex) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 140; };
  // T-shirts & hoodies: show every used print position on the side being viewed, plus the one being edited
  const shown = () => {
    const base = baseShown();
    if (!p.sides) return base;
    keepSide();
    const view = PRINT_PLACES[state.side].view;
    const kind = base.photo ? "photo" : "drawn";
    const prints = Object.keys(PRINT_PLACES).filter((k) => PRINT_PLACES[k].view === view && (k === state.side || sideUsed(k)))
      .map((k) => ({ key: k, box: base.shot ? base.shot[k] : p.places[k][kind], ...state.sides[k], active: k === state.side }));
    return { ...base, prints };
  };
  // The real product photo for a style (and colour), if there is one
  const coverOf = (t, c) => (t.coverByColor && c && t.coverByColor[c.name]) || t.cover || p.cover;
  const baseShown = () => {
    const t = p.types[state.type];
    const c = colorOf();
    // Back view is always drawn, in the chosen colour
    if (p.sides && PRINT_PLACES[state.side].view === "back") {
      const hex = c ? c.hex : "#FFFFFF";
      return { ...p, photo: null, color: hex, dark: isDark(hex), back: true };
    }
    // Clothing with a real photo for this style and colour: the design goes on that photo
    const coverSrc = coverOf(t, c), shot = GARMENT_SHOTS[coverSrc];
    if (p.sides && shot) return { ...p, photo: { src: coverSrc, ar: shot.ar, box: shot.front, cls: "shot" }, shot, color: c ? c.hex : p.color, dark: !!c && isDark(c.hex) };
    const mugSpec = t.mug ? Object.fromEntries(Object.entries(t.mug).map(([k, v]) => [k, v === "$c" ? c && c.hex : v])) : null;
    // Clothing in a colour other than white: show a drawn garment in that colour instead of the white photo
    const swap = !t.colors && p.colors && c && c.hex.toUpperCase() !== "#FFFFFF";
    const fills = t.collage && heartsUsed() ? state.hearts.map((h) => h && { photo: h.photo, adj: h.adj }) : null;
    return { ...p, photo: swap ? null : t.photo || (t.mug ? null : p.photo), collage: t.collage, fills, slot: fills ? state.slot : -1,
      mugSpec, keySpec: t.key, color: swap ? c.hex : p.color, dark: swap && isDark(c.hex) };
  };
  // Collage products (the heart clock): every heart keeps its own photo and edits in state.hearts.
  // state.photo / photoName / adj always hold the heart being edited (state.slot), like the print positions above.
  const collageOf = () => p.types[state.type].collage;
  const heartOf = () => (state.photo ? { photo: state.photo, photoName: state.photoName, photoSize: state.photoSize, adj: { ...state.adj } } : null);
  const keepHeart = () => { if (state.hearts && collageOf()) state.hearts[state.slot] = heartOf(); };
  const heartsUsed = () => !!state.hearts && state.hearts.some(Boolean);
  const filledHearts = () => { keepHeart(); return (state.hearts || []).map((h, i) => h && { ...h, i }).filter(Boolean); };
  function syncHearts() {
    const c = collageOf();
    if (!c) return;
    if (!state.hearts || state.hearts.length !== c.slots.length) state.hearts = c.slots.map(() => null);
    // The first photo goes in every heart so the clock looks finished straight away; then each heart can be changed
    if (state.photo && !heartsUsed()) state.hearts = state.hearts.map(heartOf);
    keepHeart();
  }
  function pickHeart(i, keep = true) {
    if (keep) keepHeart();
    state.slot = i;
    const h = state.hearts[i];
    Object.assign(state, h ? { photo: h.photo, photoName: h.photoName, photoSize: h.photoSize, adj: { ...h.adj } }
      : { photo: null, photoName: "", photoSize: null, adj: newAdj(), editing: false });
    showUpload();
    renderDesigner();
  }
  // e.g. "Heart 1: riya.jpg (size 120%, moved 5% left)"
  const heartLines = () => filledHearts().map((h) => `Heart ${h.i + 1}: ${h.photoName} (${adjSummary(h.adj)})`);
  const heartNames = () => [...new Set(filledHearts().map((h) => h.photoName))].join(", ");
  // T-shirts & hoodies: each print position (front, back, chest, sleeve) keeps its own photo, text and placement.
  // state.photo / name / adj always hold the position being edited; the others wait in state.sides.
  // The customer's photo edits (every product). fit "" = fill the print area, "contain" = show the whole photo.
  const newAdj = () => ({ scale: 100, sw: 100, sh: 100, x: 0, y: 0, rot: 0, flip: false, shape: "none", clip: "", fit: "", look: "none", br: 100, ct: 100, sat: 100 });
  const placeName = (k) => PRINT_PLACES[k].label;
  const what = p.logo ? "logo" : "photo";
  Object.assign(state, { adj: newAdj(), editing: false, tab: "crop", hearts: null, slot: 0 });
  if (p.sides) Object.assign(state, { side: p.startSide || "front", sides: {} });
  const keepSide = () => { state.sides[state.side] = { photo: state.photo, photoName: state.photoName, name: state.name, adj: { ...state.adj } }; };
  const sideUsed = (k) => { const s = state.sides[k]; return !!s && (!!s.photo || !!s.name.trim()); };
  const usedSides = () => { keepSide(); return Object.keys(PRINT_PLACES).filter(sideUsed); };
  // e.g. "Front: photo priya.jpg (size 120%, moved 5% left), text "Priya""
  function sideLine(k) {
    const s = state.sides[k];
    return `${placeName(k)}: ` + [s.photo && `photo ${s.photoName} (${adjSummary(s.adj)})`, s.name.trim() && `text "${s.name.trim()}"`].filter(Boolean).join(", ");
  }
  const askedStyle = Number(new URLSearchParams(location.search).get("style"));
  if (groups[askedStyle]) state.type = p.types.findIndex((t) => t.group === groups[askedStyle]);
  const askedColor = Number(new URLSearchParams(location.search).get("color"));
  if (colorList()[askedColor]) state.color = askedColor;

  // Page text for this product
  document.title = `Personalised ${p.title} – MG Print`;
  $("crumb").textContent = p.title;
  $("page-title").textContent = p.title;
  $("page-intro").textContent = p.intro;
  $("about-title").textContent = "About our " + p.title.toLowerCase();
  $("about-text").textContent = p.about;
  $("wa-float").dataset.msg = `Hi MG Print, I have a question about ${p.title.toLowerCase()}.`;
  $("d-type-label").textContent = "1. " + p.typeLabel;
  $("d-photo-label").innerHTML = `2. Upload your ${what}` +(p.photoOptional ? " <span>(optional)</span>" : "");
  $("d-text-label").innerHTML = `3. ${esc(p.textLabel || "Add a name or message")}` + (p.photoOptional ? "" : " <span>(optional)</span>");
  $("d-text").placeholder = p.placeholder || "e.g. Priya";
  if (p.extra) {
    $("d-extra-wrap").hidden = false;
    $("d-extra-label").textContent = "4. " + p.extra.label;
    $("d-extra").placeholder = p.extra.placeholder || "";
  }
  $("product-switch").innerHTML = "<span class=\"sr-only\">Personalise:</span>" + keys.map((k) =>
    `<a href="${pageLink(k)}"${k === key ? ' aria-current="page"' : ""}>${esc(PRODUCT_PAGES[k].title)}</a>`
  ).join("");

  renderDetails(p);

  // Mobile cases: customer picks brand and model first, then the designer opens on the page
  let phone = null;
  if (p.phones) {
    phone = renderPhonePicker(p, key);
    if (!phone) { $("gallery").hidden = true; return; }
    state.extra = phone;
    $("d-extra").value = phone;
    $("d-extra").readOnly = true;
    document.title = `${phone} Case – MG Print`;
  }

  const inline = !!phone || !!p.direct;
  if (p.direct && !p.phones) {
    $("design-steps").innerHTML = [p.typeLabel, `Upload ${what}`, "Buy"]
      .map((s, i) => `<li><b>${i + 1}</b> ${esc(s)}</li>`).join("");
  }

  function renderGallery() {
    const group = p.types[state.type].group;
    $("style-tabs").hidden = groups.length < 2;
    $("style-tabs").innerHTML = groups.map((g) =>
      `<button type="button" class="chip ${g === group ? "active" : ""}" data-group="${esc(g)}" aria-pressed="${g === group}">${esc(g)}</button>`
    ).join("");
    $("design-tabs").innerHTML = tags.map((t) =>
      `<button type="button" class="chip ${t === state.tag ? "active" : ""}" data-tag="${esc(t)}" aria-pressed="${t === state.tag}">${esc(t)}</button>`
    ).join("");
    const list = designs.map((d, i) => ({ d, i })).filter(({ d }) => state.tag === "All" || d.tag === state.tag);
    $("design-count").textContent = `Showing ${list.length} design${list.length === 1 ? "" : "s"}` +
      (state.photo ? " with your photo" : "");
    $("design-grid").innerHTML = list.map(({ d, i }) =>
      `<div class="card design-card">
        <div class="obj-stage">${mockupHTML(shown(), d, state.photo, state.name)}</div>
        <div class="card-body">
          <h3>${esc(d.name)}</h3>
          <p>${esc(d.tag)}</p>
          <div class="card-foot">
            <span class="price${fromPrice > 0 ? "" : " ask"}">${fromRupees(fromPrice)}</span>
            <button type="button" class="btn-small" data-design="${i}">Start design</button>
          </div>
        </div>
      </div>`
    ).join("");
  }

  function renderDesigner() {
    const d = designs[state.design];
    const type = p.types[state.type];
    syncHearts();
    $("d-mockup").innerHTML = mockupHTML({ ...shown(), adj: state.photo && !p.sides ? state.adj : null }, d, state.photo || p.samplePhoto, state.name, accentFor(d));
    // cover: the real product photo shows until the customer adds a photo or text (types with their own photo skip it)
    const designed = state.photo || state.name.trim() || (p.sides && usedSides().length);
    const cover = coverOf(type, colorOf());
    if (cover && !type.photo && !designed) $("d-mockup").insertAdjacentHTML("beforeend", `<img class="cover-shot${p.coverFill ? " fill" : ""}" src="${esc(cover)}" alt="">`);
    $("d-preview-note").textContent = state.photo || d.layout === "text" ? "Live preview · your photo stays on your device"
      : p.samplePhoto ? "Showing a sample photo — upload yours to see it on your product" : "Upload your photo to see it on your product";
    renderHearts();
    $("d-tag").textContent = d.tag;
    $("d-title").textContent = phone ? `${phone} Case` : p.direct ? p.name : `${d.name} ${p.name}`;
    // Group buttons (e.g. MDF / Metal) – the options below show only the chosen group
    const group = type.group;
    $("d-groups").hidden = groups.length < 2;
    $("d-groups").innerHTML = groups.length < 2 ? "" : groups.map((g) =>
      `<button type="button" class="chip ${g === group ? "active" : ""}" data-group="${esc(g)}" aria-pressed="${g === group}">${esc(g)}</button>`).join("");
    $("d-types").innerHTML = p.types.map((t, i) => groups.length > 1 && t.group !== group ? "" :
      `<button type="button" class="size-opt ${i === state.type ? "active" : ""}" data-type="${i}" aria-pressed="${i === state.type}"><b>${esc(t.label)}</b><small>${[t.note && esc(t.note), t.price > 0 && rupees(t.price)].filter(Boolean).join(" · ")}</small></button>`
    ).join("");
    const colors = colorList();
    $("d-colors").hidden = !colors.length;
    $("d-colors").innerHTML = colors.length ? `<span class="option-label">${esc(colorLabel())}: <b>${esc(colorOf().name)}</b></span>
      <div class="swatches">${colors.map((c, i) => `<button type="button" class="swatch ${i === state.color ? "active" : ""}" data-color="${i}" style="--sw:${esc(c.hex)}" aria-label="${esc(c.name)}" aria-pressed="${i === state.color}" title="${esc(c.name)}"></button>`).join("")}</div>` : "";
    $("d-price").textContent = rupees(type.price * state.qty);
    $("d-price").classList.toggle("on-request", !(type.price > 0));
    $("d-price-note").textContent = type.price > 0 ? "Inclusive of all taxes" : "Tap Buy now and we'll send you the price on WhatsApp";
    // Optional MRP: add "mrp" to a type to show the old price crossed out and the % off
    const off = type.mrp > type.price && type.price > 0 ? Math.round((1 - type.price / type.mrp) * 100) : 0;
    $("d-mrp").hidden = !off;
    $("d-mrp").innerHTML = off ? `<s>${rupees(type.mrp * state.qty)}</s> <b>${off}% off</b>` : "";
    $("d-qty").textContent = state.qty;
    if (p.sides) renderSides();
    renderEditor();
    refresh3D();
  }

  // Heart buttons under the preview (heart clock): pick a heart to give it its own photo and edits
  function renderHearts() {
    const c = collageOf();
    $("d-photo").multiple = !!c; // choose several photos at once to fill the hearts in order
    const on = !!c && heartsUsed();
    $("d-hearts").hidden = !on;
    if (!p.sides) $("d-photo-label").innerHTML = c ? `2. Upload your photos <span>(up to ${c.slots.length})</span>`
      : `2. Upload your ${what}` + (p.photoOptional ? " <span>(optional)</span>" : "");
    showUpload();
    if (!on) return;
    $("d-preview-note").textContent = "Tap a heart to give it a different photo";
    $("d-hearts").innerHTML = `<div class="heart-row" role="group" aria-label="Hearts">${state.hearts.map((h, i) =>
      `<button type="button" class="heart-btn ${i === state.slot ? "active" : ""}" data-heart="${i}" aria-pressed="${i === state.slot}" aria-label="Heart ${i + 1}${h ? "" : " (empty)"}">
        <i style="clip-path:${heartClip()}">${h ? `<img src="${esc(h.photo)}" alt="">` : "+"}</i><span>${i + 1}</span></button>`).join("")}</div>
      <div class="heart-actions">
        <label class="heart-act" for="d-photo">${state.photo ? "Change" : "Add"} photo for heart ${state.slot + 1}</label>
        ${state.photo ? `<button type="button" class="heart-act" data-all>Use this photo in every heart</button>` : ""}
      </div>`;
  }

  // Print position buttons (T-shirts, polos & hoodies)
  function renderSides() {
    keepSide();
    const where = placeName(state.side).toLowerCase();
    $("d-sides").hidden = false;
    $("d-sides").innerHTML = Object.keys(PRINT_PLACES).map((k) =>
      `<button type="button" class="chip ${k === state.side ? "active" : ""}" data-side="${k}" aria-pressed="${k === state.side}">${placeName(k)}${sideUsed(k) ? " ✓" : ""}</button>`
    ).join("");
    $("d-photo-label").innerHTML = `2. Upload your ${what} <span>(${where})</span>`;
    $("d-text-label").innerHTML = `3. ${esc(p.textLabel || "Add a name or message")} <span>(${where}, optional)</span>`;
    $("d-preview-note").textContent = state.photo ? "Live preview · tap another print area to edit it"
      : `Upload a ${what} or add text for the ${where}`;
    $("d-mockup").classList.add("show-area");
  }

  // Photo editor under the preview: an "Upload" button before there's a photo, then Crop / Shape / Filters / Adjust tabs
  let looksFor = null; // the photo the filter thumbnails were drawn with
  function renderEditor() {
    const a = state.adj, has = !!state.photo;
    $("d-preview-upload").hidden = has;
    $("d-preview-upload-text").textContent = `Upload ${what}` + (p.sides ? ` for the ${placeName(state.side).toLowerCase()}` : "") +
      (collageOf() && heartsUsed() ? ` for heart ${state.slot + 1}` : collageOf() ? "s" : "");
    $("d-edit-open").hidden = !has || state.editing;
    $("d-adjust").hidden = !has || !state.editing;
    if (!has) return;
    if (!p.sides && state.tab === "shape") state.tab = "crop";
    $("d-tabs").querySelectorAll("[data-tab]").forEach((b) => {
      b.hidden = b.dataset.tab === "shape" && !p.sides;
      b.classList.toggle("active", b.dataset.tab === state.tab);
      b.setAttribute("aria-selected", b.dataset.tab === state.tab);
    });
    $("d-adjust").querySelectorAll("[data-pane]").forEach((el) => { el.hidden = el.dataset.pane !== state.tab; });
    $("d-tip").textContent = p.sides ? "Drag the photo to move it · drag a corner to resize · drag an edge to stretch · drag ⟳ to rotate"
      : "Drag the photo to move it · scroll or pinch to zoom";
    $("d-fit").hidden = !!p.sides;
    $("d-fit").querySelectorAll("[data-fit]").forEach((b) => { b.classList.toggle("active", b.dataset.fit === a.fit); b.setAttribute("aria-pressed", b.dataset.fit === a.fit); });
    $("d-shapes").innerHTML = Object.keys(PHOTO_SHAPES).map((k) =>
      `<button type="button" class="${k === a.shape ? "active" : ""}" data-shape="${k}" aria-pressed="${k === a.shape}">${PHOTO_SHAPES[k].label}</button>`
    ).join("");
    if (looksFor !== state.photo) {
      looksFor = state.photo;
      $("d-looks").innerHTML = Object.keys(PHOTO_FILTERS).map((k) =>
        `<button type="button" class="look" data-look="${k}"><img src="${esc(state.photo)}" alt="" style="filter:${PHOTO_FILTERS[k].css || "none"}"><span>${PHOTO_FILTERS[k].label}</span></button>`
      ).join("");
    }
    $("d-looks").querySelectorAll("[data-look]").forEach((b) => { b.classList.toggle("active", b.dataset.look === a.look); b.setAttribute("aria-pressed", b.dataset.look === a.look); });
    applyAdjust();
  }

  // Puts the customer's edits on the photo. T-shirts etc. also get a frame of mouse handles around it.
  function applyAdjust() {
    const a = state.adj;
    $("d-adj-info").textContent = `Zoom ${a.scale}% · Rotation ${a.rot}°` + (p.sides ? ` · Width ${a.sw}% · Height ${a.sh}%` : "");
    $("d-adjust").querySelectorAll("[data-adj]").forEach((i) => {
      i.value = a[i.dataset.adj];
      const out = i.parentElement.querySelector(".val");
      if (out) out.textContent = a[i.dataset.adj] + "%";
    });
    if (!p.sides) {
      const imgs = state.photo ? $("d-mockup").querySelectorAll(".mp-photo img, .collage-slot.active img") : [];
      $("d-mockup").classList.toggle("can-pan", imgs.length > 0);
      imgs.forEach((img) => { img.style.cssText = adjStyle(a); });
      refresh3D();
      return;
    }
    const box = $("d-mockup").querySelector(".garment-print.active .print");
    const img = box && box.querySelector(".mp-photo img");
    $("d-mockup").classList.toggle("can-drag", !!img);
    if (!img) return;
    let frame = box.querySelector(".sel-frame");
    if (!frame) {
      box.insertAdjacentHTML("beforeend", `<div class="sel-frame" aria-hidden="true">
          <i class="h-size tl"></i><i class="h-size tr"></i><i class="h-size bl"></i><i class="h-size br"></i>
          <i class="h-side t"></i><i class="h-side b"></i><i class="h-side l"></i><i class="h-side r"></i><i class="h-rot">⟳</i></div>`);
      frame = box.querySelector(".sel-frame");
      if (!img.complete) img.addEventListener("load", applyAdjust, { once: true });
    }
    // The photo is fitted inside the box, so the frame follows the photo's own shape
    const r = box.getBoundingClientRect();
    const imgAR = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : r.width / r.height;
    const boxAR = r.width / r.height;
    let fw = imgAR > boxAR ? 1 : imgAR / boxAR;
    let fh = imgAR > boxAR ? boxAR / imgAR : 1;
    // Cut the photo to the chosen shape (in % of the photo's box, so the preview cards can reuse it)
    const shape = PHOTO_SHAPES[a.shape];
    a.clip = "";
    if (shape.pts && r.width && r.height) {
      const w = (fw * r.width) / 2, h = (fh * r.height) / 2, s = Math.min(w, h);
      const pts = shape.fit ? shape.pts(s) : shape.pts(w, h);
      a.clip = `polygon(${pts.map(([x, y]) => `${(50 + (x / r.width) * 100).toFixed(2)}% ${(50 + (y / r.height) * 100).toFixed(2)}%`).join(", ")})`;
      if (shape.fit) { fw = (2 * s) / r.width; fh = (2 * s) / r.height; }
    }
    img.style.cssText = adjStyle(a);
    Object.assign(frame.style, {
      left: `calc(50% + ${a.x}%)`, top: `calc(50% + ${a.y}%)`,
      width: (fw * a.scale * a.sw) / 100 + "%", height: (fh * a.scale * a.sh) / 100 + "%",
      transform: `translate(-50%, -50%) rotate(${a.rot}deg)`,
    });
  }
  const clampMove = (n) => Math.max(-800, Math.min(800, Math.round(n)));
  const clampScale = (n) => Math.max(10, Math.min(400, Math.round(n)));
  const clampStretch = (n) => Math.max(20, Math.min(400, Math.round(n)));

  function showUpload() {
    const side = p.sides ? ` for the ${placeName(state.side).toLowerCase()}` : "";
    $("d-upload").classList.toggle("done", !!state.photo);
    $("d-upload-title").textContent = state.photo ? state.photoName + " added ✓" : `Tap to upload ${what}` + side;
    $("d-upload-sub").textContent = state.photo ? "Tap to change photo" : "JPG or PNG, high resolution recommended";
    const c = collageOf();
    if (c && heartsUsed()) {
      $("d-upload-title").textContent = state.photo ? `Heart ${state.slot + 1}: ${state.photoName} ✓` : `Tap to upload a photo for heart ${state.slot + 1}`;
      $("d-upload-sub").textContent = `Tip: choose several photos at once to fill the hearts in order`;
    } else if (c) {
      $("d-upload-title").textContent = "Tap to upload your photos";
      $("d-upload-sub").textContent = `Choose 1 photo for every heart, or up to ${c.slots.length} photos (one per heart)`;
    }
    // Small photos print blurry: warn before the customer orders
    const small = state.photo && state.photoSize && Math.min(...state.photoSize) < MIN_PHOTO_PX;
    $("d-photo-warn").hidden = !small;
    if (small) $("d-photo-warn").textContent = `⚠ This ${what} is small (${state.photoSize.join(" × ")} px) and may print blurry. ` +
      "For a sharp print, please upload a bigger, original photo (not a screenshot or a WhatsApp-forwarded image).";
  }

  // 3D view: the print on the 2D preview is copied onto a 3D model of the product (not for T-shirts, polos & hoodies)
  let viewer = null, view3d = false, redraw = 0;
  $("d-view").hidden = !!p.sides;
  function refresh3D() {
    if (!view3d || !viewer || redraw) return;
    redraw = requestAnimationFrame(() => {
      redraw = 0;
      const THREE = window.THREE;
      // Collage products: the whole product photo (with the customer's photo in its windows) goes on the model
      const collage = $("d-mockup").querySelector(".obj-collage");
      const print = collage || $("d-mockup").querySelector(".print");
      if (!print) return;
      print.querySelectorAll(".mp-photo img, .obj-bg, .collage-slot img").forEach((img) => {
        if (!img.complete) img.addEventListener("load", refresh3D, { once: true });
      });
      const r = print.getBoundingClientRect();
      const edits = state.photo ? state.adj : null;
      // Heart clock: each heart has its own edits (the one being edited uses the live ones)
      const heartEdits = state.hearts && state.hearts.map((h, i) => (i === state.slot ? edits : h && h.adj));
      // Magic mug: a black mug whose photo fades into black at the top, like the 2D preview
      const magic = p.photo && p.photo.cls === "magic";
      const tex = new THREE.CanvasTexture(collage ? drawCollageCanvas(collage, heartEdits) : magic ? magicFade(drawPrintCanvas(print, edits)) : drawPrintCanvas(print, edits));
      tex.encoding = THREE.sRGBEncoding;
      tex.anisotropy = 4;
      const c = colorOf();
      viewer.show(build3D(THREE, magic ? "magicmug" : p.shape, r.width / (r.height || 1), tex, c && c.hex, p.cam));
    });
  }
  $("d-view").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-view]");
    if (!b) return;
    view3d = b.dataset.view === "3d";
    $("d-view").querySelectorAll("[data-view]").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-pressed", x === b); });
    $("d-3d").hidden = !view3d;
    if (!view3d) { if (viewer) viewer.stop(); return; }
    try {
      const THREE = await loadThree();
      if (!viewer) viewer = makeViewer(THREE, $("d-3d-canvas"));
      viewer.start();
      refresh3D();
    } catch (err) {
      $("d-3d-hint").textContent = "Sorry, the 3D view could not load. Please check your internet connection.";
    }
  });
  $("d-3d-reset").addEventListener("click", () => { if (viewer) viewer.reset(); });

  function flipTo(side) {
    keepSide();
    state.side = side;
    const s = state.sides[side] || { photo: null, photoName: "", name: "", adj: newAdj() };
    Object.assign(state, { photo: s.photo, photoName: s.photoName, photoSize: null, name: s.name, adj: { ...s.adj } });
    $("d-text").value = state.name;
    showUpload();
    renderDesigner();
  }

  // Returns an error message, or "" when the order is ready
  function problem() {
    const d = designs[state.design];
    if (p.sides) return usedSides().length ? "" : "Please upload a photo or add text for at least one print position.";
    if (needsPhoto(d) && !state.photo && !(collageOf() && filledHearts().length)) return "Please upload your photo first.";
    if ((p.photoOptional || d.layout === "text") && !state.name.trim()) return "Please add your " + (p.textLabel || "name").toLowerCase() + ".";
    if (p.extra && p.extra.required && !state.extra.trim()) return "Please enter " + p.extra.label.toLowerCase() + ".";
    return "";
  }
  function showProblem() {
    const msg = problem();
    $("d-alert").textContent = msg;
    $("d-alert").hidden = !msg;
    return !!msg;
  }

  $("style-tabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-group]");
    if (!b) return;
    state.type = p.types.findIndex((t) => t.group === b.dataset.group);
    state.color = 0;
    renderGallery();
  });

  $("design-tabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tag]");
    if (!b) return;
    state.tag = b.dataset.tag;
    renderGallery();
  });

  $("design-grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-design]");
    if (!b) return;
    state.design = Number(b.dataset.design);
    $("d-alert").hidden = true;
    renderDesigner();
    dialog.showModal();
  });

  $("designer-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", renderGallery);

  $("d-types").addEventListener("click", (e) => {
    const b = e.target.closest("[data-type]");
    if (!b) return;
    state.type = Number(b.dataset.type);
    state.color = 0;
    renderDesigner();
  });

  $("d-groups").addEventListener("click", (e) => {
    const b = e.target.closest("[data-group]");
    if (!b) return;
    state.type = p.types.findIndex((t) => t.group === b.dataset.group);
    state.color = 0;
    renderDesigner();
  });

  $("d-colors").addEventListener("click", (e) => {
    const b = e.target.closest("[data-color]");
    if (!b) return;
    state.color = Number(b.dataset.color);
    renderDesigner();
  });

  // Photo stays on the visitor's device; it is shown on every design
  $("d-photo").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (collageOf() && e.target.files.length > 1) { fillHearts([...e.target.files]); e.target.value = ""; return; }
    if (!/^image\/(jpeg|png)$/.test(file.type)) { alert("Please choose a JPG or PNG photo."); return; }
    if (file.size > 20 * 1024 * 1024) { alert("Please choose a photo smaller than 20 MB."); return; }
    const reader = new FileReader();
    const side = state.side; // a big photo can finish loading after the customer has flipped sides
    reader.onload = () => {
      if (p.sides && side !== state.side) {
        state.sides[side] = { ...state.sides[side], photo: reader.result, photoName: file.name, adj: newAdj() };
        renderDesigner();
        return;
      }
      // A new photo opens the editor on the Crop tab
      Object.assign(state, { photo: reader.result, photoName: file.name, photoSize: null, adj: newAdj(), editing: true, tab: "crop" });
      const probe = new Image();
      probe.onload = () => { if (state.photo === probe.src) { state.photoSize = [probe.naturalWidth, probe.naturalHeight]; showUpload(); } };
      probe.src = reader.result;
      if (designs.length > 1) state.design = 1; // polos: switch to the logo layout
      showUpload();
      $("d-alert").hidden = true;
      renderDesigner();
    };
    reader.readAsDataURL(file);
    e.target.value = ""; // lets the same file be chosen again later
  });

  // Heart clock: several photos chosen at once go into the hearts in order, starting at the selected heart
  function fillHearts(files) {
    const ok = files.filter((f) => /^image\/(jpeg|png)$/.test(f.type) && f.size <= 20 * 1024 * 1024);
    if (ok.length < files.length) alert("Some files were skipped. Please choose JPG or PNG photos smaller than 20 MB.");
    const n = state.hearts.length;
    const start = state.slot; // photos can take a moment to load: fill from the heart that was selected when they were chosen
    const read = (f) => new Promise((done) => {
      const reader = new FileReader();
      reader.onload = () => {
        const probe = new Image();
        probe.onload = () => done({ photo: reader.result, photoName: f.name, photoSize: [probe.naturalWidth, probe.naturalHeight], adj: newAdj() });
        probe.onerror = () => done(null);
        probe.src = reader.result;
      };
      reader.onerror = () => done(null);
      reader.readAsDataURL(f);
    });
    Promise.all(ok.slice(0, n).map(read)).then((hearts) => {
      keepHeart();
      hearts.filter(Boolean).forEach((h, k) => { state.hearts[(start + k) % n] = h; });
      pickHeart(start, false);
      state.editing = !!state.photo;
      state.tab = "crop";
      $("d-alert").hidden = true;
      renderEditor();
    });
  }
  $("d-hearts").addEventListener("click", (e) => {
    const b = e.target.closest("[data-heart]");
    if (b) { pickHeart(Number(b.dataset.heart)); return; }
    if (e.target.closest("[data-all]") && state.photo) {
      state.hearts = state.hearts.map(heartOf);
      renderDesigner();
    }
  });

  // Photo editor buttons: tabs, rotate, flip, fit/fill, shapes, filters, reset, remove, apply
  $("d-adjust").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const a = state.adj, act = b.dataset.act;
    if (b.dataset.tab) state.tab = b.dataset.tab;
    else if (b.dataset.shape) a.shape = b.dataset.shape;
    else if (b.dataset.look) a.look = b.dataset.look;
    else if (b.dataset.fit !== undefined) a.fit = b.dataset.fit;
    else if (act === "rot-l" || act === "rot-r") a.rot = ((a.rot + (act === "rot-l" ? -90 : 90) + 540) % 360) - 180;
    else if (act === "flip") a.flip = !a.flip;
    else if (act === "center") { a.x = 0; a.y = 0; }
    else if (act === "unstretch") { a.sw = 100; a.sh = 100; }
    else if (act === "colours") Object.assign(a, { look: "none", br: 100, ct: 100, sat: 100 });
    else if (act === "reset") state.adj = newAdj();
    else if (act === "done") state.editing = false;
    else if (act === "remove") {
      Object.assign(state, { photo: null, photoName: "", adj: newAdj(), editing: false });
      showUpload();
      renderDesigner();
      return;
    }
    renderEditor();
  });
  // Sliders (zoom, stretch, brightness…) update the photo without re-drawing the panel, so the slider stays grabbed
  $("d-adjust").addEventListener("input", (e) => {
    const k = e.target.dataset.adj;
    if (!k) return;
    state.adj[k] = Number(e.target.value);
    applyAdjust();
  });
  $("d-edit-open").addEventListener("click", () => { state.editing = true; renderEditor(); });

  if (!p.sides) {
    // Drag the photo to move it inside the print area; mouse wheel or two-finger pinch zooms
    const mock = $("d-mockup");
    const fingers = new Map();
    let pan = null;
    const startPan = (img) => {
      const r = img.parentElement.getBoundingClientRect();
      const pts = [...fingers.values()];
      pan = { w: r.width || 1, h: r.height || 1, start: { ...state.adj }, from: { ...pts[0] },
        dist: pts.length > 1 ? Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1 : 0 };
    };
    mock.addEventListener("pointerdown", (e) => {
      // Heart clock: tapping another heart selects it
      const heart = e.target.closest(".collage-slot:not(.active)");
      if (heart) { pickHeart(Number(heart.dataset.i)); return; }
      const img = state.photo && e.target.closest(".mp-photo img, .collage-slot.active img");
      if (!img) return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      startPan(img);
      mock.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    mock.addEventListener("pointermove", (e) => {
      if (!pan || !fingers.has(e.pointerId)) return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const pts = [...fingers.values()], a = state.adj;
      if (pts.length > 1 && pan.dist) a.scale = clampScale((pan.start.scale * Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y)) / pan.dist);
      else {
        a.x = clampMove(pan.start.x + ((pts[0].x - pan.from.x) / pan.w) * 100);
        a.y = clampMove(pan.start.y + ((pts[0].y - pan.from.y) / pan.h) * 100);
      }
      applyAdjust();
    });
    const endPan = (e) => {
      fingers.delete(e.pointerId);
      const img = mock.querySelector(".mp-photo img, .collage-slot.active img");
      if (fingers.size && img) startPan(img); else pan = null; // one finger left after a pinch: carry on moving
    };
    mock.addEventListener("pointerup", endPan);
    mock.addEventListener("pointercancel", endPan);
    mock.addEventListener("wheel", (e) => {
      if (!state.photo || !e.target.closest(".mp-photo, .collage-slot.active")) return;
      e.preventDefault();
      state.adj.scale = clampScale(state.adj.scale - Math.sign(e.deltaY) * 5);
      applyAdjust();
    }, { passive: false });
  }

  if (p.sides) {
    $("d-sides").addEventListener("click", (e) => {
      const b = e.target.closest("[data-side]");
      if (b && b.dataset.side !== state.side) flipTo(b.dataset.side);
    });

    // Mouse (or finger) on the preview: drag the photo to move it, a corner to resize, an edge to stretch, ⟳ to rotate.
    // Clicking another print on the garment selects it. The mouse wheel over the photo also resizes.
    const mock = $("d-mockup");
    let drag = null;
    mock.addEventListener("pointerdown", (e) => {
      const print = e.target.closest(".garment-print");
      if (!print) return;
      if (!print.classList.contains("active")) { flipTo(print.dataset.place); return; }
      if (!state.photo) return;
      const r = print.getBoundingClientRect();
      const a = state.adj;
      // centre of the photo on screen
      const cx = r.left + r.width / 2 + (a.x / 100) * r.width;
      const cy = r.top + r.height / 2 + (a.y / 100) * r.height;
      const side = e.target.closest(".h-side");
      const mode = e.target.closest(".h-rot") ? "rotate" : e.target.closest(".h-size") ? "size" : side ? "stretch" : "move";
      // Stretching works along the photo's own (rotated) width or height
      const t = (a.rot * Math.PI) / 180;
      const axis = side && (side.classList.contains("l") || side.classList.contains("r")) ? [Math.cos(t), Math.sin(t), "sw"] : [-Math.sin(t), Math.cos(t), "sh"];
      drag = { id: e.pointerId, mode, sx: e.clientX, sy: e.clientY, w: r.width, h: r.height, cx, cy, start: { ...a }, axis,
        dist: Math.hypot(e.clientX - cx, e.clientY - cy) || 1, angle: Math.atan2(e.clientY - cy, e.clientX - cx) };
      drag.reach = Math.abs((e.clientX - cx) * axis[0] + (e.clientY - cy) * axis[1]) || 1;
      mock.setPointerCapture(e.pointerId);
      mock.classList.add("dragging");
      e.preventDefault();
    });
    mock.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const a = state.adj;
      if (drag.mode === "move") {
        a.x = clampMove(drag.start.x + ((e.clientX - drag.sx) / drag.w) * 100);
        a.y = clampMove(drag.start.y + ((e.clientY - drag.sy) / drag.h) * 100);
      } else if (drag.mode === "size") {
        a.scale = clampScale(drag.start.scale * (Math.hypot(e.clientX - drag.cx, e.clientY - drag.cy) / drag.dist));
      } else if (drag.mode === "stretch") {
        const [ux, uy, k] = drag.axis;
        a[k] = clampStretch(drag.start[k] * (Math.abs((e.clientX - drag.cx) * ux + (e.clientY - drag.cy) * uy) / drag.reach));
      } else {
        const turn = ((Math.atan2(e.clientY - drag.cy, e.clientX - drag.cx) - drag.angle) * 180) / Math.PI;
        a.rot = ((Math.round(drag.start.rot + turn) + 540) % 360) - 180;
      }
      applyAdjust();
    });
    const endDrag = () => { drag = null; mock.classList.remove("dragging"); };
    mock.addEventListener("pointerup", endDrag);
    mock.addEventListener("pointercancel", endDrag);
    mock.addEventListener("wheel", (e) => {
      if (!state.photo || !e.target.closest(".garment-print.active")) return;
      e.preventDefault();
      state.adj.scale = clampScale(state.adj.scale - Math.sign(e.deltaY) * 5);
      applyAdjust();
    }, { passive: false });
  }

  $("d-text").addEventListener("input", (e) => { state.name = e.target.value; renderDesigner(); });
  $("d-extra").addEventListener("input", (e) => { state.extra = e.target.value; });
  $("d-minus").addEventListener("click", () => { state.qty = Math.max(1, state.qty - 1); renderDesigner(); });
  $("d-plus").addEventListener("click", () => { state.qty = Math.min(99, state.qty + 1); renderDesigner(); });

  $("d-cart").addEventListener("click", () => {
    if (showProblem()) return;
    const d = designs[state.design];
    const type = p.types[state.type];
    const cart = getCart();
    cart.push({
      product: p.name,
      design: d.name,
      type: typeName(type),
      colour: colorOf() ? colorOf().name : "",
      price: type.price,
      qty: state.qty,
      caption: p.sides ? "" : state.name,
      details: p.sides ? usedSides().map(sideLine).join(" | ")
        : collageOf() ? [state.extra, ...heartLines()].filter(Boolean).join(" | ")
        : [state.extra, state.photo && `Photo: ${adjSummary(state.adj)}`].filter(Boolean).join(" | "),
      photoName: p.sides ? usedSides().map((k) => state.sides[k].photoName).filter(Boolean).join(", ") : collageOf() ? heartNames() : state.photoName,
    });
    saveCart(cart);
    if (!inline) dialog.close();
    toast("Added to cart ✓");
  });

  // Until you connect a payment gateway, "Buy now" sends the order on WhatsApp
  $("d-buy").addEventListener("click", () => {
    if (showProblem()) return;
    const type = p.types[state.type];
    const lines = [
      "Hi MG Print, I want to order:",
      `${p.name} – ${typeName(type)}` + (colorOf() ? ` (${colorLabel()}: ${colorOf().name})` : ""),
      `Quantity: ${state.qty}`,
    ];
    if (p.sides) {
      const used = usedSides();
      lines.push(`Print: ${used.map(placeName).join(" & ")}`, ...used.map(sideLine));
      const photos = used.filter((k) => state.sides[k].photo).length;
      if (photos) lines.push(`I will send my ${photos > 1 ? "photos" : "photo"} here.`);
    } else {
      lines.push(`Text: ${state.name || "(none)"}`);
      if (p.extra) lines.push(`${p.extra.label}: ${state.extra || "(none)"}`);
      if (collageOf()) {
        const hearts = heartLines();
        if (hearts.length) lines.push(...hearts, `I will send my ${heartNames().includes(",") ? "photos" : "photo"} here.`);
      } else if (state.photo) lines.push(`Photo edits: ${adjSummary(state.adj)}`, "I will send my photo here.");
    }
    window.open("https://wa.me/" + SETTINGS.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });

  $("d-pin-check").addEventListener("click", () => {
    const pin = $("d-pin").value.trim();
    const ok = /^[1-9][0-9]{5}$/.test(pin);
    $("d-pin-result").textContent = ok ? "✓ We deliver to " + pin + "." : "Please enter a valid 6-digit pincode.";
    $("d-pin-result").style.color = ok ? "var(--teal)" : "#7A2410";
  });

  // No design gallery: show the designer right on the product page
  if (inline) {
    $("gallery").hidden = true;
    // Like a shop product page: designer straight under the breadcrumb, with the title and intro in its right column
    if (phone) $("phone-picker").after(dialog);
    else {
      document.querySelector(".breadcrumb").after(dialog);
      document.querySelector(".listing-head").style.display = "none";
      $("d-intro").textContent = p.intro;
      $("d-intro").hidden = false;
    }
    dialog.classList.add("designer-inline");
    renderDesigner();
    dialog.show();
    return;
  }

  renderGallery();
}

/* ---- Sections gently fade in as they scroll into view (skipped for people who prefer less motion) ---- */
function setupReveal() {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const seen = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("shown");
    seen.unobserve(en.target);
  }), { rootMargin: "0px 0px -8% 0px" });
  // Only sections still below the screen fade in; anything already visible is shown straight away
  document.querySelectorAll("main .section").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("reveal");
    seen.observe(el);
  });
  window.addEventListener("beforeprint", () => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("shown")));
}

/* ---- Search (homepage): opens the product page that best matches the words typed ---- */
function setupSearch() {
  const form = $("search");
  if (!form) return;
  const norm = (s) => s.toLowerCase().replace(/[-\s]+/g, " ");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const words = norm($("q").value).split(" ").filter((w) => w.length > 1).map((w) => w.replace(/(es|s)$/, ""));
    if (!words.length) return;
    let best = null, bestScore = 0;
    Object.entries(PRODUCT_PAGES).forEach(([key, p]) => {
      const text = norm(`${key} ${p.name} ${p.title}`);
      const flat = text.replace(/ /g, "");
      const score = words.filter((w) => text.includes(w) || flat.includes(w)).length;
      if (score > bestScore) { best = key; bestScore = score; }
    });
    if (best) location.href = pageLink(best);
    else if (confirm(`We couldn't find "${$("q").value.trim()}" on the website. Ask us about it on WhatsApp?`))
      window.open("https://wa.me/" + SETTINGS.whatsapp + "?text=" + encodeURIComponent(`Hi MG Print, do you make ${$("q").value.trim()}?`), "_blank", "noopener");
  });
}

/* ---- Cart page: change quantities, remove items, and send the whole order on WhatsApp ---- */
function setupCartPage() {
  const list = $("cart-list");
  if (!list) return;
  function render() {
    const cart = getCart();
    $("cart-empty").hidden = cart.length > 0;
    $("cart-summary").hidden = !cart.length;
    list.innerHTML = cart.map((it, i) => `<li class="cart-item">
        <div class="cart-info">
          <h3>${esc(it.product)}</h3>
          <p>${esc([it.type, it.colour].filter(Boolean).join(" · "))}</p>
          ${it.caption ? `<p>Text: “${esc(it.caption)}”</p>` : ""}
          ${it.photoName ? `<p>Photo: ${esc(it.photoName)}</p>` : ""}
          ${it.details ? `<p class="cart-details">${esc(it.details)}</p>` : ""}
        </div>
        <div class="cart-side">
          <b>${rupees(it.price * it.qty)}</b>
          <div class="qty">
            <button type="button" data-i="${i}" data-step="-1" aria-label="Decrease quantity">−</button>
            <span>${it.qty}</span>
            <button type="button" data-i="${i}" data-step="1" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="cart-remove" data-remove="${i}">Remove</button>
        </div>
      </li>`).join("");
    const total = cart.reduce((sum, it) => sum + it.price * it.qty, 0);
    const allPriced = cart.every((it) => it.price > 0);
    $("cart-total").textContent = allPriced ? rupees(total) : total > 0 ? `${rupees(total)} + items priced on request` : "We'll send you the price on WhatsApp";
    const p = getProfile();
    $("cart-deliver").innerHTML = !signedInUser()
      ? `<a href="account.html?next=cart.html">Sign in</a> to add your delivery address to the order automatically.`
      : p.address
        ? `Deliver to: <b>${esc([p.name, p.address, p.city, p.pin].filter(Boolean).join(", "))}</b> · <a href="account.html">Change</a>`
        : `<a href="account.html">Add your delivery address</a> so it goes with your order.`;
  }
  list.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const cart = getCart();
    if (b.dataset.remove !== undefined) cart.splice(Number(b.dataset.remove), 1);
    else if (b.dataset.step) {
      const it = cart[Number(b.dataset.i)];
      it.qty = Math.max(1, Math.min(99, it.qty + Number(b.dataset.step)));
    }
    saveCart(cart);
    render();
  });
  $("cart-clear").addEventListener("click", () => {
    if (!confirm("Remove everything from your cart?")) return;
    saveCart([]);
    render();
  });
  $("cart-order").addEventListener("click", () => {
    const cart = getCart();
    if (!cart.length) return;
    const lines = ["Hi MG Print, I want to order:", ""];
    cart.forEach((it, i) => {
      lines.push(`${i + 1}. ${it.product} – ${[it.type, it.colour].filter(Boolean).join(", ")} × ${it.qty}` + (it.price > 0 ? ` (${rupees(it.price * it.qty)})` : ""));
      if (it.caption) lines.push(`   Text: ${it.caption}`);
      if (it.details) lines.push(`   ${it.details}`);
      if (it.photoName) lines.push(`   Photo: ${it.photoName}`);
    });
    lines.push("", `Total: ${$("cart-total").textContent}`);
    if (cart.some((it) => it.photoName)) lines.push("I will send my photos here.");
    const p = signedInUser() ? getProfile() : {};
    const where = [p.address, p.city, p.pin].filter(Boolean).join(", ");
    if (p.name || p.phone || where) {
      lines.push("", "Deliver to:");
      if (p.name) lines.push(p.name);
      if (p.phone) lines.push(`Mobile: ${p.phone}`);
      if (where) lines.push(where);
    }
    window.open("https://wa.me/" + SETTINGS.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });
  render();
}

/* ---- 3D view (three.js is loaded only when a customer opens it) ---- */
let threeLoading = null;
function loadThree() {
  threeLoading = threeLoading || new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    s.onload = () => resolve(window.THREE);
    s.onerror = () => { threeLoading = null; reject(new Error("3D viewer could not load")); };
    document.head.appendChild(s);
  });
  return threeLoading;
}

// Copies the print from the 2D preview (background, photo with the customer's edits, text) onto a canvas
function drawPrintCanvas(print, adj) {
  const box = print.getBoundingClientRect();
  const k = 1024 / Math.max(box.width, box.height, 1);
  const cv = document.createElement("canvas");
  cv.width = Math.max(2, Math.round(box.width * k));
  cv.height = Math.max(2, Math.round(box.height * k));
  const ctx = cv.getContext("2d");
  const mp = print.querySelector(".mp");
  const bg = mp ? getComputedStyle(mp).backgroundColor : "";
  ctx.fillStyle = !bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)" ? "#fff" : bg;
  ctx.fillRect(0, 0, cv.width, cv.height);
  const rel = (el) => { const r = el.getBoundingClientRect(); return { x: (r.left - box.left) * k, y: (r.top - box.top) * k, w: r.width * k, h: r.height * k }; };
  const img = print.querySelector(".mp-photo img");
  if (img && img.naturalWidth) {
    const r = rel(img.parentElement);
    const a = adj || { scale: 100, sw: 100, sh: 100, x: 0, y: 0, rot: 0, flip: false };
    const s = (getComputedStyle(img).objectFit === "contain" ? Math.min : Math.max)(r.w / img.naturalWidth, r.h / img.naturalHeight);
    const radius = getComputedStyle(img.parentElement).borderTopLeftRadius;
    const round = radius.endsWith("%") ? parseFloat(radius) >= 50 : parseFloat(radius) * k >= Math.min(r.w, r.h) / 2 - 1;
    ctx.save();
    ctx.beginPath();
    if (round) ctx.ellipse(r.x + r.w / 2, r.y + r.h / 2, r.w / 2, r.h / 2, 0, 0, 2 * Math.PI);
    else ctx.rect(r.x, r.y, r.w, r.h);
    ctx.clip();
    ctx.translate(r.x + r.w / 2 + (a.x / 100) * r.w, r.y + r.h / 2 + (a.y / 100) * r.h);
    ctx.rotate((a.rot * Math.PI) / 180);
    ctx.scale(((a.flip ? -1 : 1) * a.scale * a.sw) / 10000, (a.scale * a.sh) / 10000);
    ctx.filter = (adj && adjFilter(adj)) || "none";
    ctx.drawImage(img, (-img.naturalWidth * s) / 2, (-img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
    ctx.restore();
  }
  print.querySelectorAll(".mp-title, .mp-name").forEach((el) => {
    const cs = getComputedStyle(el);
    let text = el.textContent.trim();
    if (!text || cs.display === "none") return;
    if (cs.textTransform === "uppercase") text = text.toUpperCase();
    const r = rel(el);
    ctx.fillStyle = cs.color;
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${parseFloat(cs.fontSize) * k}px ${cs.fontFamily}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, r.x + r.w / 2, r.y + r.h / 2, r.w);
  });
  return cv;
}

// Copies a collage product (its photo plus the customer's photo in each window) onto a canvas
// adjs[i] = the customer's edits for window i
function drawCollageCanvas(obj, adjs) {
  const box = obj.getBoundingClientRect();
  const cv = document.createElement("canvas");
  cv.width = 1024;
  cv.height = Math.max(2, Math.round((1024 * box.height) / (box.width || 1)));
  const ctx = cv.getContext("2d");
  const bg = obj.querySelector(".obj-bg");
  if (bg && bg.naturalWidth) ctx.drawImage(bg, 0, 0, cv.width, cv.height);
  const heart = PHOTO_SHAPES.heart.pts(0.5);
  obj.querySelectorAll(".collage-slot").forEach((slot) => {
    const img = slot.querySelector("img");
    if (!img || !img.naturalWidth) return;
    const adj = adjs && adjs[Number(slot.dataset.i)];
    const a = adj || { scale: 100, sw: 100, sh: 100, x: 0, y: 0, rot: 0, flip: false };
    const size = (Number(slot.dataset.s) / 100) * cv.width;
    const turn = (Number(slot.dataset.rot) * Math.PI) / 180;
    ctx.save();
    ctx.translate((Number(slot.dataset.x) / 100) * cv.width, (Number(slot.dataset.y) / 100) * cv.height);
    ctx.rotate(turn);
    ctx.beginPath();
    heart.forEach(([x, y], i) => (i ? ctx.lineTo(x * size, y * size) : ctx.moveTo(x * size, y * size)));
    ctx.closePath();
    ctx.clip();
    ctx.rotate(-turn);
    // Same as the preview: the photo covers a square 1.42 × the window, then the customer's edits
    const S = size * 1.42;
    const fit = (getComputedStyle(img).objectFit === "contain" ? Math.min : Math.max)(S / img.naturalWidth, S / img.naturalHeight);
    ctx.translate((a.x / 100) * S, (a.y / 100) * S);
    ctx.rotate((a.rot * Math.PI) / 180);
    ctx.scale(((a.flip ? -1 : 1) * a.scale * a.sw) / 10000, (a.scale * a.sh) / 10000);
    ctx.filter = (adj && adjFilter(adj)) || "none";
    ctx.drawImage(img, (-img.naturalWidth * fit) / 2, (-img.naturalHeight * fit) / 2, img.naturalWidth * fit, img.naturalHeight * fit);
    ctx.restore();
  });
  return cv;
}

// Magic mug texture: the photo fades into black at the top, like the colour-changing reveal
function magicFade(cv) {
  const ctx = cv.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, cv.height);
  [[0, 0.98], [0.12, 0.9], [0.27, 0.5], [0.46, 0]].forEach(([at, a]) => g.addColorStop(at, `rgba(10,10,10,${a})`));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, cv.width, cv.height);
  return cv;
}

// A simple 3D model of the product with the print on it. kind = the product's shape, aspect = print width / height.
function build3D(THREE, kind, aspect, tex, color, cam) {
  const g = new THREE.Group();
  const mat = (c, extra) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.4, ...extra });
  const white = mat(0xffffff);
  const accent = mat(color || 0xffffff);
  const printMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4 });
  const add = (geo, m, x = 0, y = 0, z = 0) => { const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); g.add(mesh); return mesh; };
  // Print wrapped round a cylinder, centred at the front
  const wrap = (r, ph, maxTurn, y = 0, m = printMat) => {
    const len = Math.min((aspect * ph) / r, maxTurn);
    return add(new THREE.CylinderGeometry(r * 1.004, r * 1.004, ph, 96, 1, true, -len / 2, len), m, 0, y);
  };
  if (kind === "mug" || kind === "magicmug") {
    const shell = kind === "magicmug" ? mat(0x141414) : white; // the magic mug is black outside
    const R = 1, H = 2.3;
    add(new THREE.CylinderGeometry(R, R, H, 96, 1, true), shell);
    add(new THREE.CylinderGeometry(R * 0.94, R * 0.94, H, 96, 1, true), kind === "magicmug" ? mat(0x141414, { side: THREE.BackSide }) : mat(color || 0xffffff, { side: THREE.BackSide }));
    add(new THREE.RingGeometry(R * 0.94, R, 96), shell, 0, H / 2).rotation.x = -Math.PI / 2;
    add(new THREE.CircleGeometry(R * 0.94, 96), kind === "magicmug" ? shell : accent, 0, -H / 2 + 0.12).rotation.x = -Math.PI / 2;
    add(new THREE.CircleGeometry(R, 96), shell, 0, -H / 2).rotation.x = Math.PI / 2;
    add(new THREE.TorusGeometry(0.55, 0.13, 20, 48, Math.PI), kind === "magicmug" ? shell : accent, R - 0.04).rotation.z = -Math.PI / 2;
    wrap(R, H * 0.82, Math.PI * 0.92);
  } else if (kind === "bottle") {
    const R = 0.75, H = 3.3;
    add(new THREE.CylinderGeometry(R, R, H, 96), white);
    add(new THREE.CylinderGeometry(0.45, 0.6, 0.55, 64), mat(color || 0x333333), 0, H / 2 + 0.27);
    wrap(R, H * 0.6, Math.PI * 1.8);
  } else if (kind === "lamp") {
    add(new THREE.CylinderGeometry(1.1, 1.1, 2.2, 96, 1, true), mat(0xffffff, { emissive: 0x3a2f1c, side: THREE.DoubleSide }), 0, 0.3);
    add(new THREE.CylinderGeometry(0.9, 1.1, 0.4, 64), mat(0x8b5a2b), 0, -1);
    wrap(1.1, 2.2 * 0.85, Math.PI * 1.8, 0.3, new THREE.MeshBasicMaterial({ map: tex }));
  } else if (kind === "clock") {
    add(new THREE.CylinderGeometry(1.5, 1.5, 0.16, 96), white).rotation.x = Math.PI / 2;
    add(new THREE.CircleGeometry(1.42, 96), printMat, 0, 0, 0.081);
    add(new THREE.BoxGeometry(0.06, 0.75, 0.02), mat(0x222222), 0, 0.3, 0.1);
    add(new THREE.BoxGeometry(0.05, 1.05, 0.02), mat(0x222222), 0.35, 0.18, 0.12).rotation.z = -1.1;
  } else {
    // Flat products: frame, mouse pad, coaster, nameplate, phone case, album, cushion, keychain…
    const w = aspect >= 1 ? 2.8 : 2.8 * aspect, h = aspect >= 1 ? 2.8 / aspect : 2.8;
    const depth = { frame: 0.12, mousepad: 0.05, coaster: 0.1, nameplate: 0.1, case: 0.14, album: 0.35, cushion: 0.6, keychain: 0.08 }[kind] || 0.1;
    const side = mat({ album: 0xf2ede4, frame: 0xe8f1f4, case: 0x2a2a2a }[kind] || 0xffffff);
    add(new THREE.BoxGeometry(w, h, depth), [side, side, side, side, printMat, white]);
    if (kind === "case") {
      // Camera bump on the printed back, from the same layout as the 2D preview
      const c = CASE_CAMS[cam] || CASE_CAMS.sqbig;
      const at = (x, y) => [-w / 2 + x * w, h / 2 - y * w]; // fractions of the case width, from the top-left
      const dark = mat(0x141416, { roughness: 0.25 });
      const z = depth / 2;
      if (c.box) {
        const [bx, by, bw, bh, shape] = c.box;
        const [cx, cy] = at(bx + bw / 2, by + bh / 2);
        if (shape === "round") add(new THREE.CylinderGeometry((bw * w) / 2, (bw * w) / 2, 0.06, 48), dark, cx, cy, z + 0.03).rotation.x = Math.PI / 2;
        else add(new THREE.BoxGeometry(bw * w, bh * w, 0.06), dark, cx, cy, z + 0.03);
      }
      const lensZ = z + (c.box ? 0.06 : 0) + 0.03;
      c.lenses.forEach(([x, y]) => {
        const [lx, ly] = at(x, y);
        add(new THREE.CylinderGeometry(c.lr * w, c.lr * w, 0.06, 32), mat(0x0b0b0c, { roughness: 0.15, metalness: 0.4 }), lx, ly, lensZ).rotation.x = Math.PI / 2;
        add(new THREE.CircleGeometry(c.lr * 0.42 * w, 24), mat(0x1e2b3c, { roughness: 0.05, metalness: 0.6 }), lx, ly, lensZ + 0.031);
      });
      const [fx, fy] = at(...c.flash);
      add(new THREE.CircleGeometry(0.026 * w, 20), mat(0xf6e7b0, { emissive: 0x332a10 }), fx, fy, z + (c.box ? 0.061 : 0.001));
    }
  }
  return g;
}

// Turntable viewer: spins slowly, drag to turn
function makeViewer(THREE, host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0.8, 9);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8cfc4, 0.9));
  const sun = new THREE.DirectionalLight(0xffffff, 0.7);
  sun.position.set(3, 4, 6);
  scene.add(sun);
  const holder = new THREE.Group();
  scene.add(holder);
  let model = null, turn = { x: 0.1, y: 0.35 }, auto = true, drag = null, running = false, w = 0, h = 0;
  const cv = renderer.domElement;
  cv.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, start: { ...turn } }; auto = false; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", (e) => {
    if (!drag) return;
    turn.y = drag.start.y + (e.clientX - drag.x) * 0.01;
    turn.x = Math.max(-0.8, Math.min(0.8, drag.start.x + (e.clientY - drag.y) * 0.01));
  });
  const end = () => { drag = null; };
  cv.addEventListener("pointerup", end);
  cv.addEventListener("pointercancel", end);
  const dispose = (obj) => obj.traverse((m) => {
    if (!m.isMesh) return;
    m.geometry.dispose();
    [].concat(m.material).forEach((x) => { if (x.map) x.map.dispose(); x.dispose(); });
  });
  function frame() {
    if (!running) return;
    if (host.clientWidth !== w || host.clientHeight !== h) {
      w = host.clientWidth; h = host.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / (h || 1);
      camera.updateProjectionMatrix();
    }
    if (auto) turn.y += 0.006;
    holder.rotation.set(turn.x, turn.y, 0);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  return {
    show(m) { if (model) { holder.remove(model); dispose(model); } model = m; holder.add(m); },
    start() { if (!running) { running = true; requestAnimationFrame(frame); } },
    stop() { running = false; },
    reset() { turn = { x: 0.1, y: 0.35 }; auto = true; },
  };
}

/* ---- Start ---- */
document.addEventListener("DOMContentLoaded", () => {
  const y = $("year");
  if (y) y.textContent = new Date().getFullYear();
  setupDesignPage();
  setupCartPage();
  setupSearch();
  setupReveal();
  setupWhatsApp();
  setupAccountLink();
  updateCartCount();
  renderHome();
  setupSlider();
  setupProductPage();
});
