export type SilhouetteCategory =
  | "COLLECTOR"
  | "ATELIER LOWS"
  | "TAILORED FOOTWEAR"
  | "ATELIER GARMENTS";

export interface Colorway {
  id: string;
  name: string;
  swatch: string;
  accentColor: string;
  materialNote: string;
}

export interface SilhouetteSpec {
  label: string;
  value: string;
}

export interface Silhouette {
  id: string;
  code: string;
  name: string;
  category: SilhouetteCategory;
  kind?: "footwear" | "garment";
  featuredOnRack?: boolean;
  edition: string;
  price: number;
  accentColor: string;
  floatDuration: number;
  specs: SilhouetteSpec[];
  description: string;
  imageUrl: string;
  colorways: Colorway[];
  sizes: (number | string)[];
}

export interface Reservation {
  allocationCode: string;
  silhouetteCode: string;
  silhouetteName: string;
  colorway: Colorway;
  size: number | string;
  price: number;
  timestamp: string;
}

const DEFAULT_SIZES: number[] = [39, 40, 41, 42, 43, 44, 45];
const GARMENT_SIZES: string[] = ["XS", "S", "M", "L"];

export const SILHOUETTES: Silhouette[] = [
  {
    id: "sail-obsidian-court-low",
    code: "KA-01",
    name: "SAIL / OBSIDIAN COURT LOW",
    category: "COLLECTOR",
    featuredOnRack: true,
    edition: "SEASON 26 // ARCHIVE 01",
    price: 780,
    accentColor: "#d6d3d1",
    floatDuration: 4.3,
    imageUrl: "/shoes/ka-01.png",
    description:
      "Architectural court low-top combining grained cream-sail calfskin quarters, deep obsidian leather overlays, and a hand-stitched cream cupsole.",
    specs: [
      { label: "CHASSIS", value: "Stitched Margom-Grade Cupsole" },
      { label: "UPPER", value: "Sail Grain & Obsidian Calfskin" },
      { label: "LINING", value: "Vegetable-Tanned Nappa" },
      { label: "MASS", value: "368 g (EU 42)" },
    ],
    colorways: [
      {
        id: "sail-obsidian",
        name: "Sail / Obsidian",
        swatch: "#d6d3d1",
        accentColor: "#d6d3d1",
        materialNote: "Cream tumbled calfskin framed in midnight obsidian",
      },
      {
        id: "sail-bone",
        name: "Triple Sail / Chalk",
        swatch: "#ebe5d8",
        accentColor: "#ebe5d8",
        materialNote: "Tonal chalk overlays with waxed flat laces",
      },
      {
        id: "sail-espresso",
        name: "Sail / Deep Espresso",
        swatch: "#785c48",
        accentColor: "#9c7a62",
        materialNote: "Roasted espresso quarter trim over bone sole",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "mocha-sand-suede-low",
    code: "KA-02",
    name: "MOCHA / SAND SUEDE LOW",
    category: "ATELIER LOWS",
    featuredOnRack: true,
    edition: "SEASON 26 // STUDIO 02",
    price: 720,
    accentColor: "#8c6d56",
    floatDuration: 4.5,
    imageUrl: "/shoes/ka-02.png",
    description:
      "Velvet Italian espresso suede trainer punctuated by asymmetric sand leather webbing stripes and a sleek low-profile ivory rubber sole.",
    specs: [
      { label: "CHASSIS", value: "Sidewall-Stitched Ivory Cupsole" },
      { label: "UPPER", value: "Espresso Split Suede & Calf" },
      { label: "TRIM", value: "Sand Nubuck Webbing" },
      { label: "MASS", value: "330 g (EU 42)" },
    ],
    colorways: [
      {
        id: "mocha-sand",
        name: "Mocha / Warm Sand",
        swatch: "#8c6d56",
        accentColor: "#8c6d56",
        materialNote: "Brushed Italian espresso suede with sand stripes",
      },
      {
        id: "mocha-noir",
        name: "Espresso / Obsidian",
        swatch: "#52525b",
        accentColor: "#71717a",
        materialNote: "Smoked obsidian leather accent panels",
      },
      {
        id: "mocha-cream",
        name: "Taupe / Raw Cream",
        swatch: "#d4c4a8",
        accentColor: "#d4c4a8",
        materialNote: "Muted sand suede over parchment sole",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "monochrome-cream-taupe-low",
    code: "KA-03",
    name: "MONOCHROME CREAM / TAUPE LOW",
    category: "ATELIER LOWS",
    featuredOnRack: true,
    edition: "SEASON 26 // ATELIER 03",
    price: 740,
    accentColor: "#d4c4a8",
    floatDuration: 4.7,
    imageUrl: "/shoes/ka-03.png",
    description:
      "Streamlined minimalist calfskin low-top pairing seamless cream leather quarters with brushed warm-taupe suede toe and heel counters.",
    specs: [
      { label: "CHASSIS", value: "Low-Profile Natural Rubber" },
      { label: "UPPER", value: "Cream Calfskin & Taupe Suede" },
      { label: "LINING", value: "Unbleached Kidskin" },
      { label: "MASS", value: "315 g (EU 42)" },
    ],
    colorways: [
      {
        id: "cream-taupe",
        name: "Cream / Warm Taupe",
        swatch: "#d4c4a8",
        accentColor: "#d4c4a8",
        materialNote: "Supple bone calfskin paired with stone-taupe suede",
      },
      {
        id: "cream-chalk",
        name: "Chalk / Pale Pewter",
        swatch: "#cbd5e1",
        accentColor: "#cbd5e1",
        materialNote: "Monochrome chalk upper with cool silver-grey heel",
      },
      {
        id: "cream-dune",
        name: "Bone / Roasted Dune",
        swatch: "#c2b29b",
        accentColor: "#c2b29b",
        materialNote: "Dune suede mudguard and tonal cotton laces",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "tan-nubuck-low",
    code: "KA-04",
    name: "TAN NUBUCK LOW",
    category: "ATELIER LOWS",
    featuredOnRack: true,
    edition: "SEASON 26 // STUDIO 04",
    price: 730,
    accentColor: "#c2936b",
    floatDuration: 4.4,
    imageUrl: "/shoes/ka-04.png",
    description:
      "Warm camel-tan velvety nubuck trainer crafted on a classic clean court last with tonal stitching and an off-white vulcanized cupsole.",
    specs: [
      { label: "CHASSIS", value: "Stitched Off-White Cupsole" },
      { label: "UPPER", value: "Milled Caramel Nubuck" },
      { label: "COLLAR", value: "Padded Calfskin Heel" },
      { label: "MASS", value: "322 g (EU 42)" },
    ],
    colorways: [
      {
        id: "tan-camel",
        name: "Camel Tan / Sail",
        swatch: "#c2936b",
        accentColor: "#c2936b",
        materialNote: "Smooth camel nubuck over sail rubber cupsole",
      },
      {
        id: "tan-chestnut",
        name: "Saddle / Espresso",
        swatch: "#8c6d56",
        accentColor: "#8c6d56",
        materialNote: "Burnished saddle tone with wax-dipped laces",
      },
      {
        id: "tan-bone",
        name: "Sandstone / Cream",
        swatch: "#d6cbb8",
        accentColor: "#d6cbb8",
        materialNote: "Pale sandstone nubuck finish",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "black-gum-calfskin-low",
    code: "KA-05",
    name: "BLACK / GUM CALFSKIN LOW",
    category: "ATELIER LOWS",
    featuredOnRack: true,
    edition: "SEASON 26 // ARCHIVE 05",
    price: 790,
    accentColor: "#a67c5b",
    floatDuration: 4.6,
    imageUrl: "/shoes/ka-05.png",
    description:
      "Architectural black box-calfskin gallery trainer articulated with tonal panelled seams and set atop an untreated honey-gum cupsole.",
    specs: [
      { label: "CHASSIS", value: "Natural Honey Gum Cupsole" },
      { label: "UPPER", value: "Smooth Black Box Calfskin" },
      { label: "LACING", value: "Tonally Waxed Cotton" },
      { label: "MASS", value: "345 g (EU 42)" },
    ],
    colorways: [
      {
        id: "black-gum",
        name: "Matte Black / Gum",
        swatch: "#a67c5b",
        accentColor: "#a67c5b",
        materialNote: "Semi-aniline black calfskin on natural gum rubber",
      },
      {
        id: "black-noir",
        name: "Triple Noir",
        swatch: "#52525b",
        accentColor: "#71717a",
        materialNote: "Blacked-out midsole and matte black stitching",
      },
      {
        id: "black-bone",
        name: "Black / Raw Bone",
        swatch: "#d6d3d1",
        accentColor: "#d6d3d1",
        materialNote: "Clean contrast cream outsole",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "linen-charcoal-high-top",
    code: "KA-06",
    name: "LINEN / CHARCOAL HIGH-TOP",
    category: "COLLECTOR",
    featuredOnRack: true,
    edition: "SEASON 26 // EDITION 300",
    price: 890,
    accentColor: "#9ca3af",
    floatDuration: 4.9,
    imageUrl: "/shoes/ka-06.png",
    description:
      "Collector high-top uniting heavy unbleached Belgian linen quarter panels with brushed charcoal-slate suede eyestays, heel wrap, and toe cap.",
    specs: [
      { label: "CHASSIS", value: "Heavyweight Court Cupsole" },
      { label: "UPPER", value: "Raw Linen & Charcoal Suede" },
      { label: "DETAILS", value: "Leather Pull Tab & Waxed Laces" },
      { label: "MASS", value: "420 g (EU 42)" },
    ],
    colorways: [
      {
        id: "linen-charcoal",
        name: "Raw Linen / Charcoal",
        swatch: "#9ca3af",
        accentColor: "#9ca3af",
        materialNote: "Heavy linen weave framed in smoked charcoal suede",
      },
      {
        id: "linen-mocha",
        name: "Linen / Espresso",
        swatch: "#8c6d56",
        accentColor: "#8c6d56",
        materialNote: "Warm brown suede foxing and collar trim",
      },
      {
        id: "linen-bone",
        name: "Ecru / Cream",
        swatch: "#ebe5d8",
        accentColor: "#ebe5d8",
        materialNote: "All-ecru tonal canvas and cream suede",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "slate-onyx-technical-runner",
    code: "KA-07",
    name: "SLATE / ONYX TECHNICAL RUNNER",
    category: "COLLECTOR",
    featuredOnRack: true,
    edition: "SEASON 26 // LAB 07",
    price: 840,
    accentColor: "#94a3b8",
    floatDuration: 4.2,
    imageUrl: "/shoes/ka-07.png",
    description:
      "Multi-panel architectural runner sculpted in slate-blue matte calfskin, charcoal nubuck overlays, and a dense onyx segmented sole.",
    specs: [
      { label: "CHASSIS", value: "Segmented EVA & Lug Tread" },
      { label: "UPPER", value: "Slate Calfskin & Onyx Nubuck" },
      { label: "HEEL", value: "Beveled Architectural Counter" },
      { label: "MASS", value: "375 g (EU 42)" },
    ],
    colorways: [
      {
        id: "slate-onyx",
        name: "Storm Slate / Onyx",
        swatch: "#94a3b8",
        accentColor: "#94a3b8",
        materialNote: "Slate matte leather interlocking with onyx saddle",
      },
      {
        id: "slate-ash",
        name: "Ash / Pewter",
        swatch: "#cbd5e1",
        accentColor: "#cbd5e1",
        materialNote: "Pale pewter panels with smoked grey tread",
      },
      {
        id: "slate-noir",
        name: "Obsidian / Graphite",
        swatch: "#52525b",
        accentColor: "#71717a",
        materialNote: "Monochrome dark graphite construction",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "triple-black-pebbled-court",
    code: "KA-08",
    name: "TRIPLE-BLACK PEBBLED COURT",
    category: "COLLECTOR",
    featuredOnRack: true,
    edition: "SEASON 26 // EDITION 250",
    price: 820,
    accentColor: "#a1a1aa",
    floatDuration: 4.5,
    imageUrl: "/shoes/ka-08.png",
    description:
      "Precision mid-cut collector court trainer tailored in supple pebbled obsidian calfskin paired with crisp ivory laces and cream cupsole.",
    specs: [
      { label: "CHASSIS", value: "Contrast Cream Court Cupsole" },
      { label: "UPPER", value: "Pebbled Obsidian Calfskin" },
      { label: "LACING", value: "Ivory Woven Cotton" },
      { label: "MASS", value: "388 g (EU 42)" },
    ],
    colorways: [
      {
        id: "pebbled-ivory",
        name: "Obsidian / Cream Sole",
        swatch: "#71717a",
        accentColor: "#a1a1aa",
        materialNote: "Heavy pebbled black leather on raw cream rubber",
      },
      {
        id: "pebbled-noir",
        name: "Obsidian / Noir",
        swatch: "#52525b",
        accentColor: "#71717a",
        materialNote: "Black waxed laces and blackened sidewall",
      },
      {
        id: "pebbled-bone",
        name: "Charcoal / Sail",
        swatch: "#d6d3d1",
        accentColor: "#d6d3d1",
        materialNote: "Softened anthracite grain finish",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "bone-sage-high-top",
    code: "KA-09",
    name: "BONE / SAGE HIGH-TOP",
    category: "COLLECTOR",
    featuredOnRack: true,
    edition: "SEASON 26 // NUMBERED 200",
    price: 910,
    accentColor: "#8a9470",
    floatDuration: 4.8,
    imageUrl: "/shoes/ka-09.png",
    description:
      "Archive-grade pebbled bone calfskin high-top detailed with washed mineral-sage suede panels atop a warm sandstone rubber cupsole.",
    specs: [
      { label: "CHASSIS", value: "Sandstone Stitched Cupsole" },
      { label: "UPPER", value: "Pebbled Bone Calf & Sage Suede" },
      { label: "COLLAR", value: "Unlined Soft-Edge High Cut" },
      { label: "MASS", value: "430 g (EU 42)" },
    ],
    colorways: [
      {
        id: "bone-sage",
        name: "Bone / Mineral Sage",
        swatch: "#8a9470",
        accentColor: "#8a9470",
        materialNote: "Chalk pebbled calfskin with dusty sage heel & toe",
      },
      {
        id: "bone-taupe",
        name: "Bone / Taupe",
        swatch: "#c2b29b",
        accentColor: "#c2b29b",
        materialNote: "Muted sandstone suede paneling",
      },
      {
        id: "bone-slate",
        name: "Bone / Slate",
        swatch: "#94a3b8",
        accentColor: "#94a3b8",
        materialNote: "Slate grey collar and mudguard",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "mahogany-side-zip-boot",
    code: "KA-10",
    name: "MAHOGANY SIDE-ZIP BOOT",
    category: "TAILORED FOOTWEAR",
    featuredOnRack: true,
    edition: "SEASON 26 // ATELIER 10",
    price: 1080,
    accentColor: "#8c4a32",
    floatDuration: 5.0,
    imageUrl: "/shoes/ka-10.png",
    description:
      "Hand-burnished mahogany calfskin ankle boot built on an almond dress last with exposed antique brass lateral zipper and storm-welted lug sole.",
    specs: [
      { label: "CHASSIS", value: "360° Storm-Welted Commando" },
      { label: "UPPER", value: "Hand-Burnished Mahogany Calf" },
      { label: "CLOSURE", value: "Excella Antiqued Brass Zip" },
      { label: "MASS", value: "540 g (EU 42)" },
    ],
    colorways: [
      {
        id: "mahogany-calf",
        name: "Mahogany / Brass",
        swatch: "#8c4a32",
        accentColor: "#8c4a32",
        materialNote: "Deep chestnut hand-rubbed calfskin",
      },
      {
        id: "mahogany-espresso",
        name: "Dark Espresso",
        swatch: "#785c48",
        accentColor: "#9c7a62",
        materialNote: "Smoked espresso burnishing along toe box",
      },
      {
        id: "mahogany-obsidian",
        name: "Obsidian Grain",
        swatch: "#52525b",
        accentColor: "#71717a",
        materialNote: "Matte black oiled calfskin edition",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "black-suede-chelsea-boot",
    code: "KA-11",
    name: "BLACK SUEDE CHELSEA BOOT",
    category: "TAILORED FOOTWEAR",
    featuredOnRack: true,
    edition: "SEASON 26 // ARCHIVE 11",
    price: 1020,
    accentColor: "#71717a",
    floatDuration: 4.9,
    imageUrl: "/shoes/ka-11.png",
    description:
      "Sleek whole-cut Chelsea boot fashioned in water-repellent raven suede over a tailored stacked leather waist and low-profile sole.",
    specs: [
      { label: "CHASSIS", value: "Goodyear-Welted Leather & Rubber" },
      { label: "UPPER", value: "Water-Repellent Raven Suede" },
      { label: "GUSSET", value: "Woven Tonal Ribbed Elastic" },
      { label: "MASS", value: "485 g (EU 42)" },
    ],
    colorways: [
      {
        id: "black-suede",
        name: "Raven Suede / Noir",
        swatch: "#52525b",
        accentColor: "#71717a",
        materialNote: "Velvet matte black reverse calf suede",
      },
      {
        id: "chelsea-espresso",
        name: "Dark Cocoa Suede",
        swatch: "#785c48",
        accentColor: "#9c7a62",
        materialNote: "Deep chocolate suede with leather welt",
      },
      {
        id: "chelsea-sand",
        name: "Dune Suede",
        swatch: "#c2b29b",
        accentColor: "#c2b29b",
        materialNote: "Raw tobacco suede with natural heel stack",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "polished-oxblood-derby",
    code: "KA-12",
    name: "POLISHED OXBLOOD DERBY",
    category: "TAILORED FOOTWEAR",
    featuredOnRack: true,
    edition: "SEASON 26 // BENCHMADE 12",
    price: 1150,
    accentColor: "#9f3a45",
    floatDuration: 5.1,
    imageUrl: "/shoes/ka-12.png",
    description:
      "Benchmade open-laced derby sculpted from high-lustre oxblood cordovan calfskin on a double-leather Goodyear welt with fine blind eyelets.",
    specs: [
      { label: "CHASSIS", value: "Double-Leather Goodyear Welt" },
      { label: "UPPER", value: "High-Lustre Oxblood Cordovan" },
      { label: "EYELET", value: "5-Eyelet Blind Lace Stay" },
      { label: "MASS", value: "510 g (EU 42)" },
    ],
    colorways: [
      {
        id: "oxblood-gloss",
        name: "Oxblood Cordovan",
        swatch: "#9f3a45",
        accentColor: "#9f3a45",
        materialNote: "Glazed burgundy-oxblood leather over brown welt",
      },
      {
        id: "oxblood-noir",
        name: "Noir / Smoked Edge",
        swatch: "#52525b",
        accentColor: "#71717a",
        materialNote: "Mirror-polished jet black calfskin",
      },
      {
        id: "oxblood-cognac",
        name: "Aged Chestnut",
        swatch: "#8c4a32",
        accentColor: "#8c4a32",
        materialNote: "Hand-antiqued cognac patina",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "alabaster-bone-minimal-low",
    code: "KA-13",
    name: "ALABASTER / BONE MINIMAL LOW",
    category: "ATELIER LOWS",
    edition: "SEASON 26 // ARCHIVE EDITION 13",
    price: 760,
    accentColor: "#e5e0d5",
    floatDuration: 4.3,
    imageUrl: "/shoes/ka-13.png",
    description:
      "Bleached alabaster atelier edition of our monochrome calfskin court trainer featuring pale travertine suede overlays and clean bone cupsole.",
    specs: [
      { label: "CHASSIS", value: "Low-Profile Bone Rubber" },
      { label: "UPPER", value: "Alabaster Nappa & Pale Suede" },
      { label: "LINING", value: "Supple Kidskin" },
      { label: "MASS", value: "312 g (EU 42)" },
    ],
    colorways: [
      {
        id: "alabaster-chalk",
        name: "Alabaster / Pale Stone",
        swatch: "#e5e0d5",
        accentColor: "#e5e0d5",
        materialNote: "Chalk nappa upper with pale travertine suede",
      },
      {
        id: "alabaster-taupe",
        name: "Cream / Taupe",
        swatch: "#d4c4a8",
        accentColor: "#d4c4a8",
        materialNote: "Warm taupe suede toe overlay",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "obsidian-grain-side-zip-boot",
    code: "KA-14",
    name: "OBSIDIAN GRAIN SIDE-ZIP BOOT",
    category: "TAILORED FOOTWEAR",
    edition: "SEASON 26 // ARCHIVE EDITION 14",
    price: 1110,
    accentColor: "#71717a",
    floatDuration: 5.0,
    imageUrl: "/shoes/ka-14.png",
    description:
      "Monochrome jet-obsidian gallery edition of our architectural side-zip boot pairing oil-treated dark calfskin with blackened commando hardware.",
    specs: [
      { label: "CHASSIS", value: "Storm-Welted Lug Block" },
      { label: "UPPER", value: "Matte Obsidian Calfskin" },
      { label: "CLOSURE", value: "Blackened Brass Zip" },
      { label: "MASS", value: "545 g (EU 42)" },
    ],
    colorways: [
      {
        id: "obsidian-matte",
        name: "Obsidian / Matte Black",
        swatch: "#52525b",
        accentColor: "#71717a",
        materialNote: "Tonal oiled black leather throughout shaft and welt",
      },
      {
        id: "obsidian-mahogany",
        name: "Dark Mahogany",
        swatch: "#8c4a32",
        accentColor: "#8c4a32",
        materialNote: "Chestnut hand-burnished leather",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "noir-polished-calf-derby",
    code: "KA-15",
    name: "NOIR POLISHED CALF DERBY",
    category: "TAILORED FOOTWEAR",
    edition: "SEASON 26 // ARCHIVE EDITION 15",
    price: 1180,
    accentColor: "#a1a1aa",
    floatDuration: 5.2,
    imageUrl: "/shoes/ka-15.png",
    description:
      "Evening monochrome edition of the benchmade derby hand-finished in deep anthracitic-noir polished box calfskin over a stacked black sole.",
    specs: [
      { label: "CHASSIS", value: "Stacked Black Goodyear Welt" },
      { label: "UPPER", value: "High-Lustre Noir Box Calf" },
      { label: "EYELET", value: "Blind Dress Stay" },
      { label: "MASS", value: "512 g (EU 42)" },
    ],
    colorways: [
      {
        id: "noir-cordovan",
        name: "Polished Noir",
        swatch: "#71717a",
        accentColor: "#a1a1aa",
        materialNote: "Mirror-finished black calfskin with smoked edge welt",
      },
      {
        id: "noir-oxblood",
        name: "Deep Oxblood",
        swatch: "#9f3a45",
        accentColor: "#9f3a45",
        materialNote: "Classic oxblood cordovan sheen",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "ash-espresso-court-low",
    code: "KA-16",
    name: "ASH / ESPRESSO COURT LOW",
    category: "COLLECTOR",
    edition: "SEASON 26 // ARCHIVE EDITION 16",
    price: 750,
    accentColor: "#9c8f84",
    floatDuration: 4.4,
    imageUrl: "/shoes/ka-16.png",
    description:
      "Muted ash-charcoal archive edition blending mineral-taupe reversed suede with pale oat leather webbing strips over an ivory sole.",
    specs: [
      { label: "CHASSIS", value: "Sidewall-Stitched Cupsole" },
      { label: "UPPER", value: "Ash Suede & Oat Calfskin" },
      { label: "TRIM", value: "Tonal Leather Webbing" },
      { label: "MASS", value: "332 g (EU 42)" },
    ],
    colorways: [
      {
        id: "ash-oat",
        name: "Ash / Pale Oat",
        swatch: "#9c8f84",
        accentColor: "#9c8f84",
        materialNote: "Smoked ash suede paired with oat leather bands",
      },
      {
        id: "ash-mocha",
        name: "Mocha / Warm Sand",
        swatch: "#8c6d56",
        accentColor: "#8c6d56",
        materialNote: "Espresso suede variant",
      },
    ],
    sizes: DEFAULT_SIZES,
  },
  {
    id: "draped-bone-silk-column",
    code: "GA-01",
    name: "DRAPED BONE SILK COLUMN",
    category: "ATELIER GARMENTS",
    kind: "garment",
    edition: "SEASON 26 // ATELIER 01",
    price: 1480,
    accentColor: "#ece6dc",
    floatDuration: 4.8,
    imageUrl: "/garments/ga-01.png",
    description:
      "Floor-length architectural bias-cut silk column dress tailored in heavy matte bone crêpe de chine with clean bound armholes and fluid floor drape.",
    specs: [
      { label: "FABRIC", value: "Heavy 30-Momme Matte Silk" },
      { label: "CUT", value: "Full Bias Column Silhouette" },
      { label: "ORIGIN", value: "Milan Atelier" },
      { label: "FINISH", value: "French-Seamed Interior" },
    ],
    colorways: [
      {
        id: "bone-silk",
        name: "Warm Bone Ivory",
        swatch: "#ece6dc",
        accentColor: "#ece6dc",
        materialNote: "Unbleached heavy silk crêpe in warm bone",
      },
      {
        id: "bone-travertine",
        name: "Pale Travertine",
        swatch: "#d4c4a8",
        accentColor: "#d4c4a8",
        materialNote: "Soft mineral stone tint",
      },
      {
        id: "bone-noir",
        name: "Obsidian Silk",
        swatch: "#52525b",
        accentColor: "#71717a",
        materialNote: "Deep matte evening black silk",
      },
    ],
    sizes: GARMENT_SIZES,
  },
  {
    id: "obsidian-structured-wool-midi",
    code: "GA-02",
    name: "OBSIDIAN WOOL MIDI DRESS",
    category: "ATELIER GARMENTS",
    kind: "garment",
    edition: "SEASON 26 // ATELIER 02",
    price: 1620,
    accentColor: "#9ca3af",
    floatDuration: 5.0,
    imageUrl: "/garments/ga-02.png",
    description:
      "Sleeveless architectural midi dress sculpted from Italian dry-hand virgin wool crêpe with contoured princess seams and an asymmetric knife-pleat panel.",
    specs: [
      { label: "FABRIC", value: "100% Virgin Wool Crêpe" },
      { label: "CUT", value: "Contoured Asymmetric Midi" },
      { label: "LINING", value: "Cupro Matte Silk Twill" },
      { label: "CLOSURE", value: "Concealed Rear Spine Zip" },
    ],
    colorways: [
      {
        id: "obsidian-wool",
        name: "Matte Obsidian",
        swatch: "#52525b",
        accentColor: "#9ca3af",
        materialNote: "Dry-hand pitch-black Italian wool crêpe",
      },
      {
        id: "obsidian-espresso",
        name: "Deep Espresso",
        swatch: "#785c48",
        accentColor: "#9c7a62",
        materialNote: "Roasted dark espresso suiting weave",
      },
    ],
    sizes: GARMENT_SIZES,
  },
  {
    id: "travertine-linen-coat-dress",
    code: "GA-03",
    name: "TRAVERTINE LINEN COAT-DRESS",
    category: "ATELIER GARMENTS",
    kind: "garment",
    edition: "SEASON 26 // ATELIER 03",
    price: 1850,
    accentColor: "#d4c4a8",
    floatDuration: 5.2,
    imageUrl: "/garments/ga-03.png",
    description:
      "Minimalist tailored trench coat-dress crafted from heavyweight Belgian flax linen in warm travertine stone with notched lapels and removable waist tie.",
    specs: [
      { label: "FABRIC", value: "Heavy Belgian Flax Linen" },
      { label: "CUT", value: "Belted Architectural Coat-Dress" },
      { label: "POCKETS", value: "Double Jetted Welt Pockets" },
      { label: "ORIGIN", value: "Antwerp / Milan Studio" },
    ],
    colorways: [
      {
        id: "travertine-flax",
        name: "Travertine / Raw Flax",
        swatch: "#d4c4a8",
        accentColor: "#d4c4a8",
        materialNote: "Unbleached heavy travertine linen weave",
      },
      {
        id: "travertine-dune",
        name: "Dune Sand",
        swatch: "#c2b29b",
        accentColor: "#c2b29b",
        materialNote: "Warm sandstone washed linen",
      },
      {
        id: "travertine-slate",
        name: "Storm Slate",
        swatch: "#94a3b8",
        accentColor: "#94a3b8",
        materialNote: "Mineral slate garment-dyed flax",
      },
    ],
    sizes: GARMENT_SIZES,
  },
  {
    id: "espresso-draped-evening-dress",
    code: "GA-04",
    name: "ESPRESSO DRAPED DRESS",
    category: "ATELIER GARMENTS",
    kind: "garment",
    edition: "SEASON 26 // ATELIER 04",
    price: 1560,
    accentColor: "#8c6d56",
    floatDuration: 4.9,
    imageUrl: "/garments/ga-04.png",
    description:
      "Sculptural one-shoulder draped evening midi dress cut in liquid espresso matte silk-jersey with hand-gathered bodice pleats and subtle bias hem.",
    specs: [
      { label: "FABRIC", value: "Matte Silk-Viscose Jersey" },
      { label: "CUT", value: "Asymmetric Draped Midi" },
      { label: "BODICE", value: "Hand-Gathered Architectural Pleat" },
      { label: "ORIGIN", value: "Paris Atelier" },
    ],
    colorways: [
      {
        id: "espresso-jersey",
        name: "Espresso / Mocha",
        swatch: "#8c6d56",
        accentColor: "#8c6d56",
        materialNote: "Rich roasted espresso matte jersey drape",
      },
      {
        id: "espresso-oxblood",
        name: "Deep Oxblood",
        swatch: "#9f3a45",
        accentColor: "#9f3a45",
        materialNote: "Burgundy-oxblood evening tone",
      },
      {
        id: "espresso-noir",
        name: "Noir Matte",
        swatch: "#52525b",
        accentColor: "#71717a",
        materialNote: "Pitch-black sculptural jersey",
      },
    ],
    sizes: GARMENT_SIZES,
  },
];

export const RACK_SILHOUETTES = SILHOUETTES.filter((s) => s.featuredOnRack);
export const GARMENT_SILHOUETTES = SILHOUETTES.filter(
  (s) => s.kind === "garment"
);
