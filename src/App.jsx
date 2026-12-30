import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Repair from './components/Repair.jsx'
import Info from './components/Info.jsx'
import Modal from './components/Modal.jsx'
import RequestForm from './components/RequestForm.jsx'
import Contacts from './components/Contacts.jsx'

export default function App() {
  const [request, setRequest] = useState(null) // { order }
  const [info, setInfo] = useState(null) // { title, text }
  const [menuOpen, setMenuOpen] = useState(false)

  const openRequest = (order = '') => setRequest({ order })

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
