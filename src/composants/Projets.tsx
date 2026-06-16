
import imgEglise from "../assets/projects/eglise.svg";
import img3 from "../assets/projects/3.png";
import imgGala from "../assets/projects/imgGala.png";
import imStyle from "../assets/projects/imStyle.png";
import imgAlgoryx from "../assets/projects/algoryx.svg";
const projets = [
  {
    id: 1,
    title: "La Magie du Soir — Gala 2026",
    description:
      "Site officiel d'un gala événementiel : présentation de la soirée, mise en avant de l'imaginaire africain sur la scène mondiale, dans une interface immersive.",
    technologies: ["React", "Tailwind", "Vercel"],
    image: imgGala,
    github: "https://github.com/G2003-grace/la_magie_du_soir.git", 
    demo: "https://la-magie-du-soir.vercel.app/",
  },
  {
    id: 2,
    title: "Stylisme",
    description:
      "Site vitrine pour un service de stylisme et de mode : présentation des créations et des prestations, dans une interface responsive et soignée.",
    technologies: ["React", "Tailwind", "Vercel"],
    image: imStyle,
    github: "https://github.com/G2003-grace/stylisme.git",
    demo: "https://stylisme.vercel.app/",
  },
  {
    id: 3,
    title: "Site de l'église — Assemblées de Dieu",
    description:
      "Site web pour le Temple la « Bénédiction » d'Akassato (Assemblées de Dieu) : présentation de l'église, de ses activités et de sa communauté. Déployé en ligne.",
    technologies: ["React", "Tailwind", "Vercel"],
    image: imgEglise,
    github: "https://github.com/G2003-grace/gestioneglise.git",
    demo: "https://gestioneglise.vercel.app/",
  },
  {
    id: 4,
    title: "Algoryx Technologie",
    description:
      "Site vitrine d'un cabinet de conseil IT accompagnant les directions IT et métier sur toute la chaîne de valeur : Cloud, Cybersécurité, IAM, IA, Blockchain, IoT et Formation.",
    technologies: ["React", "Tailwind", "Vercel"],
    image: imgAlgoryx,
    github: "https://github.com/novekai/algoryx-technologie",
    demo: "https://algoryx-technologie.vercel.app/fr",
  },
  
  {
    id: 5,
    title: "StaffFlow — Gestion du personnel",
    description:
      "Application web de gestion du personnel : suivi des employés et de leurs informations, dans une interface claire et responsive. Déployée en ligne.",
    technologies: ["React", "Tailwind", "Vercel"],
    image: img3,
    github: "https://github.com/G2003-grace/staffflow.git", 
    demo: "https://staffflow-steel.vercel.app/",
  },
  
];

const IconGithub = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 4.6 18 4.9 18 4.9c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5Z" />
  </svg>
);

const IconExternal = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);

const Projets = () => {
  return (
    <section id="projets">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <p className="text-accent font-mono text-sm mb-2 fade">// réalisations</p>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white fade">Mes projets</h2>
          <p className="text-sm text-muted fade max-w-sm">
            Une sélection de projets réalisés durant ma formation et mes stages.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projets.map((projet) => (
            <article
              key={projet.id}
              className="fade card-hover group rounded-2xl border border-line bg-card overflow-hidden flex flex-col"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={projet.image}
                  alt={`Aperçu du projet ${projet.title}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-lg text-white mb-1">{projet.title}</h3>
                <p className="text-sm text-muted leading-relaxed flex-1">{projet.description}</p>

                <div className="flex flex-wrap gap-2 my-4">
                  {projet.technologies.map((tech) => (
                    <span key={tech} className="text-xs font-mono rounded-full bg-accent/10 text-accent px-2.5 py-1">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 border-t border-line mt-auto pt-4">
                  <a
                    href={projet.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 hover:text-accent transition"
                  >
                    <IconGithub />
                    Code
                  </a>
                  <a
                    href={projet.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 hover:text-accent transition"
                  >
                    <IconExternal />
                    Démo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

       
        
      </div>
    </section>
  );
};

export default Projets;
