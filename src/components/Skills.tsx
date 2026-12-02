const CATEGORIES = [
  {
    title: 'Systèmes & réseau',
    items: ['Linux (bases d’administration)', 'Windows', 'Ligne de commande, Bash', 'TCP/IP, adressage IP', 'Câblage et connectique'],
  },
  {
    title: 'Conteneurs & automatisation',
    items: ['Docker', 'Python', 'Tâches planifiées (cron)', 'Git, GitHub Actions'],
  },
  {
    title: 'En formation (TSSR)',
    items: ['Windows Server', 'Active Directory', 'VLAN et routage', 'Virtualisation', 'Supervision'],
  },
  {
    title: 'Mon socle de développeur',
    items: ['React', 'Node.js', 'PostgreSQL, SQL', 'API REST'],
  },
]

export default function Skills() {
  return (
    <section id="competences" className="section border-t border-ink-800/60">
      <p className="section-label">02 — Compétences</p>
      <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-ink-100 sm:text-4xl">
        Des bases en place, une formation en cours
      </h2>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-300">
        Ce que je pratique déjà sur mes projets, et ce que j'apprends en formation TSSR.
      </p>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((cat) => (
          <div key={cat.title} className="card p-6 transition-colors hover:border-accent/40">
            <p className="font-mono text-sm font-semibold text-accent">{cat.title}</p>
            <ul className="mt-4 space-y-2.5">
              {cat.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-ink-300">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-ink-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
