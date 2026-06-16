const Contact = () => {
  return (
    <section id="contact" className="bg-surface border-t border-line">
      <div className="max-w-3xl mx-auto px-5 md:px-8 py-20 text-center">
        <p className="text-accent font-mono text-sm mb-2 fade">// contact</p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 fade">Travaillons ensemble</h2>
        <p className="text-muted max-w-xl mx-auto mb-8 fade">
          Vous avez un projet, un stage ou une opportunité&nbsp;? Je serais ravie d'échanger. N'hésitez pas à me
          contacter.
        </p>
        <div className="fade flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="mailto:gracehouedanou63@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent/90 transition"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
            gracehouedanou63@gmail.com
          </a>
          <a
            href="tel:+2290156760559"
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-6 py-3.5 text-sm font-semibold text-slate-200 hover:border-accent transition"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
            </svg>
            +229 01 56 76 05 59
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
