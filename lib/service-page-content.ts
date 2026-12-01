import type { Service } from "./areas";
import { guideFor } from "./area-service-guides";

type Section = { title: string; paragraphs: string[] };

const features: Record<string, Section> = {
  ceramic: {
    title: "Choosing ceramic coating for your paint",
    paragraphs: [
      "A ceramic coating is useful when your main concern is keeping a glossy finish easier to wash. On a dark daily driver, pay particular attention to the paint under direct light before booking. Haze, swirl marks and old water spots can look minor in the shade and stand out once the car is clean. On a lighter car, look near door handles, behind the wheels and along the tailgate for marks and residue you would like assessed separately.",
      "A new car and a used car can call for different preparation. A recently delivered vehicle may already have wash marks, stickers or a dealer-applied product. A used vehicle may have touch-ups, prior polishing or a partly worn coating. Mention any repainting before the appointment so the studio can identify which panels it should evaluate separately. Ask to see a representative area before deciding whether correction is worth the additional time.",
      "Think about where the car dries after washing. Visible mineral spots can form when droplets dry on a coated surface. A practical care plan starts with suitable washing and drying, especially if you park outside. Ask which care steps apply to your chosen product, which surfaces are included and how the studio can assess the finish if you notice uneven water behaviour later.",
    ],
  },
  "graphene-coating": {
    title: "Compare graphene coatings by the product and preparation",
    paragraphs: [
      "Start with the outcome you care about. Someone replacing a worn sealant on an indoor-parked weekend car may have different priorities from a driver who washes a dark SUV every week. Describe your routine so the estimate can account for correction, coverage and follow-up care as separate items. Ask for the product name on the quote so you can refer to its instructions after collection.",
      "When two estimates use the word graphene, check which panels are included and what preparation is priced in. A compact car with light marks may need a different plan from a large SUV with highly visible swirls around the doors and bonnet. If both are offered an identical package description, ask how the team will decide the amount of correction each vehicle needs.",
      "Water beading can be easy to see during a demonstration. Pay equal attention to the finish in ordinary daylight and to how much effort the vehicle will take to maintain. Ask what to do if residue builds up after several washes, and whether the product manufacturer specifies any follow-up treatment. Keep those instructions with the record of the application.",
    ],
  },
  "borophene-coating": {
    title: "What to ask before choosing a borophene-labelled coating",
    paragraphs: [
      "Request the exact product name and documentation when you ask for a quote. Terms used in coating marketing can cover different formulations. A technical sheet or care guide can help you compare the intended surfaces, cure conditions and upkeep. If the description mentions a durability period, ask how maintenance and warranty conditions relate to that figure.",
      "Discuss what you expect the finish to look like on your car. A bonnet that has already been repainted may behave differently during prep from an original panel. Older touch-up spots, chipped edges and deep scratches should be included in the inspection. Ask which visible marks can be addressed by preparing the surface and which may need paint repair before coating.",
      "If you are deciding between products, compare their fitted cost at the same level of paint preparation. A price that includes a correction stage should be compared with another estimate covering the same work. Ask about the pickup window and the earliest time you can wash the car, particularly if you plan to drive it home in wet conditions.",
    ],
  },
  "hybrid-coating": {
    title: "Match hybrid coating to everyday use",
    paragraphs: [
      "Decide how much upkeep you can realistically give the car. A hybrid coating quote is easier to compare when it specifies the selected product, the included panels and the recommended wash routine. If you regularly use a neighbourhood wash, ask what care instructions you can pass on. For a car parked in a covered space, ask which preparation and maintenance steps still apply.",
      "Bring up any wax, sealant or quick-detailer product you have been using. Earlier treatments can affect how the studio prepares the surface. If the vehicle has film on the bonnet or bumper, mention that too. Film and paint may need separate prep or product recommendations, and it helps to confirm the treatment for each surface on the estimate.",
      "Before approving additional gloss correction, look at the car from the distance and angles you normally see it. A light polish can make sense when the objective is a uniform finish on a daily driver. Isolated deeper marks may require a different decision. Agree on which areas to improve and where preserving the current paint is more important.",
    ],
  },
  polishing: {
    title: "Rubbing and polishing for swirls, dullness and light scratches",
    paragraphs: [
      "Point out where the paint looks dullest and when you notice it. Tight spiderweb marks around a light are different from a scratch along a door edge or a patch of paint that has lost its clear coat. Inspection helps distinguish marks that may improve with machine polishing from defects that could require refinishing. A deeper scratch can remain visible even when the surrounding panel looks clearer.",
      "Discuss a test spot if the car has extensive swirls or a repair history. A representative section shows how that paint responds and lets you judge the gloss improvement before agreeing to the whole car. If some panels are original and others are repainted, the same approach may produce a different result on each panel. Let the studio know where any recent repairs were carried out.",
      "Consider how the car is washed after correction. Dirty cloths and abrasive drying can bring back fine marks on a newly polished finish. If you are planning a coating or PPF, ask whether the correction is already included in that job. Aligning the work can avoid unnecessary polishing and makes it clearer which result each step is meant to deliver.",
    ],
  },
  ppf: {
    title: "Full-body PPF or selected high-impact panels",
    paragraphs: [
      "Start with where damage is likely to occur in your driving. Regular highway use may put the front bumper and bonnet higher on your list. In tight parking, you may be more concerned about getting in and out without scuffing painted edges. Ask for a written panel list, especially when comparing packages with similar names. Front coverage can mean different groups of panels in different quotes.",
      "Discuss film finish and the edges or joins you will see up close. Curves, recessed badges, parking sensors and previously repaired paint can affect how a specific panel is approached. Review any chips or paint touch-ups before installation. Film follows the surface underneath it, so a visible chip can still show through clear material.",
      "Ask how to check the installation after the film has settled. At pickup, go panel by panel and confirm what to expect near curves and edges. Make a note of the product and the locations fitted. If one panel is damaged later, those details help the studio discuss whether a section can be addressed without replacing film elsewhere.",
    ],
  },
  "window-tint": {
    title: "Discuss the Garware Suncontrol film series and glass",
    paragraphs: [
      "Describe the concern in your own words. Sun from the side during a commute feels different from reflections when you are driving at dusk. Ask for the exact Garware film series and what its published data measures. Compare visible light transmission, heat performance and glare separately so the chosen film fits the intended use and glazing.",
      "Tell the studio about any old film, scratches or rear-window heating lines. Removing old material may be a separate part of the estimate, especially when adhesive has started to deteriorate. Ask how the existing glass and factory features will be assessed. Get the proposed window list in writing and confirm applicable road-use requirements for the final glass-and-film combination before installation.",
      "Plan around the product's settling period. If you regularly lower the driver's window to enter a parking facility, ask how long it needs to stay up after installation. Confirm when you can clean the glass and what kind of cleaner is appropriate. Check the view from the driver's seat at pickup and ask when the studio would like to inspect any concern that persists.",
    ],
  },
  "car-accessories": {
    title: "Choose accessories that fit your exact car and trim",
    paragraphs: [
      "Start by making a short list of what the accessory should improve. For cabin storage, think about what you need within reach and what can stay in the boot. For items fitted outside, note whether they could affect mirrors, sensors, door movement or access for washing. Share your vehicle year and trim because small changes in the factory layout can affect fitment.",
      "If you already have the part, send its product number and photos of the hardware. Ask whether adapters, clips or a different mounting method are needed. When ordering through the studio, confirm the part, colour or finish and what is included in the fitting quote. Discuss whether the accessory can be removed later and whether any original fittings should be kept.",
      "On collection, test the accessory in the position where you will actually use it. Open the relevant doors or compartments and check that seat adjustment, controls and visibility still work as expected. Ask the studio about loading, cleaning and any adjustment the part needs after ordinary use. Save the instructions for the next time the accessory is moved or serviced.",
    ],
  },
  "lighting-solution": {
    title: "Improve usable light and check the beam pattern",
    paragraphs: [
      "Describe whether the issue affects both headlamps or only one, and whether it happens in a particular mode. Poor output can come from a degraded lens, alignment, a fault or an unsuitable light source. That distinction matters when comparing a replacement with an upgrade. Share photos of dashboard warnings if they appear and mention any previous repairs near the lamp assembly.",
      "For an exterior lighting change, discuss the beam shape and the vehicle's intended road use along with compatibility. Ask which functions the fitting might affect and how those will be checked. For cabin lighting, decide where you want illumination and whether it should dim or switch with the existing controls. Avoid choosing placement by brightness alone, since light reflecting in glass can be distracting.",
      "Check the relevant modes at pickup and ask how alignment was assessed. If the car has automatic lights or levelling, discuss how the change interacts with those features. For a cabin setup, test the brightness from the driver's seat and make sure you can operate the controls easily. Tell the studio if a new warning, intermittent behaviour or condensation appears after the appointment.",
    ],
  },
  "audio-upgradation": {
    title: "Plan speaker, amplifier and tuning upgrades around how you listen",
    paragraphs: [
      "Bring two or three tracks you know well and explain what you want to hear more clearly. A driver who struggles to hear podcasts over road noise may need a different plan from someone who wants fuller bass at moderate volume. Mention whether distortion starts on one side or at a particular level. These details help the studio check whether the current setup needs diagnosis before new equipment is selected.",
      "If you want to keep the factory screen and controls, say so early. Ask how the proposed components integrate with steering-wheel buttons, navigation prompts, calls and warning sounds that play through the system. Discuss where new equipment fits and whether you want to retain current boot space and trim. Confirm the hardware and integration labour in the quote.",
      "At handover, listen in your normal seating position with the settings you expect to use. Check balance between left and right, speech clarity and how the system behaves when you switch between media and calls. If the quote includes tuning, ask whether the settings can be saved and what to do if the head unit is reset after other work.",
    ],
  },
  "interior-makeover": {
    title: "Plan the cabin makeover around materials and daily use",
    paragraphs: [
      "Walk through the cabin from front to back and identify the areas you want to keep. A worn driver's seat bolster may call for a targeted change even when the rear seats are in good shape. If you want a more consistent look, compare material samples against the dashboard, door trim and headlining. Daylight can reveal differences in colour and texture that are harder to see in a showroom.",
      "Explain who uses the vehicle and which surfaces see the most wear. Children, pets and frequent passengers can change which materials work well in practice. Ask about cleaning, heat exposure and the feel of each finish. Mention ventilated seats, adjustable supports and side airbag locations so the studio can discuss whether the proposed work is compatible.",
      "Ask to confirm the materials and areas separately in the quote. A makeover can mean upholstery alone or several cabin surfaces. At collection, check seams, edges, trim joins and the operation of the affected controls. Keep any spare material details so a future repair can be matched if parts of the cabin wear at different rates.",
    ],
  },
  "denting-painting": {
    title: "Assess panel shape, paint damage and colour match",
    paragraphs: [
      "Take a wide photo showing the entire panel and a second photo from a shallow angle. The reflection can help show whether the damage is a broad depression, a crease or a scrape that has reached the paint. Mention whether a door, bonnet or bumper now sits differently. Behind a damaged bumper, clips or mounts may need an in-person check before the full repair scope can be agreed.",
      "Ask which panels will be painted and whether neighbouring surfaces need attention for colour matching. Metallic and pearlescent colours can look different as the viewing angle changes. A bumper and adjacent metal panel may already show a slight difference on the vehicle. Inspect the existing paint with the studio so you can discuss what a suitable match looks like on your car.",
      "At pickup, look along the repaired panel in daylight and check the fit around nearby lights, trim or doors. Confirm when the paint can be washed, polished or protected. If coatings or film are already booked, share the refinishing date and follow the cure advice before combining appointments. Keep the repair record for later maintenance or any discussion about the same panel.",
    ],
  },
  "mechanical-works": {
    title: "Describe the symptom before deciding which part to replace",
    paragraphs: [
      "Write down the first time you noticed the problem and the circumstances around it. A noise at low speed over a bump gives different clues from a vibration that appears during braking. If a warning comes and goes, note the exact message and whether the vehicle was cold or warm. Recent repair receipts can also show which components were already checked or replaced.",
      "Ask what the diagnostic appointment can establish and whether repairs are quoted separately after the cause is identified. A fault code or a noise may narrow down the inspection without naming the failed part by itself. Agree on how the studio should contact you if a second concern comes up. For issues affecting driving safety, discuss transport before attempting to bring in the vehicle.",
      "When collecting the car, ask how the original symptom was checked after the repair. Review the work record and any remaining items that need monitoring. If a symptom returns, note the conditions and contact the studio with those details. That follow-up is more useful when the original complaint and checks are recorded in the same terms.",
    ],
  },
  "general-service": {
    title: "Plan your service around mileage, age and vehicle history",
    paragraphs: [
      "Start with the odometer reading and the date of the last service. Two vehicles with the same mileage may have different tasks due because of age, engine type or work completed earlier. Bring the maintenance record if you have it, especially if you recently bought the car. Highlight long periods when the vehicle was parked or had only short journeys.",
      "Ask which items are due for replacement under the schedule and which are inspections. Oil and filters, for example, should be matched to the vehicle's specifications and its service interval. If the checklist finds another issue, request the reason, timing and cost before approving it. Record advice separately for anything that can wait until a planned future visit.",
      "Before collection, confirm the items completed, the mileage and the next planned interval. Keep a copy with any receipts that identify the parts or fluids used. If you booked because of a specific noise or warning as well as the routine service, ask how that concern was assessed and whether it needs a dedicated diagnostic appointment.",
    ],
  },
  "car-wash": {
    title: "Choose an exterior wash suited to the finish and buildup",
    paragraphs: [
      "Tell the studio what is on the exterior before the wash. Everyday dust from commuting requires different attention from tree sap, bird residue or road tar. Point out localised marks that have been present for a while. Once the ordinary dirt is removed, the team can assess whether a remaining mark is residue, an etch or damage already present in the finish.",
      "Mention paint protection film, coating or freshly refinished panels when booking. The studio can take the existing finish into account and explain which surfaces are covered by the wash. Ask whether wheels, wheel arches and door shuts are included if those areas are important to you. Mention any loose trim or raised film edges that should be checked first.",
      "At collection, look at the bonnet, glass and lower panels in good light. Ask about any remaining marks before requesting extra rubbing or stronger cleaning. For regular care, choose a wash interval based on the dirt your vehicle sees and where you park. If cabin fabric or stains are the main problem, discuss interior deep cleaning as its own job.",
    ],
  },
  "interior-deep-cleaning": {
    title: "Deal with spills, embedded dirt and odours by material",
    paragraphs: [
      "Tell the studio what caused the stain or odour, when it started and which areas are affected. A spill in a removable floor mat is different from moisture under fixed carpet. If the smell returns after the car has been closed for several hours, mention that pattern. It can help identify where to look before deciding on cleaning and drying.",
      "Note whether the seats are cloth, leather or a mix, and point out wear, tears and electronic controls. Upper trim, screens and sensitive materials may need different treatment from carpet and mats. Ask what the estimate covers, whether the boot is included and how the studio will handle material that is already damaged or showing colour loss.",
      "Plan for drying before putting the cabin back into daily use. Remove personal belongings and confirm arrangements for any child seats before dropping off the car. At pickup, check the areas discussed at booking and ask when it is suitable to reinstall mats and items. If dampness or odour comes back, describe when you notice it so the studio can consider whether another source remains.",
    ],
  },
};

export function servicePageSections(service: Service): Section[] {
  const { terms, inspection, options, scope, cost, outcome, care, limits, comparison } = guideFor(service);
  return [
    features[service.slug],
    decisions[service.slug],
    {
      title: `How to choose and book ${terms[0]} in Vadodara`,
      paragraphs: [
        inspection,
        options,
        "When requesting availability, include your vehicle’s make, model and year. Send a short note about the result you want and a clear photo if appearance or part fitment is the priority. If the vehicle is needed for a particular trip, share the date before committing to a slot. The workshop is on Vasna–Bhayli Main Road, and the booking team can confirm whether your first visit is for a check or for the agreed work.",
      ],
    },
    {
      title: "What the estimate and appointment cover",
      paragraphs: [
        cost,
        scope,
        "Use the written estimate to compare the work included, the parts or materials used and the likely time the car will be off the road. Ask the team to identify items that depend on what it finds during inspection. Confirm how approval will work if preparation, repairs or parts availability changes the scope after drop-off. That makes the pickup time and final cost easier to plan around.",
      ],
    },
    {
      title: "What to check at collection and how to care for the car",
      paragraphs: [
        outcome,
        care,
        limits,
        "Before leaving, keep the job name, date and the studio’s instructions with the vehicle records. If an issue comes up later, note when you first observed it, what the car was doing and where on the vehicle it occurred. A clear description gives the team a better starting point for a follow-up. Use the WhatsApp quote form above to include your vehicle details when arranging an appointment.",
      ],
    },
    {
      title: "When to discuss another option",
      paragraphs: [comparison],
    },
  ];
}

const decisions: Record<string, Section> = {
  ceramic: {
    title: "Decide what to coat before comparing prices",
    paragraphs: [
      "An exterior coating quote should tell you which surfaces are included. Ask specifically about painted bumpers, mirror caps, glossy pillars and roof panels. Separate products may be specified for plastic trim, wheel faces or glass. If you are mainly trying to reduce the effort of cleaning the body, start with the painted surfaces and decide whether treating the extras makes sense for how you use the vehicle.",
      "A vehicle with film on the front and exposed paint on the rest of the body needs two distinct conversations. Ask which product can be used on each material and whether the prep changes where film meets paint. Bring any installation documents you have. If the film is lifting or the paint beside it was touched up recently, review those areas before booking coating work.",
      "If you wash at home, tell the studio what supplies and drying space you have. Ask for a routine you can carry out regularly and what to check after the first few washes. A simple care guide is more useful than a list of products without instructions. Keep the coating name and application date handy when you ask for maintenance or have another workshop wash the car.",
    ],
  },
  "graphene-coating": {
    title: "Questions for comparing a graphene coating quote",
    paragraphs: [
      "Ask whether the quote starts from a recently washed car, or includes the steps required to remove old treatment before application. On a vehicle with unknown service history, a slick surface does not tell you which product is already present. A previous dealer invoice or coating record can make the inspection more productive and help clarify whether earlier prep needs to be repeated.",
      "For an SUV with a large roof, ask how the roof and upper tailgate will be included in the finish check. For cars with gloss-black pillars, discuss how to handle swirls on those areas individually. Even when the same coating is selected, a quote should account for variations in surface condition rather than assume every panel needs an identical amount of work.",
      "Confirm how the studio wants you to respond if the car develops spots after rain or a wash. Ask whether to rinse and dry the surface, whether an approved cleaner is suitable, and when the studio should have a look. This gives you a clear maintenance plan to compare alongside the quoted price and the appearance you expect.",
    ],
  },
  "borophene-coating": {
    title: "Review the product claims alongside the finished scope",
    paragraphs: [
      "Some estimates emphasise the coating label, while the main difference in effort may be what happens before application. Ask the studio to call out decontamination, correction and surface preparation individually where applicable. If you have a particular concern such as a streak across the bonnet, check whether treating that mark is included before comparing finish or upkeep across products.",
      "For a recently purchased car, inspect it in daylight before making an appointment. Take a wide shot of the bonnet and roof and a close shot of any mark that matters to you. Share whether the vehicle was sold with a protection treatment. This gives the studio a place to start when it discusses what can be removed, refined or left alone.",
      "If the offered product has a written warranty or maintenance plan, read it before choosing. Look for which surfaces are covered and any care or inspection requirements. Ask how the studio would assess a claim on a previously repainted panel. A clear answer about upkeep matters especially if you move, sell the car or use different washing facilities later.",
    ],
  },
  "hybrid-coating": {
    title: "Work out a practical care plan for the hybrid finish",
    paragraphs: [
      "A commuter kept outside may collect dust and spots more quickly than a vehicle stored indoors. Tell the studio whether you can rinse and dry the car at home, or rely on scheduled washes. Ask which care instructions are realistic with that setup. If two products have different cure or ongoing care requirements, compare those alongside the scope and cost.",
      "Ask how the service will be scheduled if the car has new paint, film or corrective work planned. Treat newly repaired panels as a separate discussion. If your bonnet has film while the doors have exposed paint, ask which surfaces the studio plans to treat and how it will care for the edges during preparation.",
      "At handover, confirm whether the finish is ready for normal outdoor parking and when it can first be washed. Write down any instructions you will need to pass on to a wash attendant. If the vehicle is sold or gets bodywork later, having the product and treatment date recorded makes it easier to discuss care around the affected panels.",
    ],
  },
  polishing: {
    title: "Set realistic correction targets panel by panel",
    paragraphs: [
      "Review defects in good light before approving an all-over job. A lightly marked roof and a heavily swirled bonnet can need different amounts of work. Point out any thin edges, touch-ups and repainting you know about. Preserving the clear coat matters when trying to improve a finish that may already have been corrected several times over its life.",
      "A quote for an enhancement polish typically prioritises clarity and overall gloss. A correction job may spend longer on defects that are removable within the limits of the paint. Ask what both options would look like on one representative panel and where the team expects marks to remain. This helps prevent a minor isolated scratch driving the scope for the entire car.",
      "Check the finished paint under lighting similar to the initial assessment. Compare the broader reflection as well as the areas you flagged at drop-off. When booking future washes, explain that the paint was corrected and ask for clean wash media and gentle drying. If a mark develops later, have that panel assessed before booking another whole-car correction.",
    ],
  },
  ppf: {
    title: "Review application details before choosing an installation package",
    paragraphs: [
      "Ask what front coverage includes on your particular model. Painted bumper sections, mirror caps, bonnet edges and fenders can be packaged differently. Think about which panels are expensive to repaint or regularly pick up impact marks. If you plan a phased installation, agree which sections to do first and how the finish should match when coverage is extended later.",
      "Film type affects the look of a vehicle, especially if you compare a clear gloss film with a different surface finish. Review a sample on your paint colour where possible. On some panels the edge position or join matters more than it does on others. Discuss sensors, grilles, lettering and trim before work so you know how each will be handled.",
      "During collection, confirm the care window for the chosen film and how to wash near edges. If an edge later catches dirt or starts to rise, send a photo and identify the panel. A written record of the coverage and material is useful if you need bodywork or decide to replace film on one section.",
    ],
  },
  "window-tint": {
    title: "Review visibility and factory glazing before fitting",
    paragraphs: [
      "Compare film samples against the glass you actually have. Factory tint or coloured glazing can affect the final appearance and light transmission. Ask whether the figures you are given describe the film alone or an installed combination. If you drive often in low light, discuss the view through the side windows and mirrors before agreeing to the proposed film.",
      "Inspect the rear window and edges of existing film with the studio. If the older material has bubbled or adhesive remains at the edges, ask how that affects removal time and the condition check. Confirm how the studio will assess existing defogger lines, antennas or other features in the relevant glass before it begins work.",
      "Keep the selected film series and window list on your paperwork. After fitting, follow the instructions on cleaning and window operation. If you need to ask about a spot, edge or visibility concern, tell the studio which window it is and when you first noticed it. That makes it easier to relate the issue to the material and the installation.",
    ],
  },
  "car-accessories": {
    title: "Check installation details before buying parts",
    paragraphs: [
      "Bring any packaging or part number if you are supplying your own accessory. Parts advertised for a model range can still have different mount points across trims or model years. Confirm the fit before buying brackets or paying for changes to original trim. If the item uses vehicle power, discuss how it will connect and whether an existing socket or approved harness can be used.",
      "Ask whether installation affects removal for cleaning or access for service. A boot accessory may make it harder to reach the spare wheel, while a cabin mount can affect storage or ventilation. Think through what you do regularly in the car and mention anything you want to keep accessible. Where relevant, discuss clearances around seats and airbag zones.",
      "Check the installation while the studio can still show you how it works. Confirm that doors, seats and controls move freely and that any equipment can be removed as agreed. Ask for identifying information and warranty instructions on any supplied part. Keep original brackets or trim pieces if you discussed returning the vehicle to its prior setup later.",
    ],
  },
  "lighting-solution": {
    title: "Compare repair, replacement and cabin upgrades",
    paragraphs: [
      "If a headlight issue started after other work, give the studio the date and describe what changed. Ask about inspecting the lens, housing, wiring and alignment before ordering a replacement. This helps distinguish an electrical fault or misalignment from a component chosen for output. Confirm fitment and any relevant road-use requirements for an exterior change.",
      "For cabin lighting, explain what times of day you expect to use it and where you want the light to fall. A footwell and a dashboard trim strip serve different purposes. Discuss switching, dimming and how the lighting behaves when the doors open. If you notice reflections in the windscreen during a demo, ask whether placement or brightness can be adjusted.",
      "Ask the studio to show the relevant lighting modes before you leave. Check high and low beams where applicable, and note any features that require separate alignment or setup. If the original symptom returns or a warning appears, record conditions such as rain or switching modes so the studio knows where to focus when it rechecks the system.",
    ],
  },
  "audio-upgradation": {
    title: "Scope electrical integration and check the sound from your seat",
    paragraphs: [
      "If the car uses a factory amplifier or an integrated infotainment unit, ask which adapters or wiring changes the new equipment requires. Share the trim and any factory sound-package details. Aim to have the quote identify the components and installation labour separately, including any time spent adapting the factory system or removing trim.",
      "If you are considering a subwoofer or amplifier, decide how much luggage space you need to keep. Discuss where equipment is mounted and how it can be reached later. If door panels are being removed, mention any existing vibration or loose trim. This lets you compare new audio equipment with fixes for noise that comes from the cabin itself.",
      "For the final listening check, use tracks with speech and instruments you recognise. Test at both low and ordinary driving volume and compare the result with what you requested. Also try phone calls, prompts and any parking sounds the factory system handles. Ask how to recover your tuning settings if another workshop disconnects the battery or resets the head unit.",
    ],
  },
  "interior-makeover": {
    title: "Decide which upholstery and trim pieces need attention",
    paragraphs: [
      "Show the studio signs of wear at entry points, seams and frequently touched areas. A damaged seat edge needs a different discussion from a colour change across several surfaces. If a single panel is being replaced, look at a sample next to existing material for texture and shade. Check appearance in both daylight and cabin lighting before ordering.",
      "Confirm which features need to stay accessible during and after the work. Discuss seat controls, ventilation, child-seat anchor points and any components close to airbags. Ask how removable pieces will be taken off and reinstalled. If the plan changes after the studio sees the vehicle, request a revised list of the materials and pieces involved.",
      "Keep a record of the chosen finish and its cleaning instructions. At pickup, sit in each affected position and check the pieces you use daily. Compare fit and alignment visually, and ask how to report any looseness or unexpected change in operation. Material information also helps if you need to match a future repair.",
    ],
  },
  "denting-painting": {
    title: "Confirm repair boundaries and paint aftercare",
    paragraphs: [
      "Ask whether the damage can be quoted from an exterior inspection or needs further checks around the back of the panel. A scrape near a door edge and an impact that changes a panel gap can involve different work. Ask the studio to identify the panels and parts covered by the first estimate, along with any findings that would require your approval.",
      "Discuss which nearby parts need to come off for the repair and which areas of older paint should be assessed. If the panel had a prior paint repair, tell the studio where and when it was done. A revised estimate may be appropriate if an earlier repair affects preparation. Agree on how to balance appearance, turnaround and any parts availability.",
      "Inspect the repaired area from different angles and compare the fit with the surrounding panels. Open and close affected doors or boot lids if they were part of the work. Ask when you can wash the surface and when it is suitable for polishing, coating or film. Save the work details so any later treatment can take the refinishing into account.",
    ],
  },
  "mechanical-works": {
    title: "Agree on diagnosis, approvals and the confirmation check",
    paragraphs: [
      "When you describe the concern, separate what you notice from what a prior workshop suggested. Tell the studio if the issue varies with weather, fuel level, road conditions or vehicle load. For an occasional warning, note when it appeared and whether it went out after restarting. A photo of the displayed message can help preserve the exact wording.",
      "Ask for an explanation of the inspection work and how much of it will be completed before the studio contacts you. For a quoted repair, confirm what parts are proposed and whether the affected area needs other work to complete the repair. Check how the team handles delays if an item has to be ordered or a diagnostic result changes the estimate.",
      "After collection, keep the records and follow any advice about rechecks. If the issue is intermittent, ask what changes you should watch for in normal use. Tell the studio when it last occurred and which actions were already taken. Avoid trying to reproduce a concerning symptom if doing so would compromise safety.",
    ],
  },
  "general-service": {
    title: "Compare the checklist with your vehicle's service schedule",
    paragraphs: [
      "Tell the studio the last time each major service item was changed if you have the information. An invoice may show what was paid for but list some items together under a package name. Clarify the actual work when comparing quotes, especially if you have recently replaced a filter or fluid elsewhere and want to avoid repeating it.",
      "Ask what the inspection covers and what the studio will record even if the inspection does not lead to work on the day. A note about parts to monitor can help you budget for a future visit. If some work is due by time and other work by mileage, ask which intervals apply to your model and driving pattern.",
      "Check how the next service is recorded before collection. If the car has a dashboard reminder, ask how it relates to the work performed. Record the next date and mileage in a place you can find later. If you switch workshops, the service history will help the next team identify the parts and fluids already used.",
    ],
  },
  "car-wash": {
    title: "Check what is included in a maintenance wash",
    paragraphs: [
      "Ask whether the quote covers just painted panels and exterior glass or also includes wheel faces, arches and door shuts. If you tend to park under trees or frequently travel on dusty roads, point out places where residue accumulates. Stubborn spots can be assessed separately once loose dirt is removed and the affected surface is visible.",
      "A car with recent coating, film or paint can come with a specific wash window. Share the install or repair date and any instructions you were given. If you see a film edge that has started lifting or a loose trim piece, show it before washing. The studio can account for sensitive areas when discussing how to clean the exterior.",
      "If you want to keep a consistent wash routine, record what worked on your vehicle. Check the high-contact areas you notice first, such as window glass and door handles, alongside the wheels and lower panels. Ask what remaining marks are likely to be and whether they should be assessed separately from the next routine wash.",
    ],
  },
  "interior-deep-cleaning": {
    title: "Plan around drying and the source of stubborn stains",
    paragraphs: [
      "Start with where the mess is and what it touched. A drink on the seat cover can spread into a seam or the floor underneath. If you tried a cleaner at home, tell the studio what you used and whether the area changed in colour or texture afterwards. This matters when deciding what the material can tolerate.",
      "For an odour, note how soon you smell it after opening the car or switching on the air. A wet carpet, a spill in the boot and a concern that appears with the ventilation may require different checks. Ask how much of the cabin will be inspected and what findings could affect drying time or change the booking scope.",
      "After cleaning, inspect the spots you discussed with the studio and ask which marks are permanent wear. Wait for the recommended drying period before putting mats, bags or seat covers back in place. If moisture or smell returns, tell the studio whether it happens in the original location or under different conditions.",
    ],
  },
};
