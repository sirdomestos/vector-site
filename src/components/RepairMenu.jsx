import { useState } from 'react'
import { company, priceList } from '../data.js'

export default function RepairMenu({ onClose }) {
  const [active, setActive] = useState(0)
  const [category, rows] = priceList[active]

  return (
    <div className="menu" id="repair-menu">
      <div className="menu__inner">
        <div className="menu__col menu__cats">
          <p className="menu__label">Ремонт техники</p>
          {priceList.map(([name], i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === active}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              onClick={() => setActive(i)}
            >
              {name}
            </button>
          ))}
        </div>

        {/* key перезапускает анимацию при смене категории */}
        <div className="menu__col menu__prices" key={category}>
          <p className="menu__label">Цены: {category.toLowerCase()}</p>
          <dl>
            {rows.map(([title, price]) => (
              <div key={title}><dt>{title}</dt><dd>{price}</dd></div>
            ))}
          </dl>
        </div>

        <div className="menu__col menu__links">
          <p className="menu__label">Ещё</p>
          <a href="#services" onClick={onClose}>Все услуги и цены</a>
          <a href="#repair" onClick={onClose}>Рассчитать ремонт iPhone</a>
          <a href={company.warranty} target="_blank" rel="noreferrer">Условия гарантии</a>
          <a href="#contacts" onClick={onClose}>Контакты</a>
          <p className="menu__note">
            * Диагностика бесплатна при условии ремонта и подписки на группу ВКонтакте. Цены ознакомительные, не
            являются офертой.
          </p>
        </div>
      </div>
    </div>
  )
}
