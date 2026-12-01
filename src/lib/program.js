// Helpers for the programme returned by GET /public/program-purchase/programs (code 4SL_CAREER_360).
// Example: { program_id, code, name, tagline, description, price: 999, currency: "INR",
//            validity_days: 365, features: [{ feature_type: "SELF_VERIFICATION", label: "" }, ...] }

// Readable names for feature types whose `label` is empty in the API.
const FEATURE_LABELS = {
  SELF_VERIFICATION: 'Self-Verification',
  CAREER_ROADMAP: 'Career Roadmap',
  PRIORITY_SUPPORT: 'Priority Support',
  COURSE_BUNDLE: 'Course Bundle',
};

const titleCase = (s) =>
  String(s || '')
    .toLowerCase()
    .split('_')
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');

/** ₹999 / ₹1,178.82 — whole amounts without decimals. */
export function formatPrice(amount, currency = 'INR') {
  const n = Number(amount);
  if (!Number.isFinite(n)) return null;
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency || 'INR',
      minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(n);
  } catch {
    return `₹${n}`;
  }
}

export function featureLabels(program) {
  const list = Array.isArray(program?.features) ? program.features : [];
  return list
    .map((f) => (f?.label && String(f.label).trim()) || FEATURE_LABELS[f?.feature_type] || titleCase(f?.feature_type))
    .filter(Boolean);
}

/** "1 year access" for 365 days, otherwise "N days access". */
export function validityLabel(days) {
  const d = Number(days);
  if (!Number.isFinite(d) || d <= 0) return null;
  if (d === 365 || d === 366) return '1 year access';
  if (d % 365 === 0) return `${d / 365} years access`;
  if (d % 30 === 0 && d < 365) return `${d / 30} month${d === 30 ? '' : 's'} access`;
  return `${d} days access`;
}
