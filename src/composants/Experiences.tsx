const experiences = [
  {
    id: 1,
    role: "Développeuse Web — Stagiaire",
    entreprise: "NOVEK AI",
    periode: "Mars 2026 — Présent",
    actuel: true,
    description: [
      "Développement d'applications web en React et TypeScript.",
      "Création de composants d'interface réutilisables et responsive.",
      "Conception de maquettes et travail sur l'expérience utilisateur (UX/UI).",
      "Mise en ligne et déploiement de sites web.",
      "Versionnement et collaboration via Git et GitHub.",
    ],
  },
  {
    id: 2,
    role: "Développeuse — Stagiaire",
    entreprise: "GETECH",
    periode: "Mars 2025 — Juin 2025",
    actuel: false,
    description: [
      "Réalisation de projets web en JavaScript, PHP et MySQL.",
      "Participation au développement d'applications de gestion.",
    ],
  },
];

const Experiences = () => {
  return (
    <section id="experiences" className="bg-surface border-y border-line">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <p className="text-accent font-mono text-sm mb-2 fade">// parcours</p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-12 fade">Expériences</h2>

        <div className="relative border-l-2 border-line ml-3 space-y-10">
          {experiences.map((exp) => (
            <div key={exp.id} className="fade relative pl-8">
              <span
                className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full ring-4 ring-surface ${
                  exp.actuel ? "bg-accent" : "bg-line"
                }`}
              ></span>

              <div className="rounded-2xl border border-line bg-card p-6 card-hover">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                  <span
                    className={`text-xs font-mono px-2 py-1 rounded ${
                      exp.actuel ? "text-accent2 bg-accent2/10" : "text-muted bg-line/40"
                    }`}
                  >
                    {exp.periode}
                  </span>
                </div>
                <p className="text-sm font-semibold text-accent mb-3">{exp.entreprise}</p>
                <ul className="text-sm text-muted space-y-1 list-disc list-inside">
                  {exp.description.map((desc, index) => (
                    <li key={index}>{desc}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experiences;
