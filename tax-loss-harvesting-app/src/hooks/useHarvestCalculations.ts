import { useMemo } from 'react'

export const useHarvestCalculations = (baseData: any, selected: any[]) => {
  return useMemo(() => {
    const cloned = JSON.parse(JSON.stringify(baseData))

    selected.forEach((asset) => {
      if (asset.stcg.gain > 0) {
        cloned.capitalGains.stcg.profits += asset.stcg.gain
      } else {
        cloned.capitalGains.stcg.losses += Math.abs(asset.stcg.gain)
      }

      if (asset.ltcg.gain > 0) {
        cloned.capitalGains.ltcg.profits += asset.ltcg.gain
      } else {
        cloned.capitalGains.ltcg.losses += Math.abs(asset.ltcg.gain)
      }
    })

    return cloned
  }, [baseData, selected])
}