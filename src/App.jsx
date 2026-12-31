import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Repair from './components/Repair.jsx'
import Organization from './components/Organization.jsx'
import Info from './components/Info.jsx'
import Modal from './components/Modal.jsx'
import RequestForm from './components/RequestForm.jsx'
import Contacts from './components/Contacts.jsx'

// «Организация» — отдельная страница по адресу #organization. «Контакты» внизу есть на обеих
const isOrganization = (current) => location.hash === '#organization' || (current && location.hash === '#contacts')

export default function App() {
  const [organization, setOrganization] = useState(() => isOrganization(false))
  const switched = useRef(false)

  useEffect(() => {
    const onHash = () => setOrganization(isOrganization)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Браузер прокручивает к якорю раньше, чем появится новая страница, поэтому прокручиваем сами
  useLayoutEffect(() => {
    document.title = organization
      ? 'Обслуживание организаций — Вектор'
      : 'Вектор — ремонт компьютерной техники в Симферополе'
    const target = organization ? null : document.getElementById(location.hash.slice(1))
    if (target && location.hash !== '#top') target.scrollIntoView({ behavior: 'instant' })
    else if (switched.current || organization) window.scrollTo({ top: 0, behavior: 'instant' })
    switched.current = true
  }, [organization])

  const [request, setRequest] = useState(null) // { order }
  const [info, setInfo] = useState(null) // { title, text }
  const [menuOpen, setMenuOpen] = useState(false)

  const openRequest = (order = '') => setRequest({ order })

  return (
    <>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} onAccount={() => setInfo({ title: 'Личный кабинет', text: 'Вход в личный кабинет пока не подключён.' })} />
      {organization ? (
        <Organization onRequest={openRequest} />
      ) : (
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
