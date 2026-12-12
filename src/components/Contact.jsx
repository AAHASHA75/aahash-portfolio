import { useState } from 'react'
import { person } from '../data'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email address.'
    if (!form.subject.trim()) err.subject = 'Enter a subject.'
    if (form.message.trim().length < 10) err.message = 'Write at least 10 characters.'
    return err
  }

const submit = async (e) => {
  e.preventDefault()
  const err = validate()
  setErrors(err)
  if (Object.keys(err).length) { setStatus('error'); return }

  setStatus('sending')
  try {
    const res = await fetch('https://formspree.io/f/mgayadky', {   // <-- paste your link here
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(form),
    })
    if (res.ok) {
      setStatus('ok')
      setForm({ name: '', email: '', subject: '', message: '' })   // clear the form
    } else {
      setStatus('failed')
    }
  } catch {
    setStatus('failed')
  }
}

  const field = (name, label, type = 'text') => (
    <div className="field">
      <input id={name} name={name} type={type} value={form[name]} onChange={update} placeholder=" " aria-invalid={!!errors[name]} />
      <label htmlFor={name}>{label}</label>
      {errors[name] && <small className="err">{errors[name]}</small>}
    </div>
  )

  return (
    <section id="contact" className="section alt">
      <div className="container">
        <h2 className="reveal">Contact</h2>
        <div className="contact-grid">
          <div className="reveal contact-links">
            <a className="glass link-card" href={`mailto:${person.email}`}>Email<span>{person.email}</span></a>
            <a className="glass link-card" href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span>aahash-kittusamy</span></a>
            <a className="glass link-card" href={person.github} target="_blank" rel="noopener noreferrer">GitHub<span>AAHASHA75</span></a>
          </div>
          <form className="glass form reveal" onSubmit={submit} noValidate style={{ '--d': '.15s' }}>
            {field('name', 'Name')}
            {field('email', 'Email', 'email')}
            {field('subject', 'Subject')}
            <div className="field">
              <textarea id="message" name="message" rows="5" value={form.message} onChange={update} placeholder=" " aria-invalid={!!errors.message} />
              <label htmlFor="message">Message</label>
              {errors.message && <small className="err">{errors.message}</small>}
            </div>
            <button className="btn primary" type="submit" disabled={status === 'sending'}>
  {status === 'sending' ? 'Sending...' : 'Send message'}
</button>
<p role="status" className={`status ${status}`}>
  {status === 'ok' && 'Thank you! Your message has been sent.'}
  {status === 'error' && 'Fix the highlighted fields and try again.'}
  {status === 'failed' && 'Something went wrong. Please email me directly.'}
</p>
          </form>
        </div>
      </div>
    </section>
  )
}

