import { TRACKED_ASSETS } from '../services/coingecko';
import { formatCurrency, formatPercent, getChangeColor } from '../utils/formatters';

function PriceSkeleton() {
  return (
    <div className="glass-panel rounded-3xl p-5">
      <div className="animate-pulse space-y-4">
        <div className="h-4 w-24 rounded bg-slate-700/60" />
        <div className="h-8 w-32 rounded bg-slate-700/60" />
        <div className="h-4 w-20 rounded bg-slate-700/60" />
        <div className="h-4 w-24 rounded bg-slate-700/60" />
      </div>
    </div>
  );
}

function PriceCard({ asset, priceData }) {
  const dayColor = getChangeColor(priceData?.usd_24h_change);
  const weekColor = getChangeColor(priceData?.usd_7d_change);

  return (
    <article className="glass-panel shadow-neon rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{asset.symbol}</p>
          <h3 className="mt-2 text-lg font-semibold text-white">{asset.name}</h3>
        </div>
        <div className="rounded-full border border-cyan/20 bg-slate-950/40 px-3 py-1 text-xs font-medium text-cyan">
          USD
        </div>
      </div>
      <p className="mt-6 text-3xl font-semibold tracking-tight text-white">
        {formatCurrency(priceData?.usd)}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl border border-white/5 bg-slate-950/30 px-3 py-2">
          <p className="text-slate-400">24h</p>
          <p className={`mt-1 font-medium ${dayColor}`}>{formatPercent(priceData?.usd_24h_change)}</p>
        </div>
        <div className="rounded-2xl border border-white/5 bg-slate-950/30 px-3 py-2">
          <p className="text-slate-400">7d</p>
          <p className={`mt-1 font-medium ${weekColor}`}>{formatPercent(priceData?.usd_7d_change)}</p>
        </div>
      </div>
    </article>
  );
}

function PriceCardGrid({ prices, loading }) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Core Asset Matrix</h2>
          <p className="text-sm text-slate-400">Spot price, 24h momentum, and 7d drift for major assets</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {loading
          ? TRACKED_ASSETS.map((asset) => <PriceSkeleton key={asset.id} />)
          : TRACKED_ASSETS.map((asset) => (
              <PriceCard key={asset.id} asset={asset} priceData={prices?.[asset.id]} />
            ))}
      </div>
    </section>
  );
}

export default PriceCardGrid;
