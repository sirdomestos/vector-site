import { useEffect, useRef, useState } from 'react'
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

export default function Hero({ onRequest }) {
  const track = useRef(null)
  const [active, setActive] = useState(0)

  const [touching, setTouching] = useState(false)

  // Автопрокрутка на мобильной версии. Отсчёт начинается заново после каждого листания,
  // а пока палец на фото — стоит.
  useEffect(() => {
    if (touching) return
    const mobile = window.matchMedia('(max-width: 900px)')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer = setTimeout(function next() {
      if (mobile.matches && !still.matches && !document.hidden) goTo((active + 1) % cards.length)
      else timer = setTimeout(next, 4000)
    }, 4000)
    return () => clearTimeout(timer)
  }, [active, touching])

  const onScroll = () => {
    const el = track.current
    const max = el.scrollWidth - el.clientWidth
    if (max > 0) setActive(Math.round((el.scrollLeft / max) * (cards.length - 1)))
  }

  const goTo = (i) => {
    setActive(i)
    const card = track.current.children[i]
    track.current.scrollTo({ left: card.offsetLeft, behavior: 'smooth' })
  }

  return (
    <section className="container hero" id="catalog">
      <h1>Ремонт компьютерной<br /> техники в Симферополе</h1>
      <div
        className="hero__cards"
        ref={track}
        onScroll={onScroll}
        onTouchStart={() => setTouching(true)}
        onTouchEnd={() => setTouching(false)}
        onTouchCancel={() => setTouching(false)}
      >
        {cards.map((card) => (
          <figure key={card.title} onPointerEnter={appear} onPointerMove={follow}>
            <div className="hero__photo">
              <img src={card.img} alt={card.title} />
            </div>
            <figcaption>
              <span>{card.title}</span>
              {card.link ? (
                <a className="pill" href={card.link} target="_blank" rel="noreferrer">перейти в каталог</a>
              ) : (
                <button type="button" className="pill" onClick={() => onRequest(card.title)}>оставить заявку</button>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="dots">
        {cards.map((card, i) => (
          <button
            key={card.title}
            type="button"
            className={i === active ? 'is-active' : ''}
            onClick={() => goTo(i)}
            aria-label={card.title}
          />
        ))}
      </div>
    </section>
  )
}
