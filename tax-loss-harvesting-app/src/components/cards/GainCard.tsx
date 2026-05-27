import { formatCurrency } from '../../utils/formatters'

export default function GainCard({ title, data, dark, reduction }: any) {
  const stcgProfits = data.capitalGains.stcg.profits
  const stcgLosses = data.capitalGains.stcg.losses
  const ltcgProfits = data.capitalGains.ltcg.profits
  const ltcgLosses = data.capitalGains.ltcg.losses

  const stcgNet = stcgProfits - stcgLosses
  const ltcgNet = ltcgProfits - ltcgLosses
  const realised = stcgNet + ltcgNet

  return (
    <div className={`p-4 sm:p-6 rounded-2xl ${dark ? 'bg-[#0f1629]' : 'bg-blue-600'} w-full border ${dark ? 'border-gray-700' : 'border-blue-500'}`}>
      <h2 className="text-xl font-bold mb-4">{title}</h2>

      <table className="w-full text-sm mb-4">
        <thead>
          <tr className="text-gray-300">
            <th className="text-left pb-2 font-normal"></th>
            <th className="text-right pb-2 font-normal">Short-term</th>
            <th className="text-right pb-2 font-normal">Long-term</th>
          </tr>
        </thead>
        <tbody className="space-y-2">
          <tr>
            <td className="py-1 text-gray-300">Profits</td>
            <td className="py-1 text-right">{formatCurrency(stcgProfits)}</td>
            <td className="py-1 text-right">{formatCurrency(ltcgProfits)}</td>
          </tr>
          <tr>
            <td className="py-1 text-gray-300">Losses</td>
            <td className="py-1 text-right text-red-400">-{formatCurrency(stcgLosses)}</td>
            <td className="py-1 text-right text-red-400">-{formatCurrency(ltcgLosses)}</td>
          </tr>
          <tr>
            <td className="py-1 text-gray-300">Net Capital Gains</td>
            <td className={`py-1 text-right font-semibold ${stcgNet < 0 ? 'text-red-400' : ''}`}>
              {stcgNet < 0 ? '-' : ''}{formatCurrency(Math.abs(stcgNet))}
            </td>
            <td className={`py-1 text-right font-semibold ${ltcgNet < 0 ? 'text-red-400' : ''}`}>
              {ltcgNet < 0 ? '-' : ''}{formatCurrency(Math.abs(ltcgNet))}
            </td>
          </tr>
        </tbody>
      </table>

      <div className={`border-t ${dark ? 'border-gray-700' : 'border-blue-400'} pt-4 flex items-center justify-between gap-2`}>
        <span className="font-bold text-sm sm:text-base">
          {dark ? 'Realised Capital Gains:' : 'Effective Capital Gains:'}
        </span>
        <span className={`font-bold text-xl sm:text-2xl ${realised < 0 ? 'text-white' : ''}`}>
          {realised < 0 ? '- ' : ''}{formatCurrency(Math.abs(realised))}
        </span>
      </div>

      {!dark && reduction != null && reduction !== 0 && (
        <div className="mt-3 flex items-center gap-2 text-sm font-semibold">
          <span>{reduction > 0 ? '🎉' : '⚠️'}</span>
          <span>
            {reduction > 0
              ? `Your taxable capital gains are reduced by: ${formatCurrency(reduction)}`
              : `Your taxable capital gains increased by: ${formatCurrency(Math.abs(reduction))}`}
          </span>
        </div>
      )}
    </div>
  )
}
