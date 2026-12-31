import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import repair from '../images/pic1.png'
import admin from '../images/pic2.png'
import sales from '../images/pic3.png'

const cards = [
  { img: repair, title: 'Ремонт техники' },
  { img: admin, title: 'Системное администрирование' },
  { img: sales, title: 'Продажа техники', link: 'https://shop.sc-vector.com/catalog' },
]

// Кнопка идёт за курсором по фото; на касаниях остаётся на месте
const follow = (e) => {
  if (e.pointerType !== 'mouse') return
  const figure = e.currentTarget
  const button = figure.querySelector('.pill')
  const box = figure.getBoundingClientRect()
  const halfW = button.offsetWidth / 2
  const halfH = button.offsetHeight / 2
  // Не даём кнопке выйти за края фото
  const x = Math.min(Math.max(e.clientX - box.left, halfW), box.width - halfW)
  const y = Math.min(Math.max(e.clientY - box.top, halfH), box.height - halfH)
  button.style.translate = `${x - button.offsetLeft - halfW}px ${y - button.offsetTop - halfH}px`
}

// При заходе на фото кнопка сразу появляется под курсором, а не выезжает из центра
const appear = (e) => {
  const button = e.currentTarget.querySelector('.pill')
  button.style.transition = 'none'
  follow(e)
  button.getBoundingClientRect() // применяем позицию до возврата анимации
  button.style.transition = ''
}

const COUNT = cards.length
const PAUSE = 4000
const phone = window.matchMedia('(max-width: 900px)')
const still = window.matchMedia('(prefers-reduced-motion: reduce)')

const subscribe = (notify) => {
  phone.addEventListener('change', notify)
  return () => phone.removeEventListener('change', notify)
}

// На телефоне при нажатии стрелка «улетает» вправо и возвращается
const fire = (e) => {
  if (!phone.matches || still.matches) return false
  e.currentTarget.classList.add('is-fired')
  return true
}
const rest = (e) => e.currentTarget.classList.remove('is-fired')

export default function Hero({ onRequest }) {
  const track = useRef(null)
  const settle = useRef(0)
  const touching = useRef(false)
  const [active, setActive] = useState(0)
  const [held, setHeld] = useState(false)
  const mobile = useSyncExternalStore(subscribe, () => phone.matches)

  // Карусель по кругу: на телефоне по краям стоят копии последнего и первого слайда
  // Форму открываем чуть позже, чтобы анимацию стрелки было видно
  const pending = useRef(0)
  const request = (e, title) => {
    clearTimeout(pending.current)
    if (fire(e)) pending.current = setTimeout(() => onRequest(title), 400)
    else onRequest(title)
  }
  useEffect(() => () => clearTimeout(pending.current), [])

  const offset = mobile ? 1 : 0
  const slides = mobile ? [cards[COUNT - 1], ...cards, cards[0]] : cards

  const moveTo = (index, behavior = 'smooth') => {
    const el = track.current
    el.scrollTo({ left: index * el.clientWidth, behavior })
  }
  const position = () => Math.round(track.current.scrollLeft / track.current.clientWidth)

  // Встали на копию — незаметно переносимся на настоящий слайд
  const normalize = () => {
    if (!phone.matches || touching.current) return
    const index = position()
    if (index === 0) moveTo(COUNT, 'instant')
    else if (index === COUNT + 1) moveTo(1, 'instant')
  }

  useLayoutEffect(() => {
    moveTo(mobile ? 1 : 0, 'instant')
    setActive(0)
  }, [mobile])

  // Поворот телефона меняет ширину слайда — остаёмся на том же
  useEffect(() => {
    const realign = () => phone.matches && moveTo(active + 1, 'instant')
    window.addEventListener('resize', realign)
    return () => window.removeEventListener('resize', realign)
  }, [active])

  // Автопрокрутка. Отсчёт начинается заново после каждого листания, а пока палец на фото — стоит.
  useEffect(() => {
    if (!mobile || held) return
    let timer = setTimeout(function next() {
      if (!still.matches && !document.hidden) moveTo(position() + 1)
      timer = setTimeout(next, PAUSE)
    }, PAUSE)
    return () => clearTimeout(timer)
  }, [mobile, held, active])

  useEffect(() => () => clearTimeout(settle.current), [])

  const onScroll = () => {
    if (!mobile) return
    setActive((position() - offset + COUNT) % COUNT)
    clearTimeout(settle.current)
    settle.current = setTimeout(normalize, 120)
  }

  const hold = (value) => {
    touching.current = value
    setHeld(value)
    if (!value) {
      clearTimeout(settle.current)
      settle.current = setTimeout(normalize, 120)
    }
  }

  return (
    <section className="container hero" id="catalog">
      <h1>Ремонт компьютерной<br /> техники в Симферополе</h1>
      <div
        className="hero__cards"
        ref={track}
        onScroll={onScroll}
        onTouchStart={() => hold(true)}
        onTouchEnd={() => hold(false)}
        onTouchCancel={() => hold(false)}
      >
        {slides.map((card, i) => {
          const copy = mobile && (i === 0 || i === COUNT + 1)
          return (
            <figure
              key={copy ? `copy-${i}` : card.title}
              aria-hidden={copy || undefined}
              onPointerEnter={appear}
              onPointerMove={follow}
            >
              <div className="hero__photo">
                <img src={card.img} alt={card.title} />
              </div>
              <figcaption>
                <span>{card.title}</span>
                {card.link ? (
                  <a className="pill" href={card.link} target="_blank" rel="noreferrer" onClick={fire} onAnimationEnd={rest}>перейти в каталог<span className="pill__arrow" aria-hidden="true">→</span></a>
                ) : (
                  <button type="button" className="pill" onClick={(e) => request(e, card.title)} onAnimationEnd={rest}>оставить заявку<span className="pill__arrow" aria-hidden="true">→</span></button>
                )}
              </figcaption>
            </figure>
          )
        })}
      </div>
      <div className="dots">
        {cards.map((card, i) => (
          <button
            key={card.title}
            type="button"
            className={i === active ? 'is-active' : ''}
            onClick={() => moveTo(i + offset)}
            aria-label={card.title}
          />
        ))}
      </div>
    </section>
  )
}
