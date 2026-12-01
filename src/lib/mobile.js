/**
 * Keeps only digits for an Indian mobile number, max 10.
 * Letters/symbols are dropped, and a pasted "+91 98765 43210" or "098765 43210" becomes "9876543210".
 */
export function toMobileDigits(raw) {
  let digits = String(raw).replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length > 10 && digits.startsWith('0')) digits = digits.slice(1);
  return digits.slice(0, 10);
}
