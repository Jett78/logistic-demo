// Shared public-site constants — single source of truth.
// Anything in this file marked PLACEHOLDER is sample text that must be
// replaced with the company's real details in this one place.

// PLACEHOLDER: company registration text shown in the header top strip.
// Replace with the real registration number when available.
export const REGISTRATION_TEXT = "Regd. No: XXX/XXX/XXX";

// PLACEHOLDER: homepage / about stats band figures.
// Replace with the company's verified numbers — do not treat these as
// real company claims anywhere else on the site.
export const HOMEPAGE_STATS = [
  { value: "10+", label: "Years of Experience" },
  { value: "77", label: "Districts Covered in Nepal" },
  { value: "25+", label: "Countries Served" },
  { value: "98%", label: "On-Time Delivery" },
] as const;

// Fallback contact details, used only when the dashboard Company Profile
// has not been filled in yet. Real values come from the Company Profile.
export const FALLBACK_PHONE = "+977-9800000000";
export const FALLBACK_EMAIL = "info@example.com";
export const FALLBACK_ADDRESS = "Kathmandu, Nepal";

// Hero imagery (stock photos of the three freight modes + warehousing).
export const HERO_IMAGES = {
  containers:
    "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1200&auto=format&fit=crop",
  truck:
    "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200&auto=format&fit=crop",
  plane:
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
  warehouse:
    "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1200&auto=format&fit=crop",
} as const;
