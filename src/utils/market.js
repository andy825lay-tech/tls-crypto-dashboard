export function calculateRsi(prices = [], period = 14) {
  if (prices.length <= period) {
    return null;
  }

  let gains = 0;
  let losses = 0;

  for (let index = 1; index <= period; index += 1) {
    const change = prices[index] - prices[index - 1];
    if (change >= 0) {
      gains += change;
    } else {
      losses -= change;
    }
  }

  let averageGain = gains / period;
  let averageLoss = losses / period;

  for (let index = period + 1; index < prices.length; index += 1) {
    const change = prices[index] - prices[index - 1];
    const gain = change > 0 ? change : 0;
    const loss = change < 0 ? -change : 0;

    averageGain = (averageGain * (period - 1) + gain) / period;
    averageLoss = (averageLoss * (period - 1) + loss) / period;
  }

  if (averageLoss === 0) {
    return 100;
  }

  const rs = averageGain / averageLoss;
  return 100 - 100 / (1 + rs);
}

export function buildTopMovers(markets = []) {
  const ranked = [...markets]
    .filter((coin) => typeof coin.price_change_percentage_24h === 'number')
    .sort((left, right) => right.price_change_percentage_24h - left.price_change_percentage_24h);

  const gainers = ranked.slice(0, 5).map((coin) => ({ ...coin, direction: 'Gainer' }));
  const losers = ranked
    .slice(-5)
    .reverse()
    .map((coin) => ({ ...coin, direction: 'Loser' }));

  return [...gainers, ...losers];
}

export function summarizeMarketSnapshot(globalData, rsi) {
  const data = globalData?.data ?? {};
  return {
    rsi,
    btcDominance: data.market_cap_percentage?.btc ?? null,
    totalMarketCap: data.total_market_cap?.usd ?? null,
    volume24h: data.total_volume?.usd ?? null,
  };
}

export function getMarketSentimentLabel(value) {
  if (value >= 75) return 'Extreme Greed';
  if (value >= 55) return 'Greed';
  if (value >= 45) return 'Neutral';
  if (value >= 25) return 'Fear';
  return 'Extreme Fear';
}
