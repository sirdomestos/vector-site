import { useRef, useState } from 'react'
import { categories, devices } from '../data.js'
import Modal from './Modal.jsx'

const ROW = 36 // высота строки списка, как в .picker__row

// Модели с одинаковым group (17, 17 Pro, 17 Pro Max) сворачиваются в одну строку
const groupModels = (models) => {
  const groups = new Map()
  for (const m of models) {
    const key = m.group ?? m.name
    groups.set(key, [...(groups.get(key) ?? []), m])
  }
  return [...groups].map(([key, items]) => ({
    key,
    items,
    title: items.length > 1 ? `iPhone ${key}` : items[0].name,
  }))
}

export default function DevicePicker({ current, onPick, onClose }) {
  const [categoryId, setCategoryId] = useState(devices[current].category)
  const [open, setOpen] = useState(null) // { key, offset } — модель, чьи версии показаны
  const [hovered, setHovered] = useState(null)
  const list = useRef(null)
  const timer = useRef(null)
  const category = categories.find((c) => c.id === categoryId)
  const groups = groupModels(category.models)
  const active = groups.find((g) => g.key === open?.key)

  // Превью: версия под курсором, иначе открытая модель, иначе выбранная, иначе фото категории
  const shown = hovered ?? active?.items.at(-1) ?? devices[current]
  const preview = (shown.category === category.id && shown.image) || category.image

  const showCategory = (id) => {
    if (id === categoryId) return
    setCategoryId(id)
    setOpen(null)
    setHovered(null)
  }

  // Версии встают напротив своей строки, чтобы курсор шёл к ним по прямой
  const showVersions = (group, row) => {
    const box = list.current.getBoundingClientRect()
    const top = row.getBoundingClientRect().top - box.top
    const offset = Math.max(0, Math.min(top, box.height - group.items.length * ROW))
    setOpen(group.items.length > 1 ? { key: group.key, offset } : null)
    setHovered(group.items.length > 1 ? null : group.items[0])
  }

  // Пока открыты чужие версии, переключаемся с задержкой: мышь, идущая наискосок
  // к списку версий, успевает пройти соседние строки и ничего не подменить
  const hoverGroup = (group, row) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => showVersions(group, row), open ? 220 : 0)
  }
  const stay = () => clearTimeout(timer.current)

  const version = (m) => (
    <button
      key={m.name}
      type="button"
      className="picker__row"
      aria-pressed={devices[current].name === m.name}
      onPointerEnter={() => setHovered(m)}
      onClick={() => onPick(devices.indexOf(m))}
    >
      {m.name}
    </button>
  )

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
              onPointerEnter={(e) => e.pointerType === 'mouse' && showCategory(c.id)}
              onClick={() => showCategory(c.id)}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="picker__column">
          <p className="picker__label">Модель</p>
          <div className="picker__list" ref={list} key={category.id} onScroll={() => setOpen(null)}>
            {groups.map((group) => {
              if (group.items.length === 1) return version(group.items[0])
              const expanded = open?.key === group.key
              return (
                <div key={group.key}>
                  <button
                    type="button"
                    className={`picker__row picker__group${expanded ? ' is-open' : ''}`}
                    aria-expanded={expanded}
                    aria-pressed={group.items.includes(devices[current])}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && hoverGroup(group, e.currentTarget)}
                    onPointerLeave={stay}
                    onClick={(e) => showVersions(group, e.currentTarget)}
                  >
                    {group.title} <span aria-hidden="true">›</span>
                  </button>
                  {/* На телефоне наведения нет: версии раскрываются под строкой */}
                  {expanded && <div className="picker__inline">{group.items.toReversed().map(version)}</div>}
                </div>
              )
            })}
          </div>
        </div>

        <div className="picker__column picker__versions" onPointerEnter={stay}>
          {active && (
            <>
              <p className="picker__label">Версия</p>
              <div key={active.key} style={{ marginTop: open.offset }}>
                {active.items.toReversed().map(version)}
              </div>
            </>
          )}
        </div>

        <img key={preview} className="picker__preview" src={preview} alt="" />
      </div>
    </Modal>
  )
}
