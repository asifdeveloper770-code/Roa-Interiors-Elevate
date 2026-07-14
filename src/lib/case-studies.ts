import kitchen from "@/assets/proj-kitchen.jpg";
import bedroom from "@/assets/proj-bedroom.jpg";
import living2 from "@/assets/proj-living2.jpg";
import bath from "@/assets/proj-bath.jpg";
import nook from "@/assets/proj-nook.jpg";
import dining from "@/assets/proj-dining.jpg";
import hero from "@/assets/hero-living.jpg";

export type CaseStudy = {
  id: string;
  number: string;
  title: string;
  category: string;
  gallery: string[];
  narrative: string;
  details: { label: string; value: string }[];
  materials: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "nob-hill",
    number: "01",
    title: "Nob Hill Residence",
    category: "Residential — MMXXIV",
    gallery: [kitchen, living2, dining, nook],
    narrative:
      "A four-story pre-war residence reimagined as a warm, layered family home — where hand-veined marble meets aged brass and the light lingers long into the evening.",
    details: [
      { label: "Scope", value: "Full-service design" },
      { label: "Square Footage", value: "4,850 sq ft" },
      { label: "Duration", value: "18 months" },
      { label: "Photography", value: "Aubrie Pick" },
      { label: "Architecture", value: "Butler Armsden" },
      { label: "Featured", value: "Architectural Digest" },
    ],
    materials: ["Calacatta Viola", "Aged Brass", "Belgian Linen", "Walnut", "Alabaster"],
  },
  {
    id: "gold-coast",
    number: "02",
    title: "The Gold Coast Estate",
    category: "Restoration — MMXXIII",
    gallery: [bedroom, living2, nook, hero],
    narrative:
      "A masterclass in textural depth — blending 1920s architectural bones with the hushed silhouettes of contemporary Bay Area living. Rooms designed to be lived in slowly.",
    details: [
      { label: "Scope", value: "Restoration & Interiors" },
      { label: "Square Footage", value: "6,200 sq ft" },
      { label: "Duration", value: "22 months" },
      { label: "Photography", value: "Douglas Friedman" },
      { label: "Architecture", value: "Andrew Skurman" },
      { label: "Featured", value: "Rue Magazine" },
    ],
    materials: ["Venetian Plaster", "Rift Oak", "Mohair", "Antique Brass", "Travertine"],
  },
  {
    id: "fillmore",
    number: "03",
    title: "Fillmore Townhouse",
    category: "Full Home — MMXXIII",
    gallery: [living2, dining, nook, bedroom],
    narrative:
      "A cocooning, moody city home built around a cream sectional and gold-framed art — the pied-à-terre for a family of collectors returning to San Francisco.",
    details: [
      { label: "Scope", value: "Full Home" },
      { label: "Square Footage", value: "3,100 sq ft" },
      { label: "Duration", value: "12 months" },
      { label: "Photography", value: "Laure Joliet" },
      { label: "Architecture", value: "Feldman Architecture" },
      { label: "Featured", value: "House & Garden" },
    ],
    materials: ["Cream Bouclé", "Blackened Steel", "Walnut", "Silk Wool", "Onyx"],
  },
  {
    id: "mill-valley",
    number: "04",
    title: "Mill Valley Retreat",
    category: "Bath & Spa — MMXXII",
    gallery: [bath, bedroom, nook, hero],
    narrative:
      "A sanctuary carved into the hillside — cream marble, brushed brass, and long soaking light. Quiet on purpose, warm on principle.",
    details: [
      { label: "Scope", value: "Primary Suite & Spa" },
      { label: "Square Footage", value: "1,800 sq ft" },
      { label: "Duration", value: "9 months" },
      { label: "Photography", value: "Adam Rouse" },
      { label: "Architecture", value: "Walker Warner" },
      { label: "Featured", value: "Dwell" },
    ],
    materials: ["Bianco Dolomiti", "Brushed Brass", "Cerused Oak", "Linen", "Limewash"],
  },
];
