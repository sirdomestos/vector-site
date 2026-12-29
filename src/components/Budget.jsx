import { formatPrice, getOptions } from '../data.js'

// Эконом — самый дешёвый вариант из имеющихся, остальные уровни — по классу запчастей
const byTier = (order) => (options) => order.map((id) => options.find((o) => o.id === id)).find(Boolean) ?? options[0]

const levels = [
  { id: 'eco', title: 'Эконом', pick: (options) => options.reduce((a, b) => (b.price < a.price ? b : a)) },
  { id: 'optimal', title: 'Оптимальный', pick: byTier(['near', 'premium', 'china']) },
  { id: 'premium', title: 'Премиум', pick: byTier(['premium', 'near', 'china']) },
]

export default function Budget({ model, chosen, onApply }) {
  const plans = levels.map((level) => {
    const items = chosen.map(({ service }) => ({ service, option: level.pick(getOptions(model, service)) }))
    return {
      ...level,
      items,
      total: items.reduce((sum, { option }) => sum + (option.price ?? 0), 0),
      active: items.length > 0 && items.every(({ option }, i) => option.id === chosen[i].option.id),
    }
  })

  return (
    <div className="budget" role="group" aria-label="Подбор запчастей по бюджету">
      {plans.map((plan) => (
        <button
          key={plan.id}
          type="button"
          aria-pressed={plan.active}
          disabled={!chosen.length}
          onClick={() => onApply(Object.fromEntries(plan.items.map((i) => [i.service.id, i.option.id])))}
        >
          <span>{plan.title}</span>
          <small>{plan.total ? formatPrice(plan.total) : '—'}</small>
        </button>
      ))}
    </div>
  )
}
