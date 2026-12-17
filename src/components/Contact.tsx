import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Copy, Mail, MessageCircle, Phone } from 'lucide-react'
import { siteConfig, whatsappLink } from '../config'
import { budgetOptions, serviceOptions } from '../data/content'
import { Button, Dash, Reveal, Title, type Prefill } from './ui'

interface Values { name: string; company: string; email: string; phone: string; service: string; budget: string; description: string }
const empty: Values = { name: '', company: '', email: '', phone: '', service: '', budget: '', description: '' }
type Errors = Partial<Record<keyof Values, string>>
type Status = 'idle' | 'sending' | 'whatsapp' | 'sent' | 'error'

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address, like name@company.com.'
  const digits = v.phone.replace(/\D/g, '')
  if (!/^[+\d][\d\s\-()]*$/.test(v.phone.trim()) || digits.length < 10 || digits.length > 13) e.phone = 'Enter a phone number with 10 to 13 digits.'
  if (!v.service) e.service = 'Choose the service you need.'
  if (v.description.trim().length < 10) e.description = 'Tell us a little about the project (at least 10 characters).'
  return e
}

const buildMessage = (v: Values) =>
  [
    'New project enquiry from the Offscript Studio website',
    `Name: ${v.name.trim()}`,
    v.company.trim() && `Business: ${v.company.trim()}`,
    `Email: ${v.email.trim()}`,
    `Phone: ${v.phone.trim()}`,
    `Service: ${v.service}`,
    v.budget && `Budget: ${v.budget}`,
    '',
    'Project:',
    v.description.trim(),
  ].filter((l): l is string => typeof l === 'string').join('\n')

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex justify-between text-sm font-medium">
        <span>{label}</span>{optional && <span className="font-normal text-muted">Optional</span>}
      </label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm font-medium text-[#B42318]">{error}</p>}
    </div>
  )
}

const input = (bad?: string) =>
  `w-full border bg-white px-3.5 text-[0.95rem] text-charcoal placeholder:text-muted/70 transition-colors duration-200 ease-studio focus:border-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal ${bad ? 'border-[#B42318]' : 'border-charcoal/30 hover:border-charcoal/60'}`

export default function Contact({ prefill }: { prefill: Prefill }) {
  const [v, setV] = useState<Values>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)
  const lastMsg = useRef('')
  const desc = useRef<HTMLTextAreaElement>(null)
  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setV((s) => ({ ...s, [k]: e.target.value }))
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }))
  }

  useEffect(() => {
    if (!prefill.nonce) return
    setV((s) => ({
      ...s,
      service: prefill.service ?? s.service,
      description: prefill.note ? (s.description.trim() ? `${s.description.trim()}\n${prefill.note}` : prefill.note) : s.description,
    }))
    setErrors((s) => ({ ...s, service: undefined, description: undefined }))
    setStatus('idle')
  }, [prefill])

  const blur = (k: keyof Values) => () => { const e = validate(v)[k]; setErrors((s) => ({ ...s, [k]: e })) }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const found = validate(v)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    const msg = buildMessage(v)
    lastMsg.current = msg
    if (siteConfig.formEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(siteConfig.formEndpoint, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...v, message: msg }),
        })
        if (!res.ok) throw new Error(String(res.status))
        setStatus('sent'); setV(empty)
      } catch { setStatus('error') }
    } else {
      window.open(whatsappLink(msg), '_blank', 'noopener,noreferrer')
      setStatus('whatsapp')
    }
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(lastMsg.current); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* clipboard unavailable */ }
  }

  const phoneText = siteConfig.whatsappNumber ? `+${siteConfig.whatsappNumber}` : siteConfig.placeholderPhone
  const emailText = siteConfig.email || siteConfig.placeholderEmail

  return (
    <section id="contact" aria-labelledby="contact-title" className="on-dark bg-charcoal py-24 text-paper lg:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-5 flex items-center gap-3"><Dash className="h-0.5 w-5" />Contact</p>
          <div id="contact-title"><Title className="text-[clamp(2.6rem,6.4vw,5.5rem)]">Let’s build something great.</Title></div>
          <p className="mt-8 max-w-md text-lg text-paper/75">
            Have a business that needs a website, a product catalogue or creative designs? Tell us about your requirements. Let’s discuss how Offscript Studio can help.
          </p>
          <ul className="mt-10 space-y-4 border-t border-paper/20 pt-8 text-[0.95rem]">
            <li className="flex items-center gap-4"><Phone size={18} strokeWidth={1.5} className="text-muted-dark" aria-hidden /><span>{phoneText}</span></li>
            <li className="flex items-center gap-4"><Mail size={18} strokeWidth={1.5} className="text-muted-dark" aria-hidden /><span>{emailText}</span></li>
            <li className="flex items-center gap-4"><MessageCircle size={18} strokeWidth={1.5} className="text-muted-dark" aria-hidden />
              <a className="underline decoration-paper/40 underline-offset-4 hover:decoration-orange" href={whatsappLink('Hello Offscript Studio, I would like to discuss a project.')} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
            </li>
          </ul>
          {!siteConfig.whatsappNumber && !siteConfig.email && (
            <p className="mt-5 text-sm text-muted-dark">Contact details above are placeholders. Replace them in <code>src/config.ts</code>.</p>
          )}
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <form onSubmit={onSubmit} noValidate aria-label="Project enquiry" className="bg-paper p-6 text-charcoal sm:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="f-name" label="Full Name" error={errors.name}>
                <input id="f-name" name="name" autoComplete="name" value={v.name} onChange={set('name')} onBlur={blur('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'f-name-err' : undefined} className={`${input(errors.name)} h-12`} />
              </Field>
              <Field id="f-company" label="Business / Company Name" optional>
                <input id="f-company" name="company" autoComplete="organization" value={v.company} onChange={set('company')} className={`${input()} h-12`} />
              </Field>
              <Field id="f-email" label="Email Address" error={errors.email}>
                <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" value={v.email} onChange={set('email')} onBlur={blur('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'f-email-err' : undefined} className={`${input(errors.email)} h-12`} />
              </Field>
              <Field id="f-phone" label="Phone Number" error={errors.phone}>
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={v.phone} onChange={set('phone')} onBlur={blur('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'f-phone-err' : undefined} className={`${input(errors.phone)} h-12`} />
              </Field>
              <Field id="f-service" label="Service Required" error={errors.service}>
                <select id="f-service" name="service" value={v.service} onChange={set('service')} onBlur={blur('service')} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'f-service-err' : undefined} className={`${input(errors.service)} h-12`}>
                  <option value="">Select a service</option>
                  {serviceOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <Field id="f-budget" label="Budget Range" optional>
                <select id="f-budget" name="budget" value={v.budget} onChange={set('budget')} className={`${input()} h-12`}>
                  <option value="">Select a range</option>
                  {budgetOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field id="f-description" label="Project Description" error={errors.description}>
                  <textarea id="f-description" ref={desc} name="description" rows={5} value={v.description} onChange={set('description')} onBlur={blur('description')} aria-invalid={!!errors.description} aria-describedby={errors.description ? 'f-description-err' : undefined} className={`${input(errors.description)} resize-y py-3`} />
                </Field>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button type="submit" variant="accent" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send Project Enquiry'}</Button>
              <p className="text-sm text-muted">{siteConfig.formEndpoint ? 'Your enquiry is sent to our inbox.' : 'This opens WhatsApp with your enquiry filled in.'}</p>
            </div>

            <div aria-live="polite" className="mt-6">
              {status === 'whatsapp' && (
                <div className="border-l-2 border-charcoal bg-beige p-4 text-[0.95rem]">
                  <p className="font-medium">Your enquiry is ready in WhatsApp.</p>
                  <p className="mt-1 text-charcoal/80">Press send in WhatsApp to deliver it. Nothing has been sent until you do.</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm">
                    <a className="font-medium underline underline-offset-4" href={whatsappLink(lastMsg.current)} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a>
                    <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4"><Copy size={14} strokeWidth={1.5} />{copied ? 'Copied' : 'Copy enquiry text'}</button>
                  </div>
                </div>
              )}
              {status === 'sent' && (
                <div className="border-l-2 border-charcoal bg-beige p-4 text-[0.95rem]"><p className="font-medium">Enquiry received.</p><p className="mt-1 text-charcoal/80">We have your details and will reply to the email address you gave.</p></div>
              )}
              {status === 'error' && (
                <div role="alert" className="border-l-2 border-[#B42318] bg-beige p-4 text-[0.95rem]">
                  <p className="font-medium">We could not send your enquiry.</p>
                  <p className="mt-1 text-charcoal/80">Please try again, or <a className="font-medium underline underline-offset-4" href={whatsappLink(lastMsg.current)} target="_blank" rel="noopener noreferrer">send it on WhatsApp</a>.</p>
                </div>
              )}
              {import.meta.env.DEV && !siteConfig.formEndpoint && !siteConfig.whatsappNumber && (
                <p className="mt-3 text-xs text-muted">Developer note: no WhatsApp number or form endpoint is configured, so WhatsApp opens without a recipient. See src/config.ts.</p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
