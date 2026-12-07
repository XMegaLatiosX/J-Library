import { useState } from 'react'
import { Input, Textarea, Select } from './Form'
import Button from './Button'
import { waLink } from '../utils'

const validators = {
  name: (v) => v.trim().length < 2 && 'Coloca seu nome',
  phone: (v) => v.replace(/\D/g, '').length < 10 && 'Telefone com DDD',
  email: (v) => v && !/^\S+@\S+\.\S+$/.test(v) && 'E-mail inválido',
}

// Máscara (99) 99999-9999
const maskPhone = (v) => {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

/**
 * Formulário que valida e abre o WhatsApp com a mensagem montada.
 * <ContactForm phone="5519999999999" services={['Site', 'Loja']} />
 */
export default function ContactForm({ phone, services = [], onSubmit }) {
  const [f, setF] = useState({ name: '', phone: '', email: '', service: '', msg: '' })
  const [errors, setErrors] = useState({})
  const set = (k) => (e) => setF({ ...f, [k]: k === 'phone' ? maskPhone(e.target.value) : e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const errs = Object.fromEntries(Object.entries(validators).map(([k, fn]) => [k, fn(f[k])]).filter(([, v]) => v))
    setErrors(errs)
    if (Object.keys(errs).length) return
    const text = `Oi! Sou ${f.name}.${f.service ? ` Tenho interesse em: ${f.service}.` : ''}${f.msg ? `\n${f.msg}` : ''}\nTel: ${f.phone}`
    onSubmit ? onSubmit(f, text) : window.open(waLink(phone, text), '_blank')
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Input label="Nome" required value={f.name} onChange={set('name')} error={errors.name} placeholder="Seu nome" />
      <Input label="WhatsApp" required value={f.phone} onChange={set('phone')} error={errors.phone} placeholder="(19) 99999-9999" inputMode="tel" />
      <Input label="E-mail" type="email" value={f.email} onChange={set('email')} error={errors.email} placeholder="opcional" />
      {services.length > 0 && <Select label="Assunto" value={f.service} onChange={set('service')} options={services} placeholder="Escolha…" />}
      <div className="sm:col-span-2"><Textarea label="Mensagem" value={f.msg} onChange={set('msg')} placeholder="Conta um pouco do que você precisa" /></div>
      <div className="sm:col-span-2"><Button type="submit" variant="wa" iconLeft="whatsapp" full>Enviar pelo WhatsApp</Button></div>
    </form>
  )
}
