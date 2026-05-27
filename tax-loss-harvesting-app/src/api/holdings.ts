import { holdings } from '../data/mockData'

export const fetchHoldings = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(holdings), 800)
  })
}