import { company } from '../data.js'

export const telHref = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`

export default function Contacts() {
  return (
    <footer className="container contacts" id="contacts">
      <h2>Контакты</h2>
      <div className="contacts__grid">
        {company.offices.map((office) => (
          <address key={office.address}>
            <strong>{office.address}</strong>
            <a href={telHref(office.phone)}>{office.phone}</a>
            {office.hours.map((h) => <span key={h}>{h}</span>)}
            <a href={office.map} target="_blank" rel="noreferrer">на карте →</a>
          </address>
        ))}
        <address>
          <strong>Связаться</strong>
          <a href={telHref(company.phone)}>{company.phone}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          {company.socials.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>
          ))}
        </address>
      </div>
      <p className="contacts__legal">{company.name}, Симферополь · {company.owner}</p>
    </footer>
  )
}
