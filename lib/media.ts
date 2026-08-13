// Photography sourcing — Continuum Home Care.
// All images sourced from Unsplash under the Unsplash License (free, commercial-use,
// no attribution required) via images.unsplash.com (the free-license CDN path) —
// never plus.unsplash.com (Unsplash+ paid tier). Every entry below was visually
// inspected before use, per media-sourcing.md, to confirm it actually depicts what
// its alt text and placement claim — not just that the URL resolves.
//
// Attribution is not legally required under the Unsplash License, but photo IDs are
// kept here for bookkeeping so any image can be traced back to its source page
// (https://unsplash.com/photos/<id>) if it ever needs replacing with real client
// photography.

export type MediaAsset = {
  id: string; // Unsplash photo ID, for traceability
  url: string; // images.unsplash.com CDN URL (free tier)
  alt: string;
  focus?: string; // object-position hint for crops
};

export const media = {
  hero: {
    id: "1762955911431-4c44c7c3f408",
    url: "https://images.unsplash.com/photo-1762955911431-4c44c7c3f408",
    alt: "A caregiver leans in to help an elderly man and woman look through a photo album together at their kitchen table.",
    focus: "center 30%",
  } satisfies MediaAsset,

  tierAttendant: {
    id: "1773227055624-07b515ba87c5",
    url: "https://images.unsplash.com/photo-1773227055624-07b515ba87c5",
    alt: "A caregiver holds hands warmly with a smiling elderly woman seated in a home living room.",
  } satisfies MediaAsset,

  tierNurse: {
    id: "1666887360680-9dc27a1d2753",
    url: "https://images.unsplash.com/photo-1666887360680-9dc27a1d2753",
    alt: "A nurse in scrubs and gloves takes an elderly man's blood pressure at a table in his home.",
  } satisfies MediaAsset,

  tierCritical: {
    id: "1741707039536-113e200f9e0d",
    url: "https://images.unsplash.com/photo-1741707039536-113e200f9e0d",
    alt: "A healthcare professional in a surgical cap and gown, ready for specialist clinical work.",
  } satisfies MediaAsset,

  about: {
    id: "1627752885954-e6956866dcbf",
    url: "https://images.unsplash.com/photo-1627752885954-e6956866dcbf",
    alt: "Close-up of an elderly person's hands resting on a walking cane.",
  } satisfies MediaAsset,

  howItWorks: {
    id: "1620862242704-93e77e90a83e",
    url: "https://images.unsplash.com/photo-1620862242704-93e77e90a83e",
    alt: "A woman smiles while talking on the phone in natural window light at home.",
  } satisfies MediaAsset,

  testimonialsHeader: {
    id: "1446161543652-83eaa65fddab",
    url: "https://images.unsplash.com/photo-1446161543652-83eaa65fddab",
    alt: "A smiling elderly woman wrapped in a blanket, portrait treated in black and white.",
  } satisfies MediaAsset,
};

// Shared crop/quality params appended at render time by CareImage, not baked in here,
// so every placement can request the right dimensions without re-fetching a full-size
// asset it doesn't need.
