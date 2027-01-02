import { services } from "../data";
import { guideFor } from "../area-service-guides";

type Section = { title: string; paragraphs: string[] };
type GotriDetail = { label: string; summary: string; practical: string };
const visit = "Our workshop is on Vasna–Bhayli Main Road, opposite HP Petrol Pump near Nilamber Circle, Vadodara. We welcome Gotri drivers at this studio; there is no separate Gotri branch.";
export const gotriHub = {
  title: "Car Wash & Car Detailing near Gotri, Vadodara | Detailing Xpertz",
  description: "Looking for car wash, detailing, ceramic coating, PPF or dashcam installation near Gotri? Visit Detailing Xpertz on Vasna–Bhayli Road near Nilamber Circle. Get a quote and directions.",
  heading: "Car wash & detailing near Gotri, Vadodara",
  intro: "From routine car washes to interior cleaning, ceramic coating, PPF and dashcam fitting, visit our Vasna–Bhayli studio near Nilamber Circle for a vehicle-specific quote.",
};
export const gotriPriority = ["car-wash", "ppf", "car-accessories", "ceramic"];
export const gotriDetails: Record<string, GotriDetail> = {
  "car-wash": {
    label: "Car Wash",
    summary: "Book an exterior wash near Gotri for everyday dust, road grime and wheel cleaning. Ask about appropriate wash methods for coated or film-protected paint.",
    practical: "For a routine wash, mention the car model and whether you need exterior cleaning only or cabin cleaning too. If you have ceramic coating or PPF, tell the team so the wash can be planned around the existing finish.",
  },
  "interior-deep-cleaning": {
    label: "Car Interior Deep Cleaning",
    summary: "Request interior cleaning for seats, carpets, floor mats and difficult-to-reach cabin areas at our studio near Gotri.",
    practical: "Tell us which surfaces are stained, whether the car has fabric or leather upholstery, and whether any liquid has spilled. Share a photo and ask about drying time before planning pickup.",
  },
  ceramic: {
    label: "Ceramic Coating",
    summary: "Discuss ceramic coating for gloss and easier routine cleaning, with paint inspection and preparation at our studio near Gotri.",
    practical: "If your vehicle is new, or if daily use around Gotri has left swirls and water marks, ask for a paint inspection first. Request a quote covering paint preparation, the exact coating, curing and aftercare.",
  },
  ppf: {
    label: "Paint Protection Film (PPF)",
    summary: "Compare PPF coverage for high-impact painted panels or wider vehicle protection at our workshop near Gotri.",
    practical: "If your main concern is stone chips on the bonnet, bumper or mirrors, ask for a front-end coverage quote before comparing full-body film. Tell the team about repainted or previously protected panels.",
  },
  "car-accessories": {
    label: "Car Accessories & Dashcam Installation",
    summary: "Get car accessories and dashcam installation near Gotri, including compatibility guidance and fitting at our Vasna–Bhayli studio.",
    practical: "For a dashcam, send the make, model and model year, then ask about front-only or front-and-rear camera options, wiring, mounting, memory card requirements and the total installation quote. Choose a position that does not obstruct the driver's view.",
  },
  "graphene-coating": {
    label: "Graphene Coating",
    summary: "Compare graphene coating products, surface preparation and maintenance requirements at our studio near Gotri.",
    practical: "Ask which exact product is offered and what its documented care instructions are. Existing swirls, water spots and previous wax or coating may affect preparation time and the quoted scope.",
  },
  "borophene-coating": {
    label: "Borophene Coating",
    summary: "Explore available borophene-labelled coating options and paint preparation at our Vadodara workshop near Gotri.",
    practical: "Ask about the exact product and its documented benefits, maintenance and warranty terms, rather than relying on the material name alone. Confirm the areas and preparation included in the quote.",
  },
  "hybrid-coating": {
    label: "Hybrid Coating",
    summary: "Discuss hybrid exterior coating options for your vehicle's paint condition and maintenance needs near Gotri.",
    practical: "Share whether you park outdoors, how you normally wash the car and whether paint has been coated before. Ask how the offered product compares with ceramic or graphene coating for your priorities.",
  },
  polishing: {
    label: "Car Rubbing & Polishing",
    summary: "Have swirls, dullness and light scratches assessed for rubbing, polishing and paint correction near Gotri.",
    practical: "Send daylight photos of the areas that concern you. The team should inspect the paint before deciding how much correction is appropriate; deeper scratches may need different repair work.",
  },
  "window-tint": {
    label: "Garware Suncontrol Window Film",
    summary: "Discuss Garware Suncontrol automotive window film choices, glass compatibility and applicable road-use requirements near Gotri.",
    practical: "Share the vehicle model and which glass areas you want assessed. Ask the studio to confirm the permitted visible light transmission for your vehicle and local rules before choosing or fitting film.",
  },
  "lighting-solution": {
    label: "Car Lighting Upgrades",
    summary: "Get advice on compatible car lighting repairs and upgrades, including fitment and beam alignment near Gotri.",
    practical: "Describe the problem or upgrade: weak output, uneven beam, condensation or interior lighting. Ask for compatibility and road-use checks rather than choosing solely by brightness.",
  },
  "audio-upgradation": {
    label: "Car Audio Upgrades",
    summary: "Discuss speaker, stereo and audio system upgrades that suit your vehicle and listening preferences near Gotri.",
    practical: "Tell the team which original equipment and controls you want retained, what sound improvement you want and your budget. Ask for a component-by-component estimate and a handover listening check.",
  },
  "interior-makeover": {
    label: "Car Interior Makeover & Seat Covers",
    summary: "Explore custom seat covers, trim and cabin styling options at our workshop near Gotri.",
    practical: "Bring photos of the materials and colours you prefer. Check seat airbag compatibility, headrest and seatbelt access, and how samples look in daylight before confirming fitment.",
  },
  "denting-painting": {
    label: "Car Denting & Painting",
    summary: "Have dents and paint damage assessed for bodywork and refinishing at our workshop near Gotri.",
    practical: "Send photographs of each affected panel and explain whether the issue is a dent, scratch or previous repair. Ask which work can be estimated remotely and what needs an in-person assessment.",
  },
  "mechanical-works": {
    label: "Car Mechanical Works",
    summary: "Arrange an assessment for mechanical concerns at the Vasna–Bhayli workshop near Gotri.",
    practical: "Describe warning lights, noises or symptoms and when they occur. If a concern makes driving unsafe, arrange appropriate assistance rather than driving the car to the studio.",
  },
  "general-service": {
    label: "General Car Service",
    summary: "Discuss routine vehicle maintenance based on model, mileage and manufacturer service schedule near Gotri.",
    practical: "Share the most recent service record, current mileage and any warning lights or concerns. Ask for the recommended maintenance items, parts and labour estimate before booking.",
  },
};
export const gotriOverview: Section[] = [
  { title: "Visit Detailing Xpertz from Gotri", paragraphs: [
    visit,
    "If you are starting near Gotri Road or GMERS Medical College & Hospital in Gotri, use the directions button with your actual starting point to plan the drive. For a pickup deadline, confirm the estimated service duration before leaving.",
  ] },
  { title: "Routine maintenance and car wash near Gotri", paragraphs: [
    "For a daily-use car, start with an exterior wash, wheel cleaning or interior deep cleaning according to the condition of the vehicle. If the finish has swirls, dullness or stubborn water marks, ask for a paint inspection before choosing polishing or coating.",
    "New cars and recently corrected paint may benefit from the right protection. Compare ceramic coating for easier routine maintenance with paint protection film for areas exposed to road debris. Request an itemised quote based on your car rather than a generic package.",
  ] },
  { title: "Car accessories and dashcam fitting", paragraphs: [
    "Looking for a dashcam or accessories near Gotri? Tell us your car model and whether you need a front-only or dual-channel camera. Ask which fitment options are available, what is included in installation and how the wiring will be routed.",
    "We also discuss lighting, audio, seat covers and cabin upgrades. Confirm compatibility and any effect on existing controls or safety features before approving a fitment.",
  ] },
  { title: "Frequently asked questions for Gotri car owners", paragraphs: [
    "Where is the actual workshop? Detailing Xpertz is located on Vasna–Bhayli Main Road, opposite HP Petrol Pump near Nilamber Circle. Use our Google Maps directions to the workshop, not a separate Gotri address.",
    "Can I book a wash or detailing appointment in advance? Yes, request a quote or appointment on our website or by WhatsApp. Share the vehicle model, the service you need and your preferred time so the team can confirm availability.",
    "How much does coating, PPF or dashcam fitting cost? Prices depend on your car, product choice, coverage, preparation and installation requirements. Ask for an itemised quotation rather than relying on an advertised price for a different vehicle.",
  ] },
];
export function gotriServiceSections(slug: string): Section[] | undefined {
  if (!gotriPriority.includes(slug)) return undefined;
  const service = services.find(s => s.slug === slug);
  const detail = gotriDetails[slug];
  if (!service || !detail) return undefined;
  const guide = guideFor(service);
  return [
    { title: `Book ${detail.label.toLowerCase()} from Gotri`, paragraphs: [detail.summary, detail.practical] },
    { title: "What affects the quotation?", paragraphs: [guide.cost, guide.options] },
    { title: "What to expect at the workshop", paragraphs: [guide.scope, guide.outcome, guide.limits] },
    { title: "Care and alternatives", paragraphs: [guide.care, guide.comparison] },
    { title: "Plan your visit", paragraphs: [visit, "From Gotri Road or the GMERS Medical College area, use the live directions link to choose a route to our Vasna–Bhayli workshop. Send your car model and preferred appointment time before travelling."] },
  ];
}
