const cartes = [
  {
    id: 1,
    title: "Développement Frontend",
    description:
      "Je construis des interfaces réactives et accessibles avec React, TypeScript et Tailwind CSS.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Développement Backend",
    description:
      "Je développe la logique serveur et la gestion de données avec Node.js, PHP et des bases de données relationnelles.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        <path d="M3 12a9 3 0 0 0 18 0" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Conception d'interfaces",
    description:
      "Je transforme des maquettes en interfaces soignées, responsive et centrées sur l'expérience utilisateur.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
  },
];

const About = () => {
  return (
    <section id="apropos" className="bg-surface border-y border-line">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <p className="text-accent font-mono text-sm mb-2 fade">// à propos</p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-12 fade">Qui suis-je&nbsp;?</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {cartes.map((carte) => (
            <article key={carte.id} className="fade card-hover rounded-2xl border border-line bg-card p-6">
              <div className="w-11 h-11 grid place-items-center rounded-xl bg-accent/15 text-accent mb-4">
                {carte.icon}
              </div>
              <h3 className="font-bold text-lg text-white mb-2">{carte.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{carte.description}</p>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-3xl text-muted leading-relaxed fade">
          Actuellement développeuse stagiaire chez <strong className="text-slate-200">NOVEK&nbsp;AI</strong>, je me forme
          en continu sur l'écosystème JavaScript moderne. Curieuse et rigoureuse, j'aime résoudre des problèmes concrets
          et livrer un code lisible et maintenable.
        </p>
      </div>
    </section>
  );
};

export default About;
