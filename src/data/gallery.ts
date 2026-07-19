export type GalleryImage = {
  src: string;
  alt: string;
  span: "row-span-1" | "row-span-2";
};

export const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80",
    alt: "Inside view of the supplement store shelves",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
    alt: "Gym weights and dumbbells rack",
    span: "row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?auto=format&fit=crop&w=800&q=80",
    alt: "Protein powder scoop close up",
    span: "row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    alt: "Rows of dumbbells in the gym equipment section",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
    alt: "Weight plates stacked in store",
    span: "row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1517344884509-a0c97ec11bcc?auto=format&fit=crop&w=800&q=80",
    alt: "Customer training at the gym",
    span: "row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=800&q=80",
    alt: "Kettlebells and training accessories",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=800&q=80",
    alt: "Supplement shelf display with tubs",
    span: "row-span-1",
  },
];
