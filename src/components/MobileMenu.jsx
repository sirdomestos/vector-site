import { Fragment, useState } from 'react'
import Modal from './Modal.jsx'
import RepairMenu from './RepairMenu.jsx'

// На телефоне header заменён кнопкой-бургером, всё его содержимое — здесь
export default function MobileMenu({ links, onAccount }) {
  const [open, setOpen] = useState(false)
  const [prices, setPrices] = useState(false)
  const close = () => {
    setOpen(false)
    setPrices(false)
  }

  return (
    <>
      <button type="button" className="burger" onClick={() => setOpen(true)} aria-label="Меню">
        <span /><span /><span />
      </button>

      {open && (
        <Modal title="Меню" hideTitle className="sheet" onClose={close}>
          <nav className="sheet__nav">
            {links.map(([href, label], i) => (
              <Fragment key={href}>
                <a href={href} onClick={close}>{label}</a>
                {i === 0 && (
                  <>
                  <button type="button" aria-expanded={prices} onClick={() => setPrices(!prices)}>
                    Ремонт <span aria-hidden="true">{prices ? '−' : '+'}</span>
                  </button>
                  {prices && <RepairMenu onClose={close} />}
                  </>
                )}
              </Fragment>
            ))}
            <button
              type="button"
              onClick={() => {
                close()
                onAccount()
              }}
            >
              Личный кабинет
            </button>
          </nav>
        </Modal>
      )}
    </>
  )
}
