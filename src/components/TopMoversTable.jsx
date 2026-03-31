import { formatCurrency, formatPercent, getChangeColor } from '../utils/formatters';

function TableSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="h-12 rounded-2xl bg-slate-800/50" />
      ))}
    </div>
  );
}

function TopMoversTable({ loading, rows }) {
  if (loading) {
    return <TableSkeleton />;
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/5">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-white/5 text-left">
          <thead className="bg-slate-950/35 text-xs uppercase tracking-[0.25em] text-slate-400">
            <tr>
              <th className="px-4 py-3">Asset</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">24h</th>
              <th className="px-4 py-3">Market Cap</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 bg-slate-950/20 text-sm">
            {rows?.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-white/5">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img className="h-7 w-7 rounded-full" src={row.image} alt={row.name} loading="lazy" />
                    <div>
                      <p className="font-medium text-white">{row.name}</p>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        {row.symbol} · {row.direction}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-200">{formatCurrency(row.current_price)}</td>
                <td className={`px-4 py-3 font-medium ${getChangeColor(row.price_change_percentage_24h)}`}>
                  {formatPercent(row.price_change_percentage_24h)}
                </td>
                <td className="px-4 py-3 text-slate-300">{formatCurrency(row.market_cap, 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TopMoversTable;
