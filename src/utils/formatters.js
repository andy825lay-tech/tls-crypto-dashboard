const dateFormatter = new Intl.DateTimeFormat('zh-TW', {
  dateStyle: 'full',
  timeStyle: 'medium',
  timeZone: 'Asia/Taipei',
});

const compactDateTimeFormatter = new Intl.DateTimeFormat('zh-TW', {
  month: 'numeric',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: 'Asia/Taipei',
});

function normalizeDateInput(value) {
  if (typeof value === 'number') {
    return value < 1_000_000_000_000 ? new Date(value * 1000) : new Date(value);
  }

  if (typeof value === 'string' && /^\d+$/.test(value)) {
    const numericValue = Number(value);
    return numericValue < 1_000_000_000_000
      ? new Date(numericValue * 1000)
      : new Date(numericValue);
  }

  return new Date(value);
}

export function formatDateTime(value) {
  return dateFormatter.format(normalizeDateInput(value));
}

export function formatCompactDateTime(value) {
  return compactDateTimeFormatter.format(normalizeDateInput(value));
}

export function formatCurrency(value, maximumFractionDigits = 2) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '--';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits,
  }).format(value);
}

export function formatPercent(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '--';
  }

  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}

export function formatPlainPercent(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '--';
  }

  return `${value.toFixed(2)}%`;
}

export function formatWholeNumber(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '--';
  }

  return value.toFixed(0);
}

export function getChangeColor(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return 'text-slate-400';
  }

  return value >= 0 ? 'text-bull' : 'text-bear';
}

export function getIndicatorTone(type, value) {
  if (type === 'rsi') {
    if (value >= 70) return 'negative';
    if (value <= 30) return 'positive';
    return 'neutral';
  }

  if (type === 'dominance') {
    return value >= 50 ? 'positive' : 'neutral';
  }

  return 'neutral';
}
