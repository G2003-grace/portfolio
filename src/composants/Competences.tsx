import imgHTML from "../assets/techno/html.png";
import imgCSS from "../assets/techno/css.png";
import imgJS from "../assets/techno/js.png";
import imgTS from "../assets/techno/typescript.svg";
import imgREACT from "../assets/techno/react.png";
import imgNEXT from "../assets/techno/next-js.webp";
import imgNODE from "../assets/techno/node-js.png";
import imgTAILWIND from "../assets/techno/tailwind.png";

const competences = [
  { id: 1, name: "HTML5", image: imgHTML },
  { id: 2, name: "CSS3", image: imgCSS },
  { id: 3, name: "JavaScript", image: imgJS },
  { id: 4, name: "TypeScript", image: imgTS },
  { id: 5, name: "React", image: imgREACT },
  { id: 6, name: "Next.js", image: imgNEXT },
  { id: 7, name: "Node.js", image: imgNODE },
  { id: 8, name: "Tailwind CSS", image: imgTAILWIND },
  
];

const Competences = () => {
  return (
    <section id="competences">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <p className="text-accent font-mono text-sm mb-2 fade">// compétences</p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-12 fade">Stack technique</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {competences.map((c) => (
            <div
              key={c.id}
              className="fade card-hover flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-4"
            >
              <img src={c.image} alt={c.name} className="w-8 h-8 object-contain" />
              <span className="font-semibold text-sm">{c.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Competences;
