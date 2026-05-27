import { useState } from 'react'
import { formatCurrency } from '../../utils/formatters'

type SortKey = 'stcg' | 'ltcg'
type SortDir = 'asc' | 'desc' | null

export default function HoldingsTable({ holdings, selected, toggle, toggleAll }: any) {
  const allSelected = holdings.length > 0 && holdings.length === selected.length
  const [sortKey, setSortKey] = useState<SortKey | null>(null)
  const [sortDir, setSortDir] = useState<SortDir>(null)
  const [hoveredCol, setHoveredCol] = useState<SortKey | null>(null)

  const handleSort = (key: SortKey, dir: 'asc' | 'desc') => {
    setSortKey(key)
    setSortDir(dir)
  }

  const sortedHoldings = [...holdings].sort((a, b) => {
    if (!sortKey || !sortDir) return 0
    const aVal = a[sortKey].gain
    const bVal = b[sortKey].gain
    return sortDir === 'asc' ? aVal - bVal : bVal - aVal
  })

  const SortArrows = ({ col }: { col: SortKey }) => {
    const visible = hoveredCol === col || sortKey === col
    return (
      <span className={`inline-flex flex-col ml-1 gap-0 transition-opacity ${visible ? 'opacity-100' : 'opacity-0'}`}>
        <button
          onClick={() => handleSort(col, 'asc')}
          className={`leading-none text-[10px] ${sortKey === col && sortDir === 'asc' ? 'text-white' : 'text-gray-400'} hover:text-white`}
          title="Sort ascending"
        >▲</button>
        <button
          onClick={() => handleSort(col, 'desc')}
          className={`leading-none text-[10px] ${sortKey === col && sortDir === 'desc' ? 'text-white' : 'text-gray-400'} hover:text-white`}
          title="Sort descending"
        >▼</button>
      </span>
    )
  }

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-4">Holdings</h2>

      {/* ── Desktop table (hidden on mobile) ── */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-gray-700">
        <table className="w-full text-sm">
          <thead className="bg-[#0f1629] border-b border-gray-700">
            <tr className="text-gray-300">
              <th className="p-4 w-10">
                <input type="checkbox" checked={allSelected} onChange={toggleAll} className="w-4 h-4 accent-blue-500" />
              </th>
              <th className="p-4 text-left">Asset</th>
              <th className="p-4 text-right">
                <div>Holdings</div>
                <div className="text-xs text-gray-400 font-normal">Avg Buy Price</div>
              </th>
              <th className="p-4 text-right">Total Current Value</th>
              <th
                className="p-4 text-right cursor-pointer select-none"
                onMouseEnter={() => setHoveredCol('stcg')}
                onMouseLeave={() => setHoveredCol(null)}
              >
                <span className="inline-flex items-center justify-end">
                  <SortArrows col="stcg" />
                  <span className="ml-1">Short-term</span>
                </span>
              </th>
              <th
                className="p-4 text-right cursor-pointer select-none"
                onMouseEnter={() => setHoveredCol('ltcg')}
                onMouseLeave={() => setHoveredCol(null)}
              >
                <span className="inline-flex items-center justify-end">
                  <SortArrows col="ltcg" />
                  <span className="ml-1">Long-Term</span>
                </span>
              </th>
              <th className="p-4 text-right">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {sortedHoldings.map((item: any) => {
              const isSelected = selected.some((s: any) => s.coin === item.coin)
              const totalValue = item.currentPrice * item.totalHolding
              return (
                <tr key={item.coin} className={`border-t border-gray-800 ${isSelected ? 'bg-blue-900/20' : 'hover:bg-gray-800/30'}`}>
                  <td className="p-4">
                    <input type="checkbox" checked={isSelected} onChange={() => toggle(item)} className="w-4 h-4 accent-blue-500" />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={item.logo} alt={item.coin} className="w-8 h-8 rounded-full" />
                      <div>
                        <div className="font-semibold">{item.coinName}</div>
                        <div className="text-xs text-gray-400">{item.coin}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <div>{item.totalHolding} {item.coin}</div>
                    <div className="text-xs text-gray-400">{formatCurrency(item.averageBuyPrice)}/{item.coin}</div>
                  </td>
                  <td className="p-4 text-right">{formatCurrency(totalValue)}</td>
                  <td className="p-4 text-right">
                    <div className={item.stcg.gain < 0 ? 'text-red-400' : 'text-green-400'}>
                      {item.stcg.gain < 0 ? '-' : '+'}{formatCurrency(Math.abs(item.stcg.gain))}
                    </div>
                    <div className="text-xs text-gray-400">{item.stcg.balance} {item.coin}</div>
                  </td>
                  <td className="p-4 text-right">
                    <div className={item.ltcg.gain < 0 ? 'text-red-400' : 'text-green-400'}>
                      {item.ltcg.gain < 0 ? '-' : '+'}{formatCurrency(Math.abs(item.ltcg.gain))}
                    </div>
                    <div className="text-xs text-gray-400">{item.ltcg.balance} {item.coin}</div>
                  </td>
                  <td className="p-4 text-right text-gray-300">
                    {isSelected ? `${item.totalHolding} ${item.coin}` : '-'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* ── Mobile cards (hidden on desktop) ── */}
      <div className="md:hidden space-y-3">
        {/* Select all row */}
        <div className="flex items-center gap-3 px-1 pb-1 border-b border-gray-700">
          <input type="checkbox" checked={allSelected} onChange={toggleAll} className="w-4 h-4 accent-blue-500" />
          <span className="text-sm text-gray-400">Select all</span>
        </div>

        {sortedHoldings.map((item: any) => {
          const isSelected = selected.some((s: any) => s.coin === item.coin)
          const totalValue = item.currentPrice * item.totalHolding
          return (
            <div
              key={item.coin}
              className={`rounded-xl border border-gray-700 p-4 ${isSelected ? 'bg-blue-900/20 border-blue-700' : 'bg-[#0f1629]'}`}
            >
              {/* Top row: checkbox + asset info */}
              <div className="flex items-center gap-3 mb-3">
                <input type="checkbox" checked={isSelected} onChange={() => toggle(item)} className="w-4 h-4 accent-blue-500 shrink-0" />
                <img src={item.logo} alt={item.coin} className="w-9 h-9 rounded-full shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold">{item.coinName}</div>
                  <div className="text-xs text-gray-400">{item.coin}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold">{formatCurrency(totalValue)}</div>
                  <div className="text-xs text-gray-400">Current Value</div>
                </div>
              </div>

              {/* Details grid */}
              <div className="grid grid-cols-2 gap-2 text-sm border-t border-gray-700 pt-3">
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Holdings</div>
                  <div>{item.totalHolding} {item.coin}</div>
                  <div className="text-xs text-gray-400">{formatCurrency(item.averageBuyPrice)} avg</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400 mb-0.5">Amount to Sell</div>
                  <div className="text-gray-300">{isSelected ? `${item.totalHolding} ${item.coin}` : '-'}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Short-term</div>
                  <div className={item.stcg.gain < 0 ? 'text-red-400' : 'text-green-400'}>
                    {item.stcg.gain < 0 ? '-' : '+'}{formatCurrency(Math.abs(item.stcg.gain))}
                  </div>
                  <div className="text-xs text-gray-400">{item.stcg.balance} {item.coin}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400 mb-0.5">Long-term</div>
                  <div className={item.ltcg.gain < 0 ? 'text-red-400' : 'text-green-400'}>
                    {item.ltcg.gain < 0 ? '-' : '+'}{formatCurrency(Math.abs(item.ltcg.gain))}
                  </div>
                  <div className="text-xs text-gray-400">{item.ltcg.balance} {item.coin}</div>
                </div>
              </div>
            </div>
          )
        })}

        {/* Mobile sort controls */}
        <div className="flex gap-3 pt-1">
          <span className="text-xs text-gray-400 self-center">Sort by:</span>
          {(['stcg', 'ltcg'] as SortKey[]).map((key) => (
            <div key={key} className="flex gap-1">
              <span className="text-xs text-gray-300">{key === 'stcg' ? 'Short-term' : 'Long-term'}</span>
              <button onClick={() => handleSort(key, 'asc')} className={`text-[10px] ${sortKey === key && sortDir === 'asc' ? 'text-white' : 'text-gray-500'}`}>▲</button>
              <button onClick={() => handleSort(key, 'desc')} className={`text-[10px] ${sortKey === key && sortDir === 'desc' ? 'text-white' : 'text-gray-500'}`}>▼</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
