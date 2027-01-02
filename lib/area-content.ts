import { type Area, type Service } from "./areas";
import { bhayliCeramic } from "./area-editorial/bhayli-ceramic";
import { gotriOverview, gotriPriority, gotriServiceSections } from "./area-editorial/gotri";
import { guideFor } from "./area-service-guides";
import { ADDRESS, services } from "./data";

type Section = { title: string; paragraphs: string[] };

export type AreaMedia = {
  images?: { src: string; alt: string; caption?: string }[];
  video?: { src: string; poster?: string; captions?: string; description?: string };
};

type EditorialPage = {
  sections?: Section[];
  media?: AreaMedia;
};

// Keys are the public pathname, such as "/ppf-in-anand/".
const editorialPages: Record<string, EditorialPage> = {
  "/ceramic-in-bhayli/": { sections: bhayliCeramic },
  "/gotri": { sections: gotriOverview },
  ...Object.fromEntries(gotriPriority.map((slug) => [`/${slug}-in-gotri/`, { sections: gotriServiceSections(slug) }])),
};

export function editorialPage(path: string) {
  return editorialPages[path];
}

export function overviewKeywords(place: string) {
  return ["car detailing", "ceramic coating", "paint protection film", "car interior cleaning", "car body repair", "car servicing"]
    .map((term) => `${term} in ${place}`);
}

export function localKeywords(area: Area, service: Service) {
  return guideFor(service).terms.map((term) => `${term} in ${area.name}`);
}

export function visitSections(area?: Area): Section[] {
  const origin = area ? `from ${area.name}` : "from your area";
  return [
    {
      title: "Plan your visit to the Vadodara studio",
      paragraphs: [
        `Appointments take place at Detailing Xpertz on Vasna–Bhayli Main Road. Use the directions button to check the current driving route ${origin} before confirming a drop-off. The studio address is ${ADDRESS}. For a visit tied to a commute or another appointment, check the expected route and allow time to walk through the vehicle on arrival.`,
        "Ask whether the first visit is for inspection or for the job itself. That distinction helps you plan a single trip for straightforward work and a separate assessment when the scope, parts, or materials still need confirmation. If another person will drop off or collect the car, agree on their contact details and who can approve changes while the vehicle is at the studio.",
        "Ask the team for the next expected update before leaving the vehicle. If a delay would change your pickup plans, explain that at booking and agree on when the team should call. For work that depends on parts, paint preparation, or curing, confirm timing after the studio sees the car. Keep the booking message available so both sides can refer to the same details.",
      ],
    },
    {
      title: "Send the right details for an estimate",
      paragraphs: [
        "Share the make, model, model year, and trim when possible. Explain the outcome you want, the part of the vehicle involved, and anything already fitted or applied. A broad photo gives context. A close photo can help show a mark, part, or material. For a mechanical symptom, include when it occurs and whether any warning appears.",
        "Ask the studio to list the work included, any options you still need to choose, and what requires inspection before a firm quote. If you have a budget or a firm collection time, share it before approving work. Ask which items could be handled separately if the full proposal takes longer or costs more than you expected.",
        "At handover, confirm the work completed and any care steps or follow-up checks that apply. Keep the quote, job record, and product or part details together. If a concern appears after you leave, describe where and when you noticed it and send a clear photo or short video if it is safe to capture one.",
      ],
    },
  ];
}

export function serviceSections(area: Area, service: Service): Section[] {
  const guide = guideFor(service);
  const { terms, inspection, options, scope, cost, outcome, care, limits, comparison } = guide;
  const name = service.title;
  return [
    {
      title: `${name} for ${area.name} drivers`,
      paragraphs: [
        service.desc,
        `If you are comparing ${terms[0]} in ${area.name}, start with the part of the vehicle or the specific result that matters most. A brief conversation about the car can establish whether to schedule an assessment or reserve time for the work. The team can use the vehicle’s history and your photos to prepare for that visit.`,
        "Think about whether the car is a daily driver, a second vehicle, or a recent purchase. The answer may change how much time you can leave it at the studio and what you want done first. Share any planned road trip or repair appointment so the work can be discussed in a sensible order.",
        "Write down one result you want to see at collection. It might be an even finish in daylight, fewer distractions inside the cabin, or a clear explanation of a symptom and what was tested. A specific outcome makes it easier to compare quotes and discuss what was achieved when the work is complete.",
      ],
    },
    {
      title: "What to check before booking",
      paragraphs: [
        inspection,
        "Take photos in daylight where practical and explain which areas stand out to you in daily use. Include one wider image that shows the surrounding area. Photo angles and lighting can change what is visible, so point out any mark or fitment issue when you arrive. A quick record before work begins also gives both sides a reference for handover.",
        "Mention previous repairs, modifications, recent maintenance, or anything that changed shortly before the concern appeared. If you bought the vehicle used and have limited information, share the records you do have. The studio can tell you which details matter for the job and which should be checked in person.",
        "If more than one area needs attention, rank them in order. For example, a visible issue on the part you interact with daily may matter more than a similar issue in a less noticeable area. Knowing that priority helps the studio distinguish the essential work from changes you would consider later.",
      ],
    },
    {
      title: `Options to discuss for ${terms[0]}`,
      paragraphs: [
        options,
        "Compare an option that handles the immediate priority with a wider scope that addresses other concerns during the same appointment. Ask what you gain from the extra work, what extra time it requires, and whether it will be harder to add later. If the upgrade can be done in stages, explain which result would make the first stage worthwhile on its own.",
        "Bring the names or photos of any materials, finishes, or parts you have been considering. Ask about compatibility with your particular model and trim. If an option involves changing visible surfaces or cabin equipment, discuss what the finished colour, texture, and fit will look like under ordinary use.",
        "When comparing options, ask what the studio will confirm at handover. Useful comparisons focus on what is included now, what care or checks follow, and how any remaining concerns will be handled. Keep the agreed option in the estimate so both sides refer to the same scope.",
      ],
    },
    {
      title: `What affects ${terms[1]} in ${area.name}?`,
      paragraphs: [
        cost,
        `When comparing ${terms[2]} or a quote for ${terms[3]}, check whether the estimates cover the same starting condition and the same final scope. Ask for an itemised estimate that identifies the areas involved, any materials or parts, preparation, labour, and what is conditional on inspection. Ask how the price will be updated if the initial assessment reveals additional work.`,
        "A quote for a car in good condition can look different from a quote for a vehicle needing earlier work investigated or corrected. Ask which work is essential to deliver the agreed result and which items are optional. If an option has a different expected service life or maintenance schedule, include those factors when comparing the overall cost.",
        "Before approving the job, confirm the estimate, any applicable taxes, and the plan if the team needs a decision from you while the car is checked in. For parts or materials that need to be ordered, confirm their availability and how that affects the appointment.",
      ],
    },
    {
      title: "What the appointment can involve",
      paragraphs: [
        scope,
        "Start by reviewing the initial condition together and pointing out any concerns you mentioned when booking. Confirm which areas are included and whether the car has existing marks you want recorded. If the scope includes a part, film, or product you selected, confirm the selection before work begins.",
        "Ask the team which steps depend on the condition found at inspection. Additional preparation, a replacement part, or time for materials to settle can change the schedule. Decide together how you want to be contacted and whether to pause for approval if the job differs from the estimate.",
        "Before leaving the studio, check the expected collection window and discuss whether there is a later inspection or a care restriction after pickup. If you rely on the car for a particular journey, tell the team in advance. It may be easier to choose a different slot than to plan around a deadline the job cannot comfortably meet.",
      ],
    },
    {
      title: "How to judge the result at collection",
      paragraphs: [
        outcome,
        "Go through the original concerns one by one with the studio. Where appearance is the priority, view the relevant surfaces in suitable lighting and at a normal viewing distance. Where the work affects a feature or function, ask what the studio checked and try the controls you normally use if appropriate.",
        "Ask the team to explain any item left for a later visit or any part that needs time to settle. Confirm what is expected in the first few days and which change would justify contacting the studio. For any supplied part or applied product, keep the identifying details and ask where to find the care guidance.",
        "If you spot a concern later, capture clear details when practical. Record the date, the area of the car, what you were doing, and whether the issue happens consistently. That information helps the studio decide whether it can answer remotely or needs to see the vehicle again.",
      ],
    },
    {
      title: "Care, limitations, and alternative services",
      paragraphs: [
        care,
        limits,
        comparison,
        `If you are weighing ${terms[4]} or ${terms[5]}, ask the studio how each option relates to your actual priorities. Discuss what the chosen service changes, which existing issues may still be visible or present, and which follow-up might make sense after you have used the car again.`,
        "Before adding another treatment or changing a component later, refer to the information from your appointment. You may need to know what material was fitted, where the boundaries are, or when the work was last checked. Keeping those details can make a later visit easier to assess.",
        "Give particular attention to constraints you can control, such as when the vehicle is needed, whether the care instructions fit your habits, and how you will describe a concern if you need a follow-up. If the best option involves several services, confirm their order so later work does not undo earlier preparation.",
      ],
    },
    {
      title: "Prepare the vehicle and keep a record",
      paragraphs: [
        "Before drop-off, remove valuables and anything that blocks access to the work area. If there are child seats, a boot organiser, removable accessories, or possessions you need to keep in the car, point them out and confirm what should stay in place. Mention how to operate any aftermarket security system and make sure the person collecting the vehicle has the right key.",
        "Make a simple record of the condition you want assessed. Use the same angle and lighting for any comparison photos and label the panel, seat, or part involved. For intermittent symptoms, a description of the driving conditions or the sequence of controls used can be more helpful than a photo. Avoid trying to recreate a fault if it would make driving unsafe.",
        "If you have appointments with other workshops, ask which records to pass on. Examples include the date a panel was repainted, the component number of an added part, and the care instructions for a film or coating. That information helps the next workshop choose compatible methods and lets you refer to the agreed work later.",
      ],
    },
    ...visitSections(area),
    {
      title: "Questions to settle before confirming",
      paragraphs: [
        `Can I agree the scope before travelling from ${area.name}? Send the vehicle details and describe the result you need. The team can explain what can be estimated remotely and what should be inspected in person. Before travelling, confirm whether you are coming for an assessment, leaving the car for treatment, or returning for a check.`,
        "Can I combine work on one visit? Share your full list first, then ask which items fit together. Some jobs depend on materials, diagnosis, drying, or preparation before the next service. Confirm timing and sequence when the estimate is prepared. If you choose to split the work, ask what needs to happen on the first visit for the next one to go smoothly.",
        "What should I bring on the day? Bring the booking message and any relevant service notes, product instructions, or parts information. Make sure the team can reach the person who will approve work. At collection, confirm the completed scope and care guidance and keep the estimate for your records.",
      ],
    },
  ];
}

export function overviewSections(area?: Area): Section[] {
  return [
    ...visitSections(area),
    ...services.map((service) => {
      const guide = guideFor(service);
      return {
        title: service.title,
        paragraphs: [
          service.desc,
          guide.inspection,
          guide.options,
          guide.cost,
          guide.limits,
          `When you request an estimate for ${guide.terms[0]}, share the vehicle model and the condition or result you have in mind. Ask which areas or components the proposal covers and whether the studio needs an in-person assessment before confirming materials, timing, and price.`,
        ],
      };
    }),
    {
      title: "Plan the order if you need more than one service",
      paragraphs: [
        "Start with issues that affect safe use of the car or need diagnosis. Tell the studio about mechanical symptoms, warning lights, and recent changes. Ask whether the vehicle should be inspected before you book appearance work or install any accessories that might affect existing systems.",
        "For paintwork, discuss damage repair before paint correction. Ask when a refinished panel can be polished, coated, or covered with paint protection film. Agree early on which panels are part of the job and identify any prior coatings or coatings that may need to be removed before new work.",
        "For the cabin, decide whether the original materials are staying. Deep cleaning can help maintain existing materials, while a makeover involves choices about replacement or finish. Discuss wiring and fitment needs for lighting or audio before finalising the trim plan. An agreed sequence can avoid repeated removal and fitting of the same parts.",
      ],
    },
  ];
}
