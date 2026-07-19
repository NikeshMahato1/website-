import {
  Dumbbell,
  Flame,
  Zap,
  Beef,
  Pill,
  Weight,
  Shirt,
  Salad,
  type LucideIcon,
} from "lucide-react";

export type Category = {
  name: string;
  icon: LucideIcon;
  count: string;
  description: string;
};

export const categories: Category[] = [
  {
    name: "Whey Protein",
    icon: Beef,
    count: "80+ Products",
    description: "Isolate, concentrate & blends for lean muscle growth.",
  },
  {
    name: "Creatine",
    icon: Zap,
    count: "25+ Products",
    description: "Monohydrate & advanced formulas for strength & power.",
  },
  {
    name: "Mass Gainers",
    icon: Weight,
    count: "30+ Products",
    description: "High-calorie blends to pack on quality size fast.",
  },
  {
    name: "Pre-Workout",
    icon: Flame,
    count: "40+ Products",
    description: "Explosive energy, focus & pumps for every session.",
  },
  {
    name: "Fat Burners",
    icon: Salad,
    count: "20+ Products",
    description: "Support your cutting phase & metabolism naturally.",
  },
  {
    name: "Vitamins",
    icon: Pill,
    count: "35+ Products",
    description: "Daily health, immunity & recovery essentials.",
  },
  {
    name: "Gym Equipment",
    icon: Dumbbell,
    count: "60+ Products",
    description: "Home & commercial-grade training equipment.",
  },
  {
    name: "Accessories",
    icon: Shirt,
    count: "45+ Products",
    description: "Shakers, belts, straps, gloves & gym essentials.",
  },
];
