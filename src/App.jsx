import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Repair from './components/Repair.jsx'
import Info from './components/Info.jsx'
import Modal from './components/Modal.jsx'
import Contacts, { telHref } from './components/Contacts.jsx'
import { company } from './data.js'

export default function App() {
  const [request, setRequest] = useState(null) // { comment }
  const [info, setInfo] = useState(null) // { title, text }
  const [sent, setSent] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const openRequest = (comment = '') => {
    setSent(false)
    setRequest({ comment })
  }

  // TODO: отправлять данные на сервер — сейчас заявка никуда не уходит
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} onAccount={() => setInfo({ title: 'Личный кабинет', text: 'Вход в личный кабинет пока не подключён.' })} />
      <main id="top">
        <Hero onRequest={openRequest} />
        <Repair onCheckout={openRequest} />
        <Info onMore={setInfo} />
      </main>
      <Contacts />

      {request && (
        <Modal title="Оставить заявку" onClose={() => setRequest(null)}>
          {sent ? (
            <p>Отправка с сайта пока не подключена, заявка никуда не ушла. Позвоните нам: <a href={telHref(company.phone)}>{company.phone}</a></p>
          ) : (
            <form className="form" onSubmit={submit}>
              <input name="name" placeholder="Имя" autoComplete="name" required />
              <input name="phone" type="tel" placeholder="Телефон" autoComplete="tel" required />
              <textarea name="comment" placeholder="Что случилось?" rows="5" defaultValue={request.comment} />
              <button type="submit" className="pill">отправить</button>
            </form>
          )}
        </Modal>
      )}

      {info && (
        <Modal title={info.title} onClose={() => setInfo(null)}>
          <p>{info.text}</p>
          {info.title === 'Выкуп' && (
            <button
              type="button"
              className="pill modal__action"
              onClick={() => {
                setInfo(null)
                openRequest('Выкуп техники')
              }}
            >
              оставить заявку
            </button>
          )}
        </Modal>
      )}
    </>
  )
}
