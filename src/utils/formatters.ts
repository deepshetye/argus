/** 63187.5 => "$63,187.50" */
export const formatPrice = (value?: number) => {
  if (value === undefined) return '—';
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

/** "1.0123" (ratio vs 24h ago) => "+1.23%" */
export const formatChange = (ratio?: string) => {
  if (!ratio) return '—';
  const percent = (parseFloat(ratio) - 1) * 100;
  return `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
};
