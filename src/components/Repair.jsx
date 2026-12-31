import { useEffect, useRef, useState } from 'react'
import { categories, devices, getOptions, formatPrice, DEFAULT_DEVICE } from '../data.js'
import DevicePicker from './DevicePicker.jsx'
import Icon from './Icons.jsx'
import Odometer from './Odometer.jsx'
import Budget from './Budget.jsx'

// Постепенный блюр складывается из четырёх слоёв с разными масками
const Fade = ({ side }) => (
  <div className={`fade fade--${side}`} aria-hidden="true">
    <i /><i /><i /><i />
  </div>
)

// Подсказка идёт под курсором; на касаниях стоит на месте (см. стили)
const moveHint = (e) => {
  if (e.pointerType !== 'mouse') return
  const hint = e.currentTarget.querySelector('.stage__hint')
  const box = e.currentTarget.getBoundingClientRect()
  const half = hint.offsetWidth / 2
  const x = Math.min(Math.max(e.clientX - box.left, half), box.width - half)
  hint.style.translate = `${x - half}px ${e.clientY - box.top + 22}px`
}

export default function Repair({ onCheckout }) {
  const [{ modelIndex, prevIndex }, setView] = useState({ modelIndex: DEFAULT_DEVICE, prevIndex: DEFAULT_DEVICE })
  const [picking, setPicking] = useState(false)
  const [tapped, setTapped] = useState(false)
  if (picking && !tapped) setTapped(true)
  const [openId, setOpenId] = useState(null) // открыт только один пункт
  const [selected, setSelected] = useState({}) // { serviceId: qualityId }
  const [edges, setEdges] = useState({ top: true, bottom: false })
  const list = useRef(null)

  const model = devices[modelIndex]
  const category = categories.find((c) => c.id === model.category)
  const { services } = category
  // Вариантов, которых нет у текущей модели, в выборе не остаётся
  const chosen = services.flatMap((service) => {
    const picked = selected[service.id]
    if (!picked) return []
    const options = getOptions(model, service)
    // Нет цены у модели — выбранная работа остаётся в заказе как «по запросу»
    const option = options[0].price === null ? options[0] : options.find((o) => o.id === picked)
    return option ? [{ service, option }] : []
  })
  const total = chosen.reduce((sum, { option }) => sum + (option.price ?? 0), 0)
  const unknown = chosen.some(({ option }) => option.price === null)
  const from = chosen.some(({ option }) => option.from)
  const totalText = unknown && !total ? 'по запросу' : `${from ? 'от ' : ''}${formatPrice(total)}${unknown ? ' +' : ''}`

  const resetAll = () => {
    setSelected({})
    setOpenId(null)
    list.current.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Повторный клик по выбранному варианту снимает выбор
  const toggle = (serviceId, qualityId) =>
    setSelected((prev) => ({ ...prev, [serviceId]: prev[serviceId] === qualityId ? null : qualityId }))

  const pickModel = (i) => {
    if (i !== modelIndex) setView({ modelIndex: i, prevIndex: modelIndex })
    setPicking(false)
    // Другой вид техники — другой список работ, выбор начинается заново
    if (devices[i].category !== model.category) {
      setSelected({})
      setOpenId(null)
    }
  }

  // Размываем только тот край списка, за которым ещё есть пункты
  const updateEdges = () => {
    const el = list.current
    const top = el.scrollTop < 2
    const bottom = el.scrollTop + el.clientHeight > el.scrollHeight - 2
    setEdges((prev) => (prev.top === top && prev.bottom === bottom ? prev : { top, bottom }))
  }

  useEffect(() => {
    list.current.scrollTop = 0
    updateEdges()
  }, [category.id])

  const scrollMore = () => {
    const el = list.current
    el.scrollTo({ top: edges.bottom ? 0 : el.scrollTop + el.clientHeight * 0.7, behavior: 'smooth' })
  }

  // После раскрытия подтягиваем пункт, чтобы варианты не остались за краем списка
  const reveal = (e) => {
    if (e.propertyName !== 'grid-template-rows') return
    const item = e.currentTarget.parentElement
    if (item.classList.contains('item--open')) {
      const el = list.current
      const FADE = 48 // высота размытого края, как в .list--fade-*
      const lowest = item.offsetTop + item.offsetHeight + FADE - el.clientHeight
      const highest = item.offsetTop - FADE
      const top = Math.min(Math.max(el.scrollTop, lowest), Math.max(highest, 0))
      el.scrollTo({ top, behavior: 'smooth' })
    }
    updateEdges()
  }

  const checkout = () => {
    const lines = chosen.map(({ service, option }) =>
      option.price === null
        ? `${service.title} — цена по запросу`
        : `${service.title} — ${option.label}: ${option.from ? 'от ' : ''}${formatPrice(option.price)}`,
    )
    onCheckout([model.name, ...lines, `Итого: ${totalText}`].join('\n'))
  }

  // Подбор по бюджету нужен только там, где есть выбор запчастей
  const hasTiers = services.some((s) => getOptions(model, s).length > 1)

  const renderItem = (service) => {
    const open = openId === service.id
    const picked = chosen.find((c) => c.service.id === service.id)
    return (
      <div key={service.id} className={`item${open ? ' item--open' : ''}${picked ? ' item--picked' : ''}`}>
        <button
          type="button"
          className="item__head"
          aria-expanded={open}
          onClick={() => setOpenId(open ? null : service.id)}
        >
          <Icon name={service.icon} />
          <span className="item__title">{service.title}</span>
          {picked && <span className="item__price">{picked.option.from && 'от '}{formatPrice(picked.option.price)}</span>}
          <Icon name="chevron" className="item__chevron" />
        </button>
        <div className="collapse" inert={!open} onTransitionEnd={reveal}>
          <ul>
            {getOptions(model, service).map((q) => (
              <li key={q.id}>
                <button
                  type="button"
                  title={q.label}
                  aria-pressed={chosen.some((c) => c.service.id === service.id && c.option.id === q.id)}
                  onClick={() => toggle(service.id, q.id)}
                >
                  <span>{q.short}</span>
                  {q.price !== null && <span>{q.from && 'от '}{formatPrice(q.price)}</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  return (
    <section className="container repair" id="repair">
      <h2>Починим {category.heading}?</h2>
      <div className="repair__grid">
        <div className="device">
          <div
            className="stage"
            role="button"
            tabIndex={0}
            aria-label={`Выберите устройство, сейчас ${model.name}`}
            onClick={() => setPicking(true)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return
              e.preventDefault()
              setPicking(true)
            }}
            onPointerEnter={moveHint}
            onPointerMove={moveHint}
          >
          <div className="carousel">
            <div className="carousel__track">
              {/* Двигаются только прежняя и новая модель: промежуточные не пролистываются */}
              {devices.map((d, i) => (
                <div
                  className={`carousel__slide${i === modelIndex || i === prevIndex ? ' carousel__slide--moving' : ''}`}
                  style={{ transform: `translateX(${Math.sign(i - modelIndex) * 100}%)` }}
                  key={d.name}
                  aria-hidden={i !== modelIndex}
                >
                  <img src={d.image ?? categories.find((c) => c.id === d.category).image} alt={d.name} />
                </div>
              ))}
            </div>
          </div>
          <Fade side="bottom" />
          {/* Старая цифра улетает вниз, новая влетает снизу */}
          <div className="numbers" aria-hidden="true">
            {prevIndex !== modelIndex && (
              <span key={`out-${prevIndex}-${modelIndex}`} className="numbers__out">{devices[prevIndex].big}</span>
            )}
            <span key={`in-${modelIndex}`} className={prevIndex !== modelIndex ? 'numbers__in' : ''}>{model.big}</span>
          </div>
            <span className="stage__hint" aria-hidden="true">Выберите устройство</span>
            {!tapped && (
              <span className="tap" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="#fff" stroke="#111" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11.5V4.5a1.5 1.5 0 0 1 3 0V10a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v.8a1.4 1.4 0 0 1 2.8.2v3.5c0 3.6-2.5 6.5-6.3 6.5h-1.3c-2 0-3.300-.8-4.500-2.400L4.6 14.800a1.6 1.6 0 0 1 2.4-2.1l2 1.8z" />
                </svg>
              </span>
            )}
          </div>
          <button type="button" className="device__name" tabIndex={-1} onClick={() => setPicking(true)}>
            {model.name}
            <span className="device__change"> · сменить <Icon name="chevron" /></span>
          </button>
        </div>

        <div className={hasTiers ? 'has-budget' : undefined}>
          {hasTiers && (
            <>
              <p className="budget__label">
                {chosen.length ? 'Подбор запчастей по бюджету' : 'Отметьте работы — подберём запчасти по бюджету'}
              </p>
              <Budget model={model} chosen={chosen} onApply={(picks) => setSelected((prev) => ({ ...prev, ...picks }))} />
            </>
          )}
          <div
            ref={list}
            className={`list${edges.top ? '' : ' list--fade-top'}${edges.bottom ? '' : ' list--fade-bottom'}`}
            onScroll={updateEdges}
          >
            {services.map(renderItem)}
          </div>
          <div className="list__actions">
            <button
              type="button"
              className="repair__more"
              style={{ visibility: edges.top && edges.bottom ? 'hidden' : 'visible' }}
              onClick={scrollMore}
            >
              {edges.bottom ? 'наверх' : 'еще'} <span className="arrow-down">{edges.bottom ? '↑' : '↓'}</span>
            </button>
            <button type="button" className="reset" disabled={!chosen.length} onClick={resetAll}>
              сбросить
            </button>
          </div>

          <div className="checkout">
            <div className="total">
              <span>Предварительная<br />сумма:</span>
              <output><Odometer text={totalText} /></output>
            </div>
            <button type="button" className="pill" disabled={!chosen.length} onClick={checkout}>к оплате</button>
          </div>
          <p className="disclaimer">
            Цена ремонта указана приблизительно для ознакомительной цели, не является договором оферты, стоимость
            ремонта может измениться в связи с новой закупкой комплектующих и изменением цен у поставщиков. Для
            получения более точной стоимости оставьте вашу заявку на ремонт, с вами свяжется менеджер и уточнит все
            детали!
          </p>
        </div>
      </div>

      {picking && <DevicePicker current={modelIndex} onPick={pickModel} onClose={() => setPicking(false)} />}
    </section>
  )
}
