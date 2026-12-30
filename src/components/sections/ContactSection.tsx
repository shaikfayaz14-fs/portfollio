import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react'
import { EMAIL, GITHUB, LINKEDIN } from '../../data/site'

export default function ContactSection() {
  const [formState, setFormState] = useState<'idle' | 'error' | 'ready'>('idle')
  const [formMessage, setFormMessage] = useState('')

  function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      setFormState('error')
      setFormMessage('Please enter your name, a valid email address, and a message.')
      return
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setFormState('ready')
    setFormMessage('Your email application should open with this message. Please send it there to complete your enquiry.')
  }

  return (
    <section id="contact" className="section contact-section container reveal">
      <div className="contact-copy"><p className="eyebrow">07 — CONNECT</p><h2>Let’s build something <span>meaningful.</span></h2><p>I’m always interested in connecting with developers, exploring innovative ideas, and discussing opportunities in software development and AI.</p><div className="contact-links"><a href={`mailto:${EMAIL}`}><Mail />{EMAIL}<ArrowUpRight size={16} /></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin />LinkedIn<ArrowUpRight size={16} /></a><a href={GITHUB} target="_blank" rel="noreferrer"><Github />GitHub<ArrowUpRight size={16} /></a></div></div>
      <form className="contact-form" onSubmit={handleContact} noValidate>
        <div className="form-heading"><span>START A CONVERSATION</span><span className="form-mark">SF / 07</span></div>
        <label>Name<input name="name" placeholder="Your name" autoComplete="name" /></label>
        <label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" /></label>
        <label>Message<textarea name="message" rows={4} placeholder="What would you like to discuss?" /></label>
        <button className="button button-primary" type="submit"><Send size={17} /> Start a conversation</button>
        {formState !== 'idle' && <p className={`form-status ${formState}`} aria-live="polite">{formMessage}</p>}
        <small>This form opens your email client — it does not simulate a submission.</small>
      </form>
    </section>
  )
}
