export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  badge?: "Best Seller" | "New" | "Sale" | "Limited";
  image: string;
};

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

export const products: Product[] = [
  {
    id: "on-gold-whey",
    name: "Gold Standard 100% Whey",
    brand: "Optimum Nutrition",
    category: "Whey Protein",
    price: 8500,
    oldPrice: 9500,
    rating: 5,
    reviews: 312,
    inStock: true,
    badge: "Best Seller",
    image: img("photo-1593095948071-474c5cc2989d"),
  },
  {
    id: "mt-nitrotech",
    name: "Nitro-Tech Whey Protein",
    brand: "MuscleTech",
    category: "Whey Protein",
    price: 7900,
    rating: 4.5,
    reviews: 208,
    inStock: true,
    image: img("photo-1610725664285-7c57e6eeac3f"),
  },
  {
    id: "dym-iso100",
    name: "ISO100 Hydrolyzed Isolate",
    brand: "Dymatize",
    category: "Whey Protein",
    price: 9200,
    rating: 5,
    reviews: 176,
    inStock: true,
    badge: "New",
    image: img("photo-1579722820308-d74e571900a9"),
  },
  {
    id: "r1-creatine",
    name: "R1 Creatine Monohydrate",
    brand: "Rule1",
    category: "Creatine",
    price: 3200,
    rating: 4.5,
    reviews: 154,
    inStock: true,
    image: img("photo-1595348020949-87cdfbb44174"),
  },
  {
    id: "bsn-truemass",
    name: "True-Mass Weight Gainer",
    brand: "BSN",
    category: "Mass Gainers",
    price: 6800,
    oldPrice: 7500,
    rating: 4.5,
    reviews: 121,
    inStock: true,
    badge: "Sale",
    image: img("photo-1558017487-06bf9f82613a"),
  },
  {
    id: "kl-preworkout",
    name: "Kevin Levrone Pre-Workout",
    brand: "Kevin Levrone",
    category: "Pre-Workout",
    price: 4500,
    rating: 5,
    reviews: 98,
    inStock: true,
    badge: "Limited",
    image: img("photo-1606889464198-fcb18894cf50"),
  },
  {
    id: "an-fatburner",
    name: "ABE Ultimate Fat Burner",
    brand: "Applied Nutrition",
    category: "Fat Burners",
    price: 3800,
    rating: 4,
    reviews: 87,
    inStock: true,
    image: img("photo-1587854692152-cbe660dbde88"),
  },
  {
    id: "mp-impact-whey",
    name: "Impact Whey Protein",
    brand: "MyProtein",
    category: "Whey Protein",
    price: 6200,
    rating: 4.5,
    reviews: 143,
    inStock: false,
    image: img("photo-1584863231364-2edc166de576"),
  },
];
