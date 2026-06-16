import img from "../assets/IMG-20250623-WA0007.jpg";

const Home = () => {
  return (
    <section id="accueil" className="glow">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        
        <div className="fade">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-accent2 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            Disponible pour des opportunités
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-white">
            Bonjour, je suis
            <br />
            <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">
              Grace
            </span>
          </h1>

          <p className="mt-5 text-base md:text-lg text-muted max-w-md leading-relaxed">
            Développeuse web <strong className="text-slate-200">frontend &amp; backend</strong> junior.
            Je conçois des interfaces propres et des applications fonctionnelles avec React, TypeScript et Node.js.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projets"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent/90 transition"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 text-sm font-semibold text-slate-200 hover:border-accent transition"
            >
              Me contacter
            </a>
          </div>

          
          <div className="mt-8 flex items-center gap-5 text-muted">
            <a href="#" aria-label="GitHub" title="Remplacez par votre lien GitHub" className="hover:text-white transition">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 4.6 18 4.9 18 4.9c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5Z" />
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn" title="Remplacez par votre lien LinkedIn" className="hover:text-white transition">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
              </svg>
            </a>
            <a href="mailto:gracehouedanou63@gmail.com" aria-label="Email" title="gracehouedanou63@gmail.com" className="hover:text-white transition">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
            </a>
          </div>
        </div>

      
        <div className="fade flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-accent/30 to-accent2/30 blob blur-2xl"></div>
            <img
              src={img}
              alt="Portrait de Grace"
              className="relative w-64 h-64 md:w-80 md:h-80 object-cover blob border-4 border-line shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
