import { useState } from 'react'
import { company, formatPrice, priceList } from '../data.js'
import Odometer from './Odometer.jsx'
import { telHref } from './Contacts.jsx'

// Как разложить строки общего прайса по понятным разделам. Сами цены берутся из priceList
const groups = {
  'Компьютеры': [
    ['Обслуживание и программы', ['Профилактика', 'Переустановка ПО', 'Антивирус']],
    ['Ремонт и замена деталей', ['Ремонт блока питания', 'Цепь питания материнской платы', 'Замена комплектующих, за шт.']],
  ],
  'Ноутбуки': [
    ['Чистка и обслуживание', ['Профилактика', 'Профилактика игрового', 'Игрового с жидким металлом', 'Система охлаждения', 'Разборка-сборка']],
    ['Экран и корпус', ['Замена матрицы', 'Крепление крышки матрицы']],
    ['Питание и разъёмы', ['Цепь питания', 'Разъём питания', 'Замена разъёмов питания', 'USB-разъём, за шт.']],
    ['Плата и комплектующие', ['Реболл чипа (без гарантии)', 'Замена чипа (без стоимости чипа)', 'Замена комплектующих']],
  ],
  'Телефоны': [
    ['Экран', ['Дисплей', 'Сенсор']],
    ['Звук', ['Микрофон', 'Слуховой динамик', 'Музыкальный динамик']],
    ['Питание и связь', ['Разъём питания', 'Контроллер питания', 'Приёмопередатчик']],
  ],
  'Телевизоры': [
    ['Изображение и подсветка', ['Подсветка 32"', 'Подсветка 39–40"', 'Подсветка 42–43"', 'Частичный ремонт подсветки']],
    ['Платы и питание', ['Блок питания', 'Материнская плата', 'Плата Wi-Fi', 'Тюнер (без стоимости тюнера)', 'USB']],
    ['Прошивка', ['Прошивка через USB', 'Прошивка программатором']],
  ],
  'Мониторы': [
    ['Питание', ['Блок питания и инвертор 17"', 'Блок питания и инвертор 19"', 'Блок питания и инвертор 20–22"']],
    ['Подсветка и видео', ['Замена ламп, 2 шт.', 'LED-переделка 17–19"', 'LED-переделка 20–24"', 'Видеоплата']],
  ],
  'Лазерные принтеры': [
    ['Подача бумаги', ['Ролик захвата', 'Тормозная площадка']],
    ['Питание', ['Блок питания']],
  ],
}

const DIAG = 'Диагностика *'

// «от 700₽» и «1 500–2 000₽» считаем по нижней границе, а сумму тогда показываем с «от»
const parse = (text) => ({
  value: Number(text.replace(/\s/g, '').match(/\d+/)[0]),
  from: /от|–/.test(text),
})

export default function Services({ onRequest }) {
  const [active, setActive] = useState(0)
  const [selected, setSelected] = useState([]) // [{ category, name, price }] — из всех категорий сразу
  const [category, rows] = priceList[active]
  const prices = Object.fromEntries(rows)

  const isPicked = (cat, name) => selected.some((x) => x.category === cat && x.name === name)
  const toggle = (cat, name, price) =>
    setSelected((list) =>
      list.some((x) => x.category === cat && x.name === name)
        ? list.filter((x) => !(x.category === cat && x.name === name))
        : [...list, { category: cat, name, price }],
    )

  const sum = selected.reduce((total, x) => total + parse(x.price).value, 0)
  const totalText = `${selected.some((x) => parse(x.price).from) ? 'от ' : ''}${formatPrice(sum)}`

  const order = () =>
    onRequest(
      selected.length
        ? [...selected.map((x) => `${x.category}: ${x.name} — ${x.price}`), `Итого: ${totalText}`].join('\n')
        : `Ремонт: ${category.toLowerCase()}`,
    )

  return (
    <main className="container services" id="services">
      <h1>Ремонт техники</h1>

      <p className="services__step">Что ремонтируем?</p>
      <div className="services__cats">
        {priceList.map(([name], i) => (
          <button key={name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {name}
          </button>
        ))}
      </div>

      <div className="calc">
        {/* key перезапускает анимацию при смене категории */}
        <div className="calc__list" key={category}>
          <p className="calc__diag">
            Диагностика — {prices[DIAG]}. Бесплатно при условии ремонта и подписки на группу ВКонтакте.
          </p>
          {groups[category].map(([title, names]) => (
            <section key={title} className="services__group">
              <h3>{title}</h3>
              {names.map((name) => (
                <button
                  key={name}
                  type="button"
                  className="calc__row"
                  aria-pressed={isPicked(category, name)}
                  onClick={() => toggle(category, name, prices[name])}
                >
                  <span className="calc__box" aria-hidden="true" />
                  <span>{name}</span>
                  <span>{prices[name]}</span>
                </button>
              ))}
            </section>
          ))}
        </div>

        <aside className="calc__aside">
          <div className="calc__chosen">
            <h2>Ваш расчёт</h2>
            {selected.length ? (
              <ul>
                {selected.map((x) => (
                  <li key={x.category + x.name}>
                    <span><small>{x.category}</small>{x.name}</span>
                    <span>{x.price}</span>
                    <button type="button" aria-label={`Убрать: ${x.name}`} onClick={() => toggle(x.category, x.name)}>×</button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Отметьте нужные работы — посчитаем сумму.</p>
            )}
            {selected.length > 0 && (
              <button type="button" className="calc__reset" onClick={() => setSelected([])}>сбросить</button>
            )}
          </div>

          <div className="calc__total">
            <p>
              <span>Предварительная сумма:</span>
              <output><Odometer text={totalText} /></output>
            </p>
            <button type="button" className="pill" onClick={order}>
              {selected.length ? 'к оплате' : 'оставить заявку'}
            </button>
          </div>

          <div className="calc__info">
            <p>Цены ознакомительные, не являются офертой.</p>
            <a href={telHref(company.phone)}>{company.phone}</a>
            <a href="#repair">Расчёт по моделям iPhone →</a>
            <a href={company.warranty} target="_blank" rel="noreferrer">Условия гарантии →</a>
          </div>
        </aside>
      </div>
    </main>
  )
}
