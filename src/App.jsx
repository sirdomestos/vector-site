import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Repair from './components/Repair.jsx'
import Organization from './components/Organization.jsx'
import Services from './components/Services.jsx'
import Info from './components/Info.jsx'
import Modal from './components/Modal.jsx'
import RequestForm from './components/RequestForm.jsx'
import Contacts from './components/Contacts.jsx'

// Отдельные страницы по адресу в хеше. «Контакты» внизу есть на каждой, по ним страница не меняется
const pages = {
  '#services': 'Ремонт техники — Вектор',
  '#organization': 'Обслуживание организаций — Вектор',
}
const pageFor = (current) => {
  if (pages[location.hash]) return location.hash
  return location.hash === '#contacts' ? current : ''
}

export default function App() {
  const [page, setPage] = useState(() => pageFor(''))
  const switched = useRef(false)

  useEffect(() => {
    const onHash = () => setPage(pageFor)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Браузер прокручивает к якорю раньше, чем появится новая страница, поэтому прокручиваем сами
  useLayoutEffect(() => {
    document.title = pages[page] ?? 'Вектор — ремонт компьютерной техники в Симферополе'
    const target = page ? null : document.getElementById(location.hash.slice(1))
    if (target && location.hash !== '#top') target.scrollIntoView({ behavior: 'instant' })
    else if (switched.current || page) window.scrollTo({ top: 0, behavior: 'instant' })
    switched.current = true
  }, [page])

  const [request, setRequest] = useState(null) // { order }
  const [info, setInfo] = useState(null) // { title, text }
  const [menuOpen, setMenuOpen] = useState(false)

  const openRequest = (order = '') => setRequest({ order })

  return (
    <>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} onAccount={() => setInfo({ title: 'Личный кабинет', text: 'Вход в личный кабинет пока не подключён.' })} />
      {page === '#organization' && <Organization onRequest={openRequest} />}
      {page === '#services' && <Services onRequest={openRequest} />}
      {page === '' && (
        <main id="top">
          <Hero onRequest={openRequest} />
          <Repair onCheckout={openRequest} />
          <Info onMore={setInfo} />
        </main>
      )}
      <Contacts />

      {request && (
        <Modal title="Оставить заявку" onClose={() => setRequest(null)}>
          <RequestForm order={request.order} />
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
