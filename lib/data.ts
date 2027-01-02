export const BRAND_NAME = "Detailing Xpertz";
export const SITE_URL = "https://www.detailingxpertz.com";
export const BRAND_TAGLINE = "Ultra-Luxury Automotive Detailing & Paint Protection Studio";

export const PHONE = "+91 92745 57932";
export const PHONE_SECONDARY = "+91 73837 77932";
export const PHONE_HREF = "tel:+919274557932";
export const WHATSAPP_HREF = "https://wa.me/919274557932";
export const EMAIL = "contact@detailingxpertz.com";
export const ADDRESS = "Plot No. 10/11, Vasna - Bhayli Main Road, Opp. HP Petrol Pump, Near Nilamber Circle, Vasna, Vadodara, Gujarat 391410";
export const MAPS_URL = "https://www.google.com/maps/place/Detailing+Xpertz/data=!4m2!3m1!1s0x395fc981786979f3:0xd56626e5f2cb210c";
export const GARWARE_RANGE_ROVER_TAG = "Hardik Pandya";

export function serviceCoverImage(slug: string) {
  return `/images/service-cards/${slug === "polishing" ? "polishing-studio" : slug === "ppf" ? "ppf-technician-enhanced" : slug === "car-accessories" ? "car-accessories-display-enhanced" : slug === "audio-upgradation" ? "audio-upgradation-woofer-enhanced" : slug === "interior-makeover" ? "interior-makeover-red-enhanced" : slug}.webp`;
}

export const services = [
  {
    slug: "ceramic",
    title: "Ceramic Coating",
    tagline: "Gloss and everyday paint protection",
    desc: "A ceramic coating adds a protective layer to prepared paint, enhances gloss, and makes routine cleaning easier.",
  },
  {
    slug: "graphene-coating",
    title: "Graphene Coating",
    tagline: "A slick, glossy paint finish",
    desc: "Graphene coating gives prepared paint a glossy, water-repellent finish that helps simplify routine maintenance.",
  },
  {
    slug: "borophene-coating",
    title: "Borophene Coating",
    tagline: "Protective coating for exterior paint",
    desc: "Ask the studio about available borophene coating options and the preparation suited to your vehicle’s paint.",
  },
  {
    slug: "hybrid-coating",
    title: "Hybrid Coating",
    tagline: "Exterior protection and gloss",
    desc: "Choose a hybrid coating for your vehicle’s exterior based on the paint condition and your maintenance needs.",
  },
  {
    slug: "polishing",
    title: "Rubbing & Polishing",
    tagline: "Smoother paint, clearer reflections",
    desc: "Compounding and polishing reduce surface swirls and light scratches to restore clarity and gloss.",
  },
  {
    slug: "ppf",
    title: "Paint Protection Film (PPF)",
    tagline: "Clear protection against everyday road wear",
    desc: "Paint protection film helps guard painted panels against stone chips, light scratches, and road debris.",
  },
  {
    slug: "window-tint",
    title: "Garware Suncontrol Sun Film",
    tagline: "Comfort and glare reduction",
    desc: "Garware Suncontrol automotive window film helps reduce glare and heat. Ask about film options for your car.",
  },
  {
    slug: "car-accessories",
    title: "Car Accessories",
    tagline: "Practical upgrades for your car",
    desc: "Explore accessories based on your vehicle model, fitment requirements, and how you use your car.",
  },
  {
    slug: "lighting-solution",
    title: "Lighting Solutions",
    tagline: "Lighting upgrades matched to your vehicle",
    desc: "Discuss lighting options for your vehicle and confirm compatibility before installation.",
  },
  {
    slug: "audio-upgradation",
    title: "Audio Upgrades",
    tagline: "Sound upgrades for your cabin",
    desc: "Discuss speaker and audio system upgrades based on your vehicle’s existing setup and listening preferences.",
  },
  {
    slug: "interior-makeover",
    title: "Interior Makeover",
    tagline: "Refresh the look and feel of your cabin",
    desc: "Explore options for updating the cabin’s materials, finishes, and overall appearance.",
  },
  {
    slug: "denting-painting",
    title: "Denting & Painting",
    tagline: "Bodywork and paint restoration",
    desc: "Have dents and paint damage assessed to determine the body repair and refinishing your vehicle needs.",
  },
  {
    slug: "mechanical-works",
    title: "Mechanical Works",
    tagline: "Inspection and repair for vehicle issues",
    desc: "Describe the mechanical issue you’re experiencing so the studio can assess the vehicle and discuss repair options.",
  },
  {
    slug: "general-service",
    title: "General Service",
    tagline: "Routine vehicle maintenance",
    desc: "Book routine maintenance based on your vehicle’s service schedule, mileage, and condition.",
  },
  {
    slug: "car-wash",
    title: "Car Wash",
    tagline: "Exterior cleaning for everyday buildup",
    desc: "An exterior wash removes road grime and dirt from the body and wheels.",
  },
  {
    slug: "interior-deep-cleaning",
    title: "Interior Deep Cleaning",
    tagline: "Thorough cleaning for your cabin",
    desc: "Deep cleaning targets dirt and buildup in seats, carpets, floor mats, and hard-to-reach cabin areas.",
  },
];

export const REVIEWS = [
  {
    author: "Karan Patel",
    rating: 5,
    date: "1 week ago",
    text: "Got full body TPU PPF done on my BMW M340i at Detailing Xpertz. The tucking, seamless edges and finish are world-class. Truly the best detailing studio in Gujarat!",
    car: "BMW M340i • Full Body PPF"
  },
  {
    author: "Rohan Shah",
    rating: 5,
    date: "2 weeks ago",
    text: "Had severe swirl marks on my black Mercedes E-Class. Their 3-stage correction and 10H Graphene Coating restored it to a deep liquid mirror shine. Mind blown!",
    car: "Mercedes-Benz E-Class • 10H Graphene"
  },
  {
    author: "Vikramaditya Desai",
    rating: 5,
    date: "1 month ago",
    text: "Detailing Xpertz sets the gold standard. High-tech dust-free climate controlled bay, premium imported films, transparent quotation and extremely passionate crew.",
    car: "Defender 110 • Full Armor Package"
  },
  {
    author: "Ananya Mehta",
    rating: 5,
    date: "A month ago",
    text: "Superb interior deep spa and ceramic tint on my Porsche Macan. Cabin temperature is remarkably cooler even in peak summer heat. Highly recommended!",
    car: "Porsche Macan • Ceramic Heat Shield"
  }
];
