import {
  formatCurrency,
  formatPlainPercent,
  formatWholeNumber,
  getIndicatorTone,
} from '../utils/formatters';

function IndicatorSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="h-24 rounded-3xl bg-slate-800/50" />
      ))}
    </div>
  );
}

function IndicatorCard({ label, value, tone, detail }) {
  const toneClasses = {
    positive: 'border-bull/20 bg-bull/5 text-bull',
    negative: 'border-bear/20 bg-bear/5 text-bear',
    neutral: 'border-cyan/20 bg-cyan/5 text-cyan',
  };

  return (
    <div className="rounded-3xl border border-white/5 bg-slate-950/35 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-500">{detail}</p>
        </div>
        <div className={`rounded-full border px-3 py-1 text-xs font-medium ${toneClasses[tone]}`}>
          {tone}
        </div>
      </div>
    </div>
  );
}

function TechnicalIndicators({ loading, indicators }) {
  if (loading) {
    return <IndicatorSkeleton />;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <IndicatorCard
        label="RSI (14)"
        value={formatWholeNumber(indicators?.rsi)}
        tone={getIndicatorTone('rsi', indicators?.rsi)}
        detail="Momentum on BTC intraweek pricing"
      />
      <IndicatorCard
        label="BTC Dominance"
        value={formatPlainPercent(indicators?.btcDominance)}
        tone={getIndicatorTone('dominance', indicators?.btcDominance)}
        detail="Share of total crypto market cap"
      />
      <IndicatorCard
        label="Total Market Cap"
        value={formatCurrency(indicators?.totalMarketCap, 0)}
        tone="neutral"
        detail="Global cryptocurrency capitalization"
      />
      <IndicatorCard
        label="24h Volume"
        value={formatCurrency(indicators?.volume24h, 0)}
        tone="neutral"
        detail="Aggregate spot trading turnover"
      />
    </div>
  );
}

export default TechnicalIndicators;
