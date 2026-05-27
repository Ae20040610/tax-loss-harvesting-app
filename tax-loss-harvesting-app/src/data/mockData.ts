export const capitalGains = {
  capitalGains: {
    stcg: {
      profits: 1540,
      losses: 743,
    },
    ltcg: {
      profits: 1200,
      losses: 650,
    },
  },
}

// Assets bought at higher prices, now in loss — ideal for tax-loss harvesting
export const holdings = [
  {
    coin: 'ETH',
    coinName: 'Ethereum',
    logo: 'https://coin-images.coingecko.com/coins/images/279/large/ethereum.png',
    currentPrice: 2531.06,
    totalHolding: 20028.05,
    averageBuyPrice: 3367.78,
    stcg: {
      balance: 20028.05,
      gain: -16760000, // bought at $3,367 now at $2,531 → big short-term loss
    },
    ltcg: {
      balance: 0,
      gain: 0,
    },
  },
  {
    coin: 'SOL',
    coinName: 'Solana',
    logo: 'https://cryptologos.cc/logos/solana-sol-logo.png',
    currentPrice: 174.37,
    totalHolding: 20277.78,
    averageBuyPrice: 192.15,
    stcg: {
      balance: 20277.78,
      gain: -360410, // bought at $192 now at $174 → short-term loss
    },
    ltcg: {
      balance: 0,
      gain: 0,
    },
  },
  {
    coin: 'BNB',
    coinName: 'BNB',
    logo: 'https://cryptologos.cc/logos/bnb-bnb-logo.png',
    currentPrice: 665.55,
    totalHolding: 7020.16,
    averageBuyPrice: 708.72,
    stcg: {
      balance: 7020.16,
      gain: -303050, // bought at $708 now at $665 → short-term loss
    },
    ltcg: {
      balance: 0,
      gain: 0,
    },
  },
  {
    coin: 'AAVE',
    coinName: 'Aave',
    logo: 'https://cryptologos.cc/logos/aave-aave-logo.png',
    currentPrice: 234.33,
    totalHolding: 2615.93,
    averageBuyPrice: 331.20,
    stcg: {
      balance: 2615.93,
      gain: -254220, // bought at $331 now at $234 → short-term loss
    },
    ltcg: {
      balance: 0,
      gain: 0,
    },
  },
]
