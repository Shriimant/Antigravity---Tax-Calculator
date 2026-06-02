export function toNum(val) {
  if (val === '' || val === null || val === undefined) return 0;
  const num = Number(val);
  return isNaN(num) ? 0 : num;
}

export function fmtNum(num) {
  if (!num) return '0';
  return Number(num).toLocaleString('en-IN');
}

export function fmt(num) {
  if (num === null || num === undefined || isNaN(Number(num))) return '₹0';
  return `₹${Math.round(Number(num)).toLocaleString('en-IN')}`;
}

export function calc80CTotal(data) {
  if (!data.has80CItems || !Array.isArray(data.has80CItems)) return 0;
  return data.has80CItems.reduce((acc, key) => acc + toNum(data.investments80C?.[key]), 0);
}
