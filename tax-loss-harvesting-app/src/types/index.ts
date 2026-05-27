export interface Gain {
  balance: number
  gain: number
}

export interface Holding {
  coin: string
  coinName: string
  logo: string
  currentPrice: number
  totalHolding: number
  averageBuyPrice: number
  stcg: Gain
  ltcg: Gain
}

export interface CapitalGainData {
  capitalGains: {
    stcg: {
      profits: number
      losses: number
    }
    ltcg: {
      profits: number
      losses: number
    }
  }
}