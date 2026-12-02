const TIMELINE = [
  {
    year: '2013 — 2024',
    title: 'Boulangerie et restauration',
    detail: 'Onze ans en France, en Suisse et en Belgique : rigueur des procédures, forte cadence et relation client.',
  },
  {
    year: '2025 — 2026',
    title: 'Holberton School',
    detail: 'Formation de développeur web (titre RNCP niveau 5) : Linux, Bash, Docker et mise en production.',
  },
  {
    year: '2026 — 2027',
    title: 'TSSR — GRETA de Cahors',
    detail: 'Formation de technicien supérieur systèmes et réseaux, en cours depuis septembre 2026.',
  },
  {
    year: '2027',
    title: 'Stage, puis alternance',
    detail: "Stage du 8 février au 12 mars et du 30 mars au 23 avril 2027, puis alternance en administration systèmes et réseaux à la rentrée.",
  },
]

export default function About() {
  return (
    <section id="apropos" className="section">
      <p className="section-label">01 — À propos</p>
      <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-ink-100 sm:text-4xl">
        Une reconversion construite pas à pas, avec méthode
      </h2>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-300">
        Onze ans en boulangerie et en cuisine m'ont appris à suivre des procédures strictes, à
        tenir sous pression et à servir le client. Je me suis ensuite formé au développement web
        à Holberton School, où j'ai découvert Linux, Docker et la mise en production.
        Aujourd'hui, je m'oriente vers les systèmes, les réseaux et l'infrastructure : mon socle
        de développeur me sert pour automatiser. Je cherche une équipe auprès de qui apprendre le
        métier sur le terrain.
      </p>

      <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-ink-700 bg-ink-700 sm:grid-cols-2 lg:grid-cols-4">
        {TIMELINE.map((item) => (
          <div key={item.year} className="bg-ink-950 p-6">
            <p className="font-mono text-xs text-accent">{item.year}</p>
            <p className="mt-2 font-semibold text-ink-100">{item.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-400">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
