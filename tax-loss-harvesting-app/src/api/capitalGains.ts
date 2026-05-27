import { capitalGains } from '../data/mockData'

export const fetchCapitalGains = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(capitalGains), 800)
  })
}