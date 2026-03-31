import { useEffect, useState } from 'react';
import { formatDateTime } from '../utils/formatters';

function DashboardHeader({ lastUpdated, refreshing, marketSummary }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, []);

  return (
    <header className="glass-panel shadow-neon rounded-3xl px-5 py-6 sm:px-7">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="status-dot h-3 w-3 rounded-full bg-bull text-bull" />
            <span className="text-xs uppercase tracking-[0.35em] text-cyan/80">
              Taiwan Market Clock
            </span>
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              TLS 星群加密情報中心
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">{marketSummary}</p>
          </div>
        </div>

        <div className="grid gap-4 text-sm sm:min-w-80">
          <div className="rounded-2xl border border-cyan/10 bg-slate-950/35 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Current Time</p>
            <p className="mt-2 text-lg font-medium text-cyan">{formatDateTime(now)}</p>
          </div>
          <div className="rounded-2xl border border-cyan/10 bg-slate-950/35 px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs uppercase tracking-[0.25em] text-slate-400">Sync</span>
              <span
                className={`text-xs font-medium ${
                  refreshing ? 'text-amber' : 'text-bull'
                }`}
              >
                {refreshing ? 'Refreshing...' : 'Live every 60s'}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-200">
              {lastUpdated ? `Last update ${formatDateTime(lastUpdated)}` : 'Waiting for first market snapshot'}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
