import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { formatCompactDateTime, formatCurrency } from '../utils/formatters';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

function buildChartData(points = []) {
  return {
    labels: points.map((point) => formatCompactDateTime(point[0])),
    datasets: [
      {
        label: 'BTC Price',
        data: points.map((point) => point[1]),
        fill: true,
        borderColor: '#00f5a0',
        backgroundColor: 'rgba(0, 245, 160, 0.14)',
        pointRadius: 0,
        borderWidth: 2.5,
        tension: 0.28,
      },
    ],
  };
}

const options = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    intersect: false,
    mode: 'index',
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      callbacks: {
        label(context) {
          return ` ${formatCurrency(context.raw)}`;
        },
      },
      backgroundColor: 'rgba(4, 10, 16, 0.95)',
      borderColor: 'rgba(62, 231, 255, 0.24)',
      borderWidth: 1,
      titleColor: '#ffffff',
      bodyColor: '#d7e4f6',
    },
  },
  scales: {
    x: {
      ticks: {
        color: '#7f93b2',
        maxTicksLimit: 6,
      },
      grid: {
        color: 'rgba(127, 147, 178, 0.08)',
      },
    },
    y: {
      ticks: {
        color: '#7f93b2',
        callback(value) {
          return formatCurrency(value);
        },
      },
      grid: {
        color: 'rgba(127, 147, 178, 0.08)',
      },
    },
  },
};

function MarketChartPanel({ loading, data, title }) {
  return (
    <section className="glass-panel shadow-neon rounded-3xl p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <p className="text-sm text-slate-400">CoinGecko market chart feed, sampled over the last 7 days</p>
      </div>

      <div className="h-[340px]">
        {loading ? (
          <div className="flex h-full animate-pulse items-center justify-center rounded-3xl bg-slate-900/50">
            <div className="h-48 w-full max-w-xl rounded-3xl bg-slate-700/40" />
          </div>
        ) : (
          <Line data={buildChartData(data)} options={options} />
        )}
      </div>
    </section>
  );
}

export default MarketChartPanel;
