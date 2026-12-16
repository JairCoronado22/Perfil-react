import { useState } from 'react'
import { Check, Clipboard, MessageCircle, Smartphone } from 'lucide-react'
import { profile, websiteOptions } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copia mi correo:', profile.email)
    }
  }

  const whatsappUrl = (message) =>
    `https://wa.me/${profile.phoneRaw}?text=${encodeURIComponent(message)}`

  return (
    <section id="contacto" className="section-space border-t border-soft bg-slate-950/[0.025] dark:bg-white/[0.018]">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Contacto"
            title="¿Qué tipo de página necesitas?"
            description="Elige una opción para escribirme por WhatsApp. Los rangos son referenciales y la entrega tiene un plazo máximo de 3 días hábiles. El diseño puede adaptarse a un estilo profesional, infantil o a la identidad de tu perfil."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {websiteOptions.map((option, index) => (
            <Reveal key={option.title} delay={index * 70} className="surface-panel flex h-full flex-col rounded-[28px] p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600 dark:text-cyan-300">Tipo de proyecto</p>
              <h3 className="font-display mt-2 text-xl font-extrabold text-slate-950 dark:text-white">{option.title}</h3>
              <p className="text-muted mt-3 min-h-14 text-sm leading-6">{option.description}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">Rango referencial</p>
              <p className="font-display mt-1 text-2xl font-extrabold text-slate-950 dark:text-white">{option.estimate}</p>
              <a
                href={whatsappUrl(option.message)}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald-500"
              >
                <MessageCircle size={18} /> Consultar por WhatsApp
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-8 flex flex-col items-center justify-between gap-5 rounded-[28px] bg-slate-950 p-6 text-white sm:flex-row sm:p-8">
          <div className="text-center sm:text-left">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-cyan-300">¿Tienes otra idea?</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">Cuéntame qué necesitas y revisamos juntos el alcance y el presupuesto.</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <a
              href={whatsappUrl('Hola Jair, quisiera conversar sobre un proyecto web.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-bold text-white transition hover:bg-emerald-500"
            >
              <Smartphone size={18} /> Escribirme por WhatsApp
            </a>
            <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white">
              {copied ? <Check size={16} /> : <Clipboard size={16} />}
              {copied ? 'Correo copiado' : `Copiar correo: ${profile.email}`}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
