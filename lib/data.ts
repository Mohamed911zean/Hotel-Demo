export type Suite = {
  slug: string;
  key: "imperial" | "presidential" | "royal" | "executive" | "deluxe";
  capacity: number;
  size: string;
  price: number;
  hero: string;
  gallery: string[];
};

export const suites: Suite[] = [
  {
    slug: "imperial-suite",
    key: "imperial",
    capacity: 4,
    size: "280 m²",
    price: 4800,
    hero: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
    ],
  },
  {
    slug: "presidential-suite",
    key: "presidential",
    capacity: 4,
    size: "210 m²",
    price: 3600,
    hero: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1200&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80",
    ],
  },
  {
    slug: "royal-garden-suite",
    key: "royal",
    capacity: 3,
    size: "150 m²",
    price: 2400,
    hero: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
      "https://images.unsplash.com/photo-1587985064135-0366536eab42?w=1200&q=80",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1200&q=80",
    ],
  },
  {
    slug: "executive-suite",
    key: "executive",
    capacity: 2,
    size: "95 m²",
    price: 1600,
    hero: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1551776235-dde6d482980b?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049035182-249067d7618e?w=1200&q=80",
    ],
  },
  {
    slug: "deluxe-king",
    key: "deluxe",
    capacity: 2,
    size: "55 m²",
    price: 980,
    hero: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80",
      "https://images.unsplash.com/photo-1606744824163-985d376605aa?w=1200&q=80",
    ],
  },
];

export const heroImages = [
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=2000&q=85",
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=2000&q=85",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=2000&q=85",
];

export const galleryImages = [
  { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1400&q=80", h: 5 },
  { src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1400&q=80", h: 7 },
  { src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1400&q=80", h: 6 },
  { src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1400&q=80", h: 4 },
  { src: "https://images.unsplash.com/photo-1519690889869-e705e59f72e1?w=1400&q=80", h: 8 },
  { src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1400&q=80", h: 5 },
  { src: "https://images.unsplash.com/photo-1611048267451-e6ed903d4a38?w=1400&q=80", h: 7 },
  { src: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1400&q=80", h: 6 },
];
