// Central content model for Continuum Home Care.
// Every fact here is either generic-and-true for a legitimate registered home-care
// provider, or explicitly marked as a placeholder. See gericare-concept.md §7 and §9.

export type Tier = "attendant" | "nurse" | "critical";

export const tierMeta: Record<
  Tier,
  { label: string; short: string; description: string; color: string; order: number }
> = {
  attendant: {
    label: "Attendant care",
    short: "Attendant",
    description:
      "Non-medical daily support — bathing, feeding, mobility, companionship. No clinical intervention.",
    color: "var(--tier-attendant)",
    order: 1,
  },
  nurse: {
    label: "Skilled nursing",
    short: "Nurse",
    description:
      "A trained nurse is required — wound care, injections, tube management, post-surgical care.",
    color: "var(--tier-nurse)",
    order: 2,
  },
  critical: {
    label: "Critical / respiratory",
    short: "ICU-experienced nurse",
    description:
      "Specialist or ICU-experienced nursing — tracheostomy, BiPAP/CPAP, oxygen, ventilator-dependent care.",
    color: "var(--tier-critical)",
    order: 3,
  },
};

export type Service = {
  slug: string;
  name: string;
  tier: Tier;
  summary: string;
  description: string;
  whoItsFor: string;
  whatsIncluded: string[];
  staffing: string;
  notThisIf: string;
};

export const services: Service[] = [
  {
    slug: "attendant-care",
    name: "Attendant care",
    tier: "attendant",
    summary: "Daily routine support, mobility assistance, and companionship at home.",
    description:
      "An attendant helps with the day-to-day physical routine that becomes difficult with age, injury, or after a hospital stay — without performing any clinical or medical task. This is the right starting point for a family that needs consistent, hands-on daily help but whose relative does not have an open medical procedure to manage.",
    whoItsFor:
      "Families whose relative is medically stable but struggles with daily tasks — getting in and out of bed, bathing, dressing, eating, or simply being left alone for long stretches.",
    whatsIncluded: [
      "Bathing, grooming, and dressing assistance",
      "Feeding support and meal-time supervision",
      "Mobility assistance — walking, transfers, fall prevention",
      "Companionship and daily routine structure",
    ],
    staffing: "Trained attendant. No nursing qualification is required or claimed for this tier.",
    notThisIf:
      "There is an open wound, a feeding tube, an IV line, or any task that requires a clinical judgment call — that needs a nurse, not an attendant. We'll tell you plainly if that's the case.",
  },
  {
    slug: "physiotherapy",
    name: "Physiotherapy",
    tier: "attendant",
    summary: "Guided mobility and strength rebuilding at the patient's own pace, at home.",
    description:
      "Home-based physiotherapy sessions focused on rebuilding mobility and strength after illness, surgery, or age-related decline — paced to what the patient can actually do that day, not a fixed programme.",
    whoItsFor:
      "Patients recovering from a fall, a joint procedure, a stroke, or a long hospital stay who need guided movement rather than unsupervised exercise.",
    whatsIncluded: [
      "Assessment of current mobility and safe range of movement",
      "Guided exercises paced to the patient's tolerance",
      "Fall-prevention and transfer technique coaching for the family",
    ],
    staffing: "Physiotherapist-guided sessions.",
    notThisIf:
      "The patient has an acute, undiagnosed injury — that needs a medical assessment first, not a home physiotherapy session.",
  },
  {
    slug: "wound-care",
    name: "Wound care",
    tier: "nurse",
    summary: "Dressing changes and infection monitoring for bedsores and surgical wounds.",
    description:
      "A trained nurse manages dressing changes, checks for signs of infection, and tracks healing progress for bedsores and surgical wounds — the kind of task where technique and observation matter, and where an untrained attendant could miss an early warning sign.",
    whoItsFor:
      "Patients with a bedsore, a healing surgical incision, or any wound that needs regular, observed dressing changes at home.",
    whatsIncluded: [
      "Scheduled dressing changes with proper technique",
      "Infection monitoring — redness, discharge, odour, healing rate",
      "Escalation to the family or a doctor if the wound isn't progressing normally",
    ],
    staffing: "Trained nurse. Not an attendant-tier service.",
    notThisIf:
      "The wound is new and undiagnosed, or shows signs of acute infection right now — that needs a doctor's assessment before home wound care begins.",
  },
  {
    slug: "injections-iv-drips",
    name: "Injections & IV drips",
    tier: "nurse",
    summary: "Prescribed medication and IV drips administered at home by a trained nurse.",
    description:
      "Administration of prescribed injections and IV drips in the patient's home, under the same standard of care expected in a clinical setting — timing, dosage, and technique handled by a trained nurse against a doctor's prescription.",
    whoItsFor:
      "Patients with a standing prescription for injections or IV medication who would otherwise need to travel to a clinic for each dose.",
    whatsIncluded: [
      "Administration against a valid prescription only",
      "Correct technique and site rotation",
      "Observation for adverse reaction during and after administration",
    ],
    staffing: "Trained nurse.",
    notThisIf:
      "There is no current prescription — this service administers prescribed medication, it does not diagnose or prescribe.",
  },
  {
    slug: "ryles-tube-feeding",
    name: "Ryles tube / feeding tube management",
    tier: "nurse",
    summary: "Feed preparation, timing, and tube hygiene for patients who feed via tube.",
    description:
      "Ongoing management of a Ryles tube or other feeding tube — preparing feeds correctly, keeping to a safe timing schedule, and maintaining tube hygiene to prevent blockage or infection.",
    whoItsFor:
      "Patients who cannot take food orally and rely on a feeding tube, typically following a stroke, surgery, or a swallowing disorder.",
    whatsIncluded: [
      "Feed preparation and correct administration timing",
      "Tube hygiene and blockage prevention",
      "Monitoring for aspiration risk or feed intolerance",
    ],
    staffing: "Trained nurse.",
    notThisIf:
      "The tube was placed in the last 24 hours — early post-placement care should stay under direct clinical supervision before transitioning home.",
  },
  {
    slug: "post-surgical-care",
    name: "Post-surgical care",
    tier: "nurse",
    summary: "Dressing changes, medication schedules, and safe movement after discharge.",
    description:
      "Structured nursing support for the first days and weeks after a surgical discharge — dressing changes, keeping to the prescribed medication schedule, and guiding safe movement while healing.",
    whoItsFor:
      "Patients discharged after surgery who need more than a family member can safely manage alone during initial recovery.",
    whatsIncluded: [
      "Post-operative dressing changes",
      "Medication schedule adherence",
      "Safe mobility guidance during the healing window",
    ],
    staffing: "Trained nurse.",
    notThisIf:
      "The discharge summary flags a complication requiring hospital follow-up — that takes priority over home care until resolved.",
  },
  {
    slug: "catheter-care",
    name: "Catheter care",
    tier: "nurse",
    summary: "Routine catheter maintenance and hygiene by a trained nurse.",
    description:
      "Routine care and hygiene for patients with an indwelling catheter — reducing infection risk and keeping the system functioning correctly between clinical reviews.",
    whoItsFor:
      "Patients managing a long-term or short-term catheter at home, typically after a urological procedure or due to reduced mobility.",
    whatsIncluded: [
      "Routine catheter and drainage bag hygiene",
      "Monitoring for blockage, leakage, or infection signs",
      "Correct handling during repositioning and transfers",
    ],
    staffing: "Trained nurse.",
    notThisIf:
      "There is visible blood in the drainage, fever, or the catheter has stopped draining — that needs urgent medical attention, not routine home care.",
  },
  {
    slug: "tracheostomy-care",
    name: "Tracheostomy care",
    tier: "critical",
    summary: "Suctioning, tube cleaning, and stoma dressing by an ICU-experienced nurse.",
    description:
      "Tracheostomy care requires a nurse with critical-care experience — suctioning technique, tube cleaning, and stoma dressing carry real risk if done incorrectly. This is placed honestly at the critical tier, not staffed down to save cost.",
    whoItsFor:
      "Patients with a tracheostomy, whether long-term or during a weaning process, who need ongoing airway care at home.",
    whatsIncluded: [
      "Suctioning and airway clearance",
      "Tracheostomy tube cleaning and stoma dressing",
      "Monitoring for signs of respiratory distress",
    ],
    staffing: "ICU-experienced nurse. This tier is never staffed with a general-duty nurse or attendant.",
    notThisIf:
      "The tracheostomy was placed within the last 48 hours, or the patient is ventilator-dependent without a stable routine yet — that needs continued hospital-level monitoring first.",
  },
  {
    slug: "bipap-cpap-support",
    name: "BiPAP / CPAP support",
    tier: "critical",
    summary: "Setup, mask fitting, and overnight supervision by an ICU-experienced nurse.",
    description:
      "Setup, mask fitting, and overnight supervision for patients on BiPAP or CPAP support — machine settings and mask fit both affect whether the therapy actually works, so this stays at the specialist tier.",
    whoItsFor:
      "Patients with a doctor-prescribed BiPAP or CPAP regimen who need supervised setup and monitoring, particularly overnight.",
    whatsIncluded: [
      "Machine setup and mask fitting against the prescription",
      "Overnight supervision and comfort troubleshooting",
      "Monitoring for effectiveness and skin breakdown at the mask site",
    ],
    staffing: "ICU-experienced nurse.",
    notThisIf:
      "There is no current prescription for BiPAP/CPAP — settings must come from the prescribing doctor, not be decided at home.",
  },
  {
    slug: "oxygen-care",
    name: "Oxygen care",
    tier: "critical",
    summary: "Setup, saturation monitoring, and cylinder management.",
    description:
      "Oxygen therapy management at home — correct setup, ongoing saturation monitoring, and safe cylinder or concentrator handling, staffed by a nurse with critical-care experience.",
    whoItsFor:
      "Patients on prescribed supplemental oxygen, whether short-term post-illness or as ongoing respiratory support.",
    whatsIncluded: [
      "Oxygen delivery setup against the prescribed flow rate",
      "Continuous or scheduled saturation monitoring",
      "Cylinder or concentrator handling and safety checks",
    ],
    staffing: "ICU-experienced nurse.",
    notThisIf:
      "Saturation is dropping acutely or the patient is in visible respiratory distress right now — that is an emergency, call for emergency medical help first.",
  },
  {
    slug: "critical-home-care",
    name: "Critical home care",
    tier: "critical",
    summary: "Ventilator-dependent and palliative home care by an ICU-experienced nurse.",
    description:
      "The most intensive tier of home nursing this service provides — ongoing care for ventilator-dependent or palliative patients, staffed exclusively by ICU-experienced nurses, with the same escalation discipline expected of a hospital ward, adapted to the home.",
    whoItsFor:
      "Families managing a ventilator-dependent relative at home, or a patient in palliative care who needs continuous specialist nursing presence.",
    whatsIncluded: [
      "Continuous ICU-experienced nursing presence",
      "Ventilator or palliative-care protocol adherence",
      "Direct escalation path back to a doctor for any change in condition",
    ],
    staffing: "ICU-experienced nurse — the only tier at this level.",
    notThisIf:
      "The patient has not yet been clinically stabilised for home transfer — that decision sits with the discharging hospital team, and we will say so rather than accept a placement we can't safely support.",
  },
];

export const servicesByTier = (tier: Tier) => services.filter((s) => s.tier === tier);
export const getService = (slug: string) => services.find((s) => s.slug === slug);

// --- Complementary services mentioned in the concept file (Section 4) ---
export const complementaryServices = [
  {
    name: "Doctor home visits",
    description: "Coordinated visits from a doctor for review and prescription changes, without a hospital trip.",
  },
  {
    name: "Home sample collection",
    description: "Lab sample collection at home, for patients who cannot easily travel to a diagnostic centre.",
  },
  {
    name: "Live-in / long-duration care",
    description: "Extended or live-in staffing for bedridden patients who need continuous presence, not scheduled visits.",
  },
];

// --- The care journey (concept file §6) ---
export const careJourney = [
  {
    step: "01",
    title: "Tell us what's happening",
    description:
      "Call, WhatsApp, or a short form — three fields, not a long intake. We need the condition and how urgent it is, nothing more, to start.",
  },
  {
    step: "02",
    title: "We assess the level of care needed",
    description:
      "Attendant, nurse, or ICU-experienced nurse — decided against the condition you describe, not against what's easiest to staff. This step is free and comes with no obligation to proceed.",
  },
  {
    step: "03",
    title: "A caregiver is matched and placed",
    description:
      "We aim for same-day or next-day placement, which is the realistic expectation in this category — we won't promise a guaranteed hour we can't back up.",
  },
  {
    step: "04",
    title: "We stay reachable after placement",
    description:
      "If the person placed isn't the right fit — skill or personality — tell us and we correct it. The relationship doesn't end at placement.",
  },
];

// --- Trust anxieties the site is built to resolve (concept file §3) ---
export const anxieties = [
  "Is this a real, accountable organization, or an ad-hoc gig marketplace?",
  "Will the person who comes to my house actually be qualified for what my relative needs?",
  "What happens if the first person assigned isn't a good fit?",
  "Can I reach someone if something goes wrong outside office hours?",
  "Am I paying for more — or less — skill than my relative actually needs?",
];

// --- Placeholder testimonials — clearly marked, never presented as real. ---
export type Testimonial = {
  quote: string;
  attribution: string;
  condition: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Placeholder testimonial — illustrates the level of detail a real testimonial would carry (named condition, specific outcome). Not a real patient or family account.",
    attribution: "Placeholder — family member, name withheld pending consent",
    condition: "Placeholder condition: post-stroke mobility support",
  },
  {
    quote:
      "Placeholder testimonial — to be replaced with a genuine, consented account once collected. Do not treat as a real review.",
    attribution: "Placeholder — family member, name withheld pending consent",
    condition: "Placeholder condition: post-surgical wound care",
  },
  {
    quote:
      "Placeholder testimonial — reserved slot for a real tracheostomy-care account with the family's consent to publish.",
    attribution: "Placeholder — family member, name withheld pending consent",
    condition: "Placeholder condition: tracheostomy care, critical tier",
  },
];

// --- FAQ ---
export const faqs = [
  {
    question: "How do you decide whether we need an attendant or a nurse?",
    answer:
      "We ask about the specific condition and current medical needs — not what's convenient to staff — and match against the tier definitions on our Services page. If a wound, tube, line, or respiratory device is involved, that moves the case to a nurse or ICU-experienced nurse automatically. This assessment is free and carries no obligation.",
  },
  {
    question: "How quickly can someone be placed?",
    answer:
      "Same-day or next-day is the realistic expectation for most cases, particularly common straight from a hospital discharge. We won't promise a guaranteed hour we can't reliably back up — we'll tell you the honest estimate once we understand the case.",
  },
  {
    question: "What if the caregiver isn't a good fit?",
    answer:
      "Tell us. A placement not working — on skill or on personality — gets corrected without you having to start the search over from scratch. Staying reachable after placement is part of the service, not an extra.",
  },
  {
    question: "Can I reach someone outside normal business hours?",
    answer:
      "Yes — call or WhatsApp reaches a person, not a form, at any hour for an active or urgent case. Response speed outside business hours may be slower than during the day, and we'd rather say that plainly than imply an instant response we can't guarantee.",
  },
  {
    question: "Is this a registered service, or an informal staffing arrangement?",
    answer:
      "Continuum Home Care operates as a registered service. Registration and accountable-contact details are being finalised for public display on this site — see the notice on our About page — and we will not display a registration number or a named medical lead until those details are real and verifiable.",
  },
  {
    question: "Do you handle diagnostics, surgery, or pharmacy needs?",
    answer:
      "No. Our scope is the home nursing and elder-care services listed on the Services page — attendant care through ICU-experienced critical care, plus doctor home visits and home sample collection. We do not perform diagnostics, surgery, or pharmacy dispensing, and we won't describe a service we don't actually provide.",
  },
  {
    question: "Will I be pushed toward a higher (or lower) tier of care than I need?",
    answer:
      "No — transparent triage is the point. We assess the condition first and recommend the tier that honestly matches it. If a family requests a lower tier than the condition calls for, we'll say so directly rather than staff it anyway.",
  },
];

// --- Site-wide contact / accountability config (placeholders, flagged) ---
export const siteConfig = {
  name: "Continuum Home Care",
  tagline: "Home nursing and elder care, matched to the condition — not guessed at.",
  city: "Chennai",
  // Placeholder contact channels — replace with the business's real, verified numbers before launch.
  phonePlaceholder: "+91 90000 00000",
  phoneIsPlaceholder: true,
  whatsappPlaceholder: "+91 90000 00000",
  whatsappIsPlaceholder: true,
  emailPlaceholder: "care@continuumhomecare.example",
  emailIsPlaceholder: true,
  addressPlaceholder: "Service area: Chennai and surrounding areas — full registered address pending",
  addressIsPlaceholder: true,
  registrationPlaceholder: "Registration number pending — will be published here once issued",
  medicalLeadPlaceholder: "Accountable medical lead — name pending confirmation",
};
