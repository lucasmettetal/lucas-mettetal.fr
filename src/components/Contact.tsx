import { CV_DOWNLOAD_NAME, CV_PATH } from '../cv'

const CONTACTS = [
  { label: 'Email', value: 'lucas.mettetal2@gmail.com', href: 'mailto:lucas.mettetal2@gmail.com' },
  { label: 'LinkedIn', value: 'linkedin.com/in/lucas-mettetal-a079a8388', href: 'https://www.linkedin.com/in/lucas-mettetal-a079a8388' },
  { label: 'GitHub', value: 'github.com/lucasmettetal', href: 'https://github.com/lucasmettetal' },
]

export default function Contact() {
  return (
    <section id="contact" className="section border-t border-ink-800/60">
      <p className="section-label">04 — Contact</p>
      <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink-100 sm:text-4xl">
            Un stage cet hiver, une alternance à la rentrée 2027
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-300">
            Je cherche un stage en systèmes et réseaux de 9 semaines, du 8 février au 12 mars et
            du 30 mars au 23 avril 2027. Le stage est conventionné par le GRETA, sans gratification.
            Je vise ensuite une alternance en administration systèmes et réseaux à la rentrée 2027.
            J'habite à Caussade (82) : Montauban, Cahors et le nord de Toulouse sont à moins d'une
            heure. Je réponds rapidement.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-4 self-start">
          <a
            href="mailto:lucas.mettetal2@gmail.com"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-ink-950 transition-transform hover:-translate-y-0.5 hover:bg-accent-dim"
          >
            Envoyer un email
          </a>
          <a
            href={CV_PATH}
            download={CV_DOWNLOAD_NAME}
            className="inline-flex items-center gap-2 rounded-md border border-ink-600 px-6 py-3 text-sm font-semibold text-ink-100 transition-colors hover:border-accent/50 hover:text-accent"
          >
            Mon CV (PDF)
          </a>
        </div>
      </div>

      <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-ink-700 bg-ink-700 sm:grid-cols-3">
        {CONTACTS.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
            className="group bg-ink-950 p-6 transition-colors hover:bg-ink-900"
          >
            <p className="font-mono text-xs text-accent">{c.label}</p>
            <p className="mt-2 text-sm font-medium text-ink-100 group-hover:text-accent">
              {c.value}
            </p>
          </a>
        ))}
      </div>
    </section>
  )
}
