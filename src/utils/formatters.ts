/** 63187.5 => "$63,187.50" */
export const formatPrice = (value?: number) => {
  if (value === undefined) return '—';
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

/** 1234567890 => "1.2B" */
export const formatCompact = (value?: number) => {
  if (value === undefined) return '—';
  const abs = Math.abs(value);
  if (abs >= 1e9) return `${(value / 1e9).toFixed(1)}B`;
  if (abs >= 1e6) return `${(value / 1e6).toFixed(1)}M`;
  if (abs >= 1e3) return `${(value / 1e3).toFixed(1)}K`;
  return value.toFixed(1);
};

/** "0.0023" (funding rate fraction) => "0.2300%" */
export const formatFundingRate = (rate?: string) => {
  if (!rate) return '—';
  return `${(parseFloat(rate) * 100).toFixed(4)}%`;
};

/** "1.0123" (ratio vs 24h ago) => "+1.23%" */
export const formatChange = (ratio?: string) => {
  if (!ratio) return '—';
  const percent = (parseFloat(ratio) - 1) * 100;
  return `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
};
