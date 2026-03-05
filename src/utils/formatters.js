export function formatArabicDate(dateValue) {
  return new Date(dateValue).toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function normalizeArabicText(value) {
  return String(value || "").toLowerCase();
}
