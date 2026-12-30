import { useEffect, useRef } from 'react'

// Нативный <dialog>: фокус внутри окна и закрытие по Esc работают из коробки.
export default function Modal({ title, onClose, className = '', hideTitle = false, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    // Иначе браузер фокусирует крестик и обводит его синим. С Tab обводка по-прежнему видна.
    dialog.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      className={`modal ${className}`}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="modal__body">
        <button type="button" className="modal__close" onClick={onClose} aria-label="Закрыть">×</button>
        {!hideTitle && <h3 className="modal__title">{title}</h3>}
        {children}
      </div>
    </dialog>
  )
}
