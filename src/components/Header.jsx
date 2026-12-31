import { Fragment, useEffect, useRef, useState } from 'react'
import logo from '../images/logo.png'
import RepairMenu from './RepairMenu.jsx'
import MobileMenu from './MobileMenu.jsx'

const links = [
  ['#top', 'Главная'],
  ['#catalog', 'Каталог'],
  ['#organization', 'Организациям'],
  ['#contacts', 'Контакты'],
]

export default function Header({ menuOpen, setMenuOpen, onAccount }) {
  const [scrolled, setScrolled] = useState(false)
  const pointer = useRef(null)
  const close = () => setMenuOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setMenuOpen])

  // Мышью меню открывается наведением, касанием и клавиатурой — нажатием
  const onToggle = () => {
    if (pointer.current === 'mouse') {
      location.hash = '#services' // щелчок мышью — на страницу ремонта, меню открывается наведением
      close()
    } else setMenuOpen(!menuOpen)
    pointer.current = null
  }

  return (
    <>
      <header
        className={`header${scrolled ? ' header--scrolled' : ''}${menuOpen ? ' header--menu' : ''}`}
        onPointerLeave={(e) => e.pointerType === 'mouse' && close()}
      >
        <div className="header__row">
          <a href="#top" className="header__logo" onClick={close}>
            <img src={logo} alt="Вектор — ремонт компьютерной техники" />
          </a>
          <nav className="header__nav">
            {links.map(([href, label], i) => (
              <Fragment key={href}>
                <a href={href} onClick={close} onPointerEnter={close}>{label}</a>
                {/* «Ремонт» стоит сразу после «Главной» */}
                {i === 0 && (
                  <button
                    type="button"
                    aria-expanded={menuOpen}
                    aria-controls="repair-menu"
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setMenuOpen(true)}
                    onPointerDown={(e) => (pointer.current = e.pointerType)}
                    onClick={onToggle}
                  >
                    Ремонт
                  </button>
                )}
              </Fragment>
            ))}
          </nav>
          <button type="button" className="header__account" onClick={onAccount} aria-label="Личный кабинет">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
          </button>
        </div>
        {menuOpen && <RepairMenu onClose={close} />}
      </header>
      {menuOpen && <div className="menu-backdrop" onClick={close} />}
      <MobileMenu links={links} onAccount={onAccount} />
    </>
  )
}
