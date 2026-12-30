import { useState } from 'react'
import { telHref } from './Contacts.jsx'
import { company } from '../data.js'

const check = {
  name: (v) => (v.trim() ? '' : 'Напишите, как к вам обращаться'),
  phone: (v) => (v.replace(/\D/g, '').length >= 10 ? '' : 'Нужен номер из 10–11 цифр'),
}

// order — тема заявки или состав расчёта из калькулятора
export default function RequestForm({ order }) {
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  // TODO: отправлять данные на сервер — сейчас заявка никуда не уходит
  const submit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const next = {}
    for (const [field, test] of Object.entries(check)) {
      const message = test(form.elements[field].value)
      if (message) next[field] = message
    }
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) form.elements[first].focus()
    else setSent(true)
  }

  if (sent) {
    return (
      <div className="form" role="status">
        <p>Отправка с сайта пока не подключена, заявка никуда не ушла. Позвоните нам — примем по телефону.</p>
        <a className="pill form__submit" href={telHref(company.phone)}>{company.phone}</a>
      </div>
    )
  }

  const field = (name, label, props) => (
    <label className="form__field">
      <input
        name={name}
        placeholder={label}
        aria-label={label}
        aria-invalid={Boolean(errors[name])}
        onChange={() => errors[name] && setErrors({ ...errors, [name]: '' })}
        {...props}
      />
      {errors[name] && <span className="form__error">{errors[name]}</span>}
    </label>
  )

  return (
    <form className="form" onSubmit={submit} noValidate>
      {order && <p className="form__order">{order}</p>}
      {field('name', 'Имя', { autoComplete: 'name' })}
      {field('phone', 'Телефон', { type: 'tel', autoComplete: 'tel' })}
      <textarea name="comment" placeholder="Что случилось? (необязательно)" aria-label="Комментарий" rows="3" />
      <button type="submit" className="pill form__submit">отправить</button>
    </form>
  )
}
