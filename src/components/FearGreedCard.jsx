function getGaugeColor(value) {
  if (value >= 75) return 'text-bull';
  if (value >= 55) return 'text-cyan';
  if (value >= 40) return 'text-amber';
  return 'text-bear';
}

function FearGreedCard({ loading, data }) {
  const value = data?.value ?? 0;
  const conicStyle = {
    background: `conic-gradient(from 180deg, #ff5468 0deg, #ffbf5f 120deg, #3ee7ff 220deg, #00f5a0 360deg)`,
  };

  return (
    <section className="glass-panel shadow-neon rounded-3xl p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-white">Fear &amp; Greed Index</h2>
        <p className="text-sm text-slate-400">Market sentiment pulse for the broader crypto environment</p>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-4">
          <div className="mx-auto h-48 w-48 rounded-full bg-slate-700/50" />
          <div className="mx-auto h-5 w-32 rounded bg-slate-700/50" />
          <div className="mx-auto h-4 w-40 rounded bg-slate-700/50" />
        </div>
      ) : data ? (
        <div className="flex flex-col items-center gap-6">
          <div className="relative flex h-56 w-56 items-center justify-center">
            <div className="absolute inset-0 rounded-full opacity-80 blur-xl" style={conicStyle} />
            <div className="absolute inset-3 rounded-full" style={conicStyle} />
            <div className="absolute inset-6 rounded-full bg-slate-950/95" />
            <div className="relative text-center">
              <p className={`text-5xl font-bold ${getGaugeColor(value)}`}>{value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.25em] text-slate-400">Sentiment</p>
            </div>
          </div>
          <div className="text-center">
            <p className={`text-2xl font-semibold ${getGaugeColor(value)}`}>{data.label}</p>
            <p className="mt-2 text-sm text-slate-400">
              {data.updatedAt ? `Updated ${data.updatedAt}` : 'Latest index from CoinGecko'}
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-bear/20 bg-bear/5 p-4 text-sm text-slate-300">
          Fear &amp; Greed data is currently unavailable from the upstream feed.
        </div>
      )}
    </section>
  );
}

export default FearGreedCard;
