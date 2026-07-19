export type Review = {
  name: string;
  role: string;
  rating: number;
  text: string;
};

export const reviews: Review[] = [
  {
    name: "Bibek Thapa",
    role: "Powerlifter, Bharatpur",
    rating: 5,
    text: "Best supplement shop in Chitwan hands down. Every product is 100% genuine and the owner actually knows what he's talking about — helped me pick the right creatine and whey combo.",
  },
  {
    name: "Sujata Gurung",
    role: "Fitness Enthusiast",
    rating: 5,
    text: "I was worried about fake products after a bad experience elsewhere, but Diet Nepal Health Mart always shows the seal and batch code. Fast WhatsApp replies too!",
  },
  {
    name: "Anup Chaudhary",
    role: "Personal Trainer",
    rating: 5,
    text: "I recommend this store to all my clients. Great prices, wide brand selection, and they even guide beginners on dosage and timing. Truly a premium experience.",
  },
  {
    name: "Rekha Bhattarai",
    role: "Bodybuilding Athlete",
    rating: 4,
    text: "Solid stock of mass gainers and pre-workouts. Delivery within Chitwan was quick and packaging was excellent. Will be a regular customer.",
  },
  {
    name: "Prakash Rana",
    role: "Gym Owner, Narayangarh",
    rating: 5,
    text: "We buy gym equipment and accessories in bulk from them for our gym. Reliable, honest pricing, and after-sales support is top notch.",
  },
];
