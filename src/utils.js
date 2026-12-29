// Date is stored as "YYYY-MM-DD"
export function parseDate(text) {
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(text.trim());
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(y, mo - 1, d);
  // reject dates like 2027-02-31
  return date.getMonth() === mo - 1 && date.getDate() === d ? date : null;
}

export function formatDate(date) {
  const two = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

export function daysLeft(expiry) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((parseDate(expiry) - today) / 86400000);
}

export function getStatus(expiry) {
  const d = daysLeft(expiry);
  if (d < 0) return { color: '#DC2626', label: 'Expired' };
  if (d === 0) return { color: '#D97706', label: 'Expires today' };
  if (d <= 3) return { color: '#D97706', label: `${d} day(s) left` };
  return { color: '#16A34A', label: `${d} days left` };
}
