const API_BASE = 'https://api.coingecko.com/api/v3';

export const TRACKED_ASSETS = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin' },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum' },
  { id: 'solana', symbol: 'SOL', name: 'Solana' },
  { id: 'binancecoin', symbol: 'BNB', name: 'BNB' },
  { id: 'ripple', symbol: 'XRP', name: 'XRP' },
  { id: 'cardano', symbol: 'ADA', name: 'Cardano' },
];

async function requestJson(path, params = {}) {
  const url = new URL(`${API_BASE}${path}`);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.set(key, String(value));
    }
  });

  const response = await fetch(url.toString(), {
    headers: {
      accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`CoinGecko request failed with status ${response.status}.`);
  }

  return response.json();
}

export function fetchTrackedPrices() {
  return requestJson('/simple/price', {
    ids: TRACKED_ASSETS.map((asset) => asset.id).join(','),
    vs_currencies: 'usd',
    include_24hr_change: true,
    include_7d_change: true,
  });
}

export function fetchMarketChart(id, days) {
  return requestJson(`/coins/${id}/market_chart`, {
    vs_currency: 'usd',
    days,
    interval: 'hourly',
  });
}

export function fetchGlobalMarketData() {
  return requestJson('/global');
}

export function fetchTopMarkets(perPage = 100) {
  return requestJson('/coins/markets', {
    vs_currency: 'usd',
    order: 'market_cap_desc',
    per_page: perPage,
    page: 1,
    sparkline: false,
    price_change_percentage: '24h',
  });
}

export async function fetchFearGreedIndex() {
  try {
    const data = await requestJson('/indexes/fear_greed');
    const marketData = data?.data?.[0] ?? data?.data ?? data;

    if (!marketData) {
      return null;
    }

    return {
      value: Number(marketData.value ?? marketData.fear_greed_index ?? 0),
      updatedAt: marketData.update_time ?? marketData.updated_at ?? marketData.timestamp ?? '',
    };
  } catch (error) {
    return null;
  }
}
