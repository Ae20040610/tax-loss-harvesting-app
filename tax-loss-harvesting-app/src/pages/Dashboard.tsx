import { useEffect, useState } from 'react'
import { fetchHoldings } from '../api/holdings'
import { fetchCapitalGains } from '../api/capitalGains'
import Loader from '../components/common/Loader'
import GainCard from '../components/cards/GainCard'
import HoldingsTable from '../components/table/HoldingsTable'
import { useHarvestCalculations } from '../hooks/useHarvestCalculations'

export default function Dashboard() {
  const [holdings, setHoldings] = useState<any[]>([])
  const [capitalGains, setCapitalGains] = useState<any>(null)
  const [selected, setSelected] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([fetchHoldings(), fetchCapitalGains()]).then(([h, g]) => {
      setHoldings(h as any[])
      setCapitalGains(g)
      setLoading(false)
    })
  }, [])

  const harvestedData = useHarvestCalculations(capitalGains, selected)

  const toggle = (item: any) => {
    const exists = selected.find((s) => s.coin === item.coin)
    if (exists) {
      setSelected(selected.filter((s) => s.coin !== item.coin))
    } else {
      setSelected([...selected, item])
    }
  }

  const toggleAll = () => {
    if (selected.length === holdings.length) {
      setSelected([])
    } else {
      setSelected(holdings)
    }
  }

  if (loading || !capitalGains) return <Loader />

  const preRealised =
    (capitalGains.capitalGains.stcg.profits - capitalGains.capitalGains.stcg.losses) +
    (capitalGains.capitalGains.ltcg.profits - capitalGains.capitalGains.ltcg.losses)

  const afterRealised =
    (harvestedData.capitalGains.stcg.profits - harvestedData.capitalGains.stcg.losses) +
    (harvestedData.capitalGains.ltcg.profits - harvestedData.capitalGains.ltcg.losses)

  // How much taxable gains are reduced by selecting assets
  const reduction = selected.length > 0 ? preRealised - afterRealised : null

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold">Tax Harvesting</h1>
      </div>



      {/* Gain Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <GainCard title="Pre Harvesting" data={capitalGains} dark />
        <GainCard title="After Harvesting" data={harvestedData} reduction={reduction} />
      </div>

      {/* Holdings Table */}
      <HoldingsTable
        holdings={holdings}
        selected={selected}
        toggle={toggle}
        toggleAll={toggleAll}
      />
    </div>
  )
}
