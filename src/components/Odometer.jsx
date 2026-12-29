import { useEffect, useState } from 'react'

function Reel({ value, place }) {
  // Новый барабан появляется на нуле и докручивается до своей цифры
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(value))
    return () => cancelAnimationFrame(id)
  }, [value])

  return (
    <span className="reel">
      <span style={{ transform: `translateY(${-shown * 10}%)`, transitionDelay: `${place * 60}ms` }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <i key={n}>{n}</i>)}
      </span>
    </span>
  )
}

export default function Odometer({ text }) {
  const chars = [...text]
  let place = chars.filter((c) => /\d/.test(c)).length

  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="odometer" aria-hidden="true">
        {chars.map((c, i) => {
          if (!/\d/.test(c)) return <span key={`c${i}`}>{c}</span>
          // Ключ по разряду: единицы остаются единицами, когда сумма растёт
          place -= 1
          return <Reel key={`d${place}`} place={place} value={Number(c)} />
        })}
      </span>
    </>
  )
}
