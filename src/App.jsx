import { useEffect, useMemo, useState } from 'react';
import DashboardHeader from './components/DashboardHeader';
import ErrorBanner from './components/ErrorBanner';
import FearGreedCard from './components/FearGreedCard';
import MarketChartPanel from './components/MarketChartPanel';
import PriceCardGrid from './components/PriceCardGrid';
import SectionPanel from './components/SectionPanel';
import TechnicalIndicators from './components/TechnicalIndicators';
import TopMoversTable from './components/TopMoversTable';
import {
  fetchFearGreedIndex,
  fetchGlobalMarketData,
  fetchMarketChart,
  fetchTopMarkets,
  fetchTrackedPrices,
} from './services/coingecko';
import {
  calculateRsi,
  buildTopMovers,
  getMarketSentimentLabel,
  summarizeMarketSnapshot,
} from './utils/market';
import { formatDateTime } from './utils/formatters';

const REFRESH_INTERVAL_MS = 60_000;

function App() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    let active = true;

    const loadDashboard = async (isRefresh = false) => {
      if (!active) {
        return;
      }

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      try {
        const [trackedPrices, marketChart, globalData, topMarkets, fearGreed] =
          await Promise.all([
            fetchTrackedPrices(),
            fetchMarketChart('bitcoin', 7),
            fetchGlobalMarketData(),
            fetchTopMarkets(100),
            fetchFearGreedIndex(),
          ]);

        if (!active) {
          return;
        }

        const chartPoints = marketChart.prices ?? [];
        const latestRsi = calculateRsi(chartPoints.map((point) => point[1]), 14);

        setDashboardData({
          trackedPrices,
          marketChart: chartPoints,
          globalData,
          topMovers: buildTopMovers(topMarkets),
          fearGreed: fearGreed
            ? {
                ...fearGreed,
                label: getMarketSentimentLabel(fearGreed.value),
                updatedAt: fearGreed.updatedAt ? formatDateTime(fearGreed.updatedAt) : '',
              }
            : null,
          technicalIndicators: summarizeMarketSnapshot(globalData, latestRsi),
        });
        setLastUpdated(new Date());
        setError('');
      } catch (requestError) {
        if (!active) {
          return;
        }

        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Unable to load cryptocurrency market data.'
        );
      } finally {
        if (!active) {
          return;
        }

        setLoading(false);
        setRefreshing(false);
      }
    };

    loadDashboard(false);

    const intervalId = window.setInterval(() => {
      loadDashboard(true);
    }, REFRESH_INTERVAL_MS);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  const marketSummary = useMemo(() => {
    if (!dashboardData?.globalData) {
      return 'Loading global crypto market structure...';
    }

    const global = dashboardData.globalData.data;
    const btcDominance = global.market_cap_percentage?.btc ?? 0;
    const activeCryptos = global.active_cryptocurrencies ?? 0;

    return `${activeCryptos.toLocaleString('en-US')} assets tracked, BTC dominance ${btcDominance.toFixed(
      1
    )}%`;
  }, [dashboardData]);

  return (
    <div className="relative min-h-screen overflow-hidden text-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-grid grid-overlay opacity-20" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-cyan/10 to-transparent" />

      <main className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <DashboardHeader
          lastUpdated={lastUpdated}
          refreshing={refreshing}
          marketSummary={marketSummary}
        />

        {error ? <ErrorBanner message={error} /> : null}

        <PriceCardGrid prices={dashboardData?.trackedPrices} loading={loading} />

        <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <MarketChartPanel
            loading={loading}
            data={dashboardData?.marketChart}
            title="BTC 7-Day Market Overview"
          />
          <FearGreedCard loading={loading} data={dashboardData?.fearGreed} />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <SectionPanel
            title="Top Gainers / Losers"
            subtitle="Top 10 by 24h price performance across leading tracked markets"
          >
            <TopMoversTable loading={loading} rows={dashboardData?.topMovers} />
          </SectionPanel>

          <SectionPanel
            title="Technical Indicators"
            subtitle="Momentum and market breadth derived from live CoinGecko data"
          >
            <TechnicalIndicators
              loading={loading}
              indicators={dashboardData?.technicalIndicators}
            />
          </SectionPanel>
        </section>
      </main>
    </div>
  );
}

export default App;
