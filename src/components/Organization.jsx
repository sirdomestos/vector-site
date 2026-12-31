import { useLayoutEffect, useRef, useState } from 'react'
import Odometer from './Odometer.jsx'
import { benefits, contract, intro, orgServices, tariffs } from '../organization.js'

// Что появляется при прокрутке
const REVEAL = 'h1, h2, .org__note, .org__intro p, .org__benefits li, .org__services article, .org__contract, .org__group'

export default function Organization({ onRequest }) {
  const page = useRef(null)
  const [priceShown, setPriceShown] = useState(false)

  useLayoutEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          target.classList.add('is-in')
          if (target.classList.contains('org__contract')) setPriceShown(true)
          observer.unobserve(target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    for (const el of page.current.querySelectorAll(REVEAL)) {
      // Соседние карточки появляются по очереди
      el.style.setProperty('--delay', `${([...el.parentNode.children].indexOf(el) % 3) * 90}ms`)
      el.classList.add('reveal')
      observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <main className="container org" id="organization" ref={page}>
      <h1>Обслуживание организаций</h1>

      <div className="org__intro">
        {intro.map((text) => <p key={text}>{text}</p>)}
      </div>

      <section className="org__block">
        <h2>В ходе обслуживания (IT-аутсорсинг) вы получите</h2>
        <ul className="org__benefits">
          {benefits.map((text) => <li key={text}>{text}</li>)}
        </ul>
      </section>

      <section className="org__block">
        <h2>Что входит в абонентское обслуживание</h2>
        <div className="org__services">
          {orgServices.map((s) => (
            <article key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="org__block">
        <h2>Тарифный план на обслуживание</h2>
        <div className="org__contract">
          <div>
            <h3>{contract.title}</h3>
            <p className="org__price">
              <Odometer text={priceShown ? contract.price : contract.price.replace(/\d/g, '0')} />
            </p>
            <p>{contract.note}</p>
            <button type="button" className="pill" onClick={() => onRequest('Обслуживание организации по договору')}>
              оставить заявку
            </button>
          </div>
          <ul>
            {contract.free.map((name) => (
              <li key={name}><span>{name}</span><span>бесплатно</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="org__block">
        <h2>Тарифный план вне обслуживания</h2>
        <p className="org__note">* — входит в техническое обслуживание</p>
        {tariffs.map((group) => (
          <div key={group.title} className="org__group">
            <h3>{group.title}</h3>
            <ul>
              {group.rows.map(([name, price]) => (
                <li key={name}><span>{name}</span><span>{price}</span></li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  )
}
