// Owner: Frontend Lead | Last modified: 2026-08-22

/**
 * Format Indian Rupees (e.g. ₹ 45,00,000 or ₹ 4.5 Cr)
 */
export function formatINR(amount, compact = false) {
  if (amount === undefined || amount === null) return '₹ 0';
  const num = Number(amount);
  
  if (compact) {
    if (num >= 10000000) {
      return `₹ ${(num / 10000000).toFixed(2)} Cr`;
    }
    if (num >= 100000) {
      return `₹ ${(num / 100000).toFixed(2)} L`;
    }
    if (num >= 1000) {
      return `₹ ${(num / 1000).toFixed(1)} K`;
    }
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(num);
}

/**
 * Format timestamp into readable IST date-time
 */
export function formatDateTime(isoString) {
  if (!isoString) return 'N/A';
  try {
    const d = new Date(isoString);
    return d.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  } catch {
    return isoString;
  }
}

/**
 * Shorten blockchain transaction hash (e.g. 0x8f3c...678)
 */
export function truncateHash(hash, length = 8) {
  if (!hash) return '';
  if (hash.length <= length * 2 + 2) return hash;
  return `${hash.substring(0, length + 2)}...${hash.substring(hash.length - length)}`;
}
