export const SITE = {
  name: "Diet Nepal & Health Mart Supplement",
  shortName: "Diet Nepal Health Mart",
  tagline: "Premium Supplements For Serious Results",
  description:
    "Diet Nepal & Health Mart Supplement is Chitwan's trusted supplement store — 100% genuine protein, creatine, pre-workout, mass gainers, gym equipment and fitness accessories from top international brands.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://nikeshmahato1.github.io/website-",
  phone: "+977-9800000000",
  phoneDisplay: "980-000-0000",
  whatsapp: "9779800000000",
  email: "info@dietnepalhealthmart.com",
  address: {
    line1: "Bharatpur-10, Narayangarh Chowk",
    city: "Chitwan",
    region: "Bagmati Province",
    country: "Nepal",
    postalCode: "44200",
  },
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Bharatpur,Chitwan,Nepal&output=embed",
  mapsLinkUrl: "https://maps.google.com/?q=Diet+Nepal+Health+Mart+Chitwan",
  social: {
    facebook: "https://facebook.com/dietnepalhealthmart",
    instagram: "https://instagram.com/dietnepalhealthmart",
  },
  hours: [
    { day: "Sunday - Friday", time: "7:00 AM - 8:00 PM" },
    { day: "Saturday", time: "8:00 AM - 6:00 PM" },
  ],
  rating: 5,
  reviewCount: 214,
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink() {
  return `tel:${SITE.phone}`;
}
