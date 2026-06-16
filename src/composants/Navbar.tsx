const links = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À propos" },
  { href: "#competences", label: "Compétences" },
  { href: "#experiences", label: "Expériences" },
  { href: "#projets", label: "Projets" },
];

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-base/80 border-b border-line">
      <nav className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <a href="#accueil" className="flex items-center gap-2 font-extrabold text-lg tracking-tight">
          <span className="grid place-items-center w-8 h-8 rounded-lg bg-accent/15 text-accent font-mono">
            &lt;/&gt;
          </span>
          GRACE<span className="text-accent">DEV</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-link hover:text-white">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent/90 transition"
        >
          Me contacter
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
