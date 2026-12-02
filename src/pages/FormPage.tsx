import { useState, type FormEvent } from 'react'
import PageHeader from '../components/ui/PageHeader'
import './pages.css'

type Field = { name: string; label: string; type?: string; placeholder?: string; full?: boolean; textarea?: boolean }

type Props = {
  title: string
  subtitle: string
  fields: Field[]
  submitLabel: string
  aside: { title: string; text: string }[]
}

export default function FormPage({ title, subtitle, fields, submitLabel, aside }: Props) {
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <div className="container form-page">
        <form className="card form-card" onSubmit={submit}>
          {sent ? (
            <div className="success">Thanks, we've received your message and will reply within 1–2 business days.</div>
          ) : (
            <>
              <div className="form-grid">
                {fields.map((f) => (
                  <div className="field" key={f.name} style={f.full || f.textarea ? { gridColumn: '1 / -1' } : undefined}>
                    <label htmlFor={f.name}>{f.label}</label>
                    {f.textarea ? (
                      <textarea id={f.name} className="input" placeholder={f.placeholder} required />
                    ) : (
                      <input id={f.name} className="input" type={f.type ?? 'text'} placeholder={f.placeholder} required />
                    )}
                  </div>
                ))}
              </div>
              <button className="btn btn-primary btn-lg" type="submit">{submitLabel}</button>
            </>
          )}
        </form>
        <aside>
          {aside.map((a) => (
            <div className="card info-card" key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </aside>
      </div>
    </>
  )
}
