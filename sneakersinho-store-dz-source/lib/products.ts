export type Product = { name: string; color: string; price: string; sizes: string; tag?: string; image: string; accent: "gold" | "green" };
export const products: Product[] = [
  { name: "Nike Air Max DN", color: "Black / Hyper Blue", price: "24 900 DA", sizes: "40 — 45", tag: "Nouveau", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85", accent: "gold" },
  { name: "Adidas Campus 00s", color: "Core Black / White", price: "18 900 DA", sizes: "39 — 44", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85", accent: "green" },
  { name: "Nike Dunk Low", color: "Panda", price: "21 900 DA", sizes: "40 — 45", tag: "Best seller", image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=900&q=85", accent: "gold" },
  { name: "New Balance 9060", color: "Sea Salt", price: "25 500 DA", sizes: "40 — 44", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=85", accent: "green" },
  { name: "Nike Air Force 1", color: "Triple White", price: "17 900 DA", sizes: "39 — 45", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", accent: "gold" },
  { name: "Jordan 1 Low", color: "Lucky Green", price: "23 900 DA", sizes: "40 — 45", tag: "Édition limitée", image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=900&q=85", accent: "green" }
];
