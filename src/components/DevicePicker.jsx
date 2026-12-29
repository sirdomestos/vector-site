import { useState } from 'react'
import { categories, devices } from '../data.js'
import Modal from './Modal.jsx'

export default function DevicePicker({ current, onPick, onClose }) {
  const [categoryId, setCategoryId] = useState(devices[current].category)
  const [hovered, setHovered] = useState(null)
  const category = categories.find((c) => c.id === categoryId)
  // Превью: модель под курсором, иначе выбранная, иначе фото категории
  const shown = hovered ?? devices[current]
  const preview = (shown.category === category.id && shown.image) || category.image

  return (
    <Modal title="Выберите устройство" className="picker" onClose={onClose}>
      <div className="picker__grid">
        <div className="picker__cats">
          <p className="picker__label">Техника</p>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={c.id === categoryId}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setCategoryId(c.id)}
              onClick={() => setCategoryId(c.id)}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="picker__models" key={category.id}>
          <p className="picker__label">Модель</p>
          {category.models.map((m) => (
            <button
              key={m.name}
              type="button"
              aria-pressed={devices[current].name === m.name}
              onPointerEnter={() => setHovered(m)}
              onClick={() => onPick(devices.indexOf(m))}
            >
              {m.name}
            </button>
          ))}
        </div>

        <img key={preview} className="picker__preview" src={preview} alt="" />
      </div>
    </Modal>
  )
}
