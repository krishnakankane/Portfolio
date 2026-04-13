import { motion, type Variants } from "framer-motion";

interface Tech {
  name: string;
  category: string;
  color: string;
  bg: string;
  icon: React.ReactNode;
}

function JavaIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.070-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.476 3.618-.476s-.637.272-.898.517c-3.619.952-10.615.508-8.603-.502 1.703-.844 1.657-.889 1.657-.889M17.116 17.584c3.678-1.909 1.977-3.744.790-3.498-.290.061-.420.114-.420.114s.108-.169.314-.242c2.343-.823 4.145 2.429-.758 3.717 0-.001.057-.051.074-.091M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c3.533.226 8.951-.125 9.081-1.800 0 0-.247.634-2.917 1.137-3.010.569-6.727.503-8.927.138 0-.001.452.373 2.763.525"/>
    </svg>
  );
}

function GitIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.608-.406-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"/>
    </svg>
  );
}

function ThreadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
    </svg>
  );
}

function NetworkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="6" height="6" rx="1"/>
      <rect x="16" y="2" width="6" height="6" rx="1"/>
      <rect x="9" y="16" width="6" height="6" rx="1"/>
      <path d="M5 8v3c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V8"/>
      <path d="M12 14v2"/>
    </svg>
  );
}

function OOPIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="8.5" y="14" width="7" height="7" rx="1"/>
      <path d="M6.5 10v1.5a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V10"/>
      <line x1="12" y1="11.5" x2="12" y2="14"/>
    </svg>
  );
}

function JsonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/>
      <path d="M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1"/>
    </svg>
  );
}

function FileIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="8" y1="13" x2="16" y2="13"/>
      <line x1="8" y1="17" x2="16" y2="17"/>
    </svg>
  );
}

function DSAIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" x2="22" y1="12" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  );
}

function AIIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/>
      <circle cx="8.5" cy="13.5" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="15.5" cy="13.5" r="1.5" fill="currentColor" stroke="none"/>
      <path d="M8 18h8"/>
    </svg>
  );
}

function LinuxIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/>
      <path d="M8 21h8M12 17v4"/>
    </svg>
  );
}

const technologies: Tech[] = [
  { name: "Java", category: "Language", color: "border-[#f89820] text-[#f89820]", bg: "bg-[#f89820]/10", icon: <JavaIcon /> },
  { name: "OOP", category: "Principles", color: "border-primary text-primary", bg: "bg-primary/10", icon: <OOPIcon /> },
  { name: "Multithreading", category: "Concurrency", color: "border-violet-400 text-violet-400", bg: "bg-violet-400/10", icon: <ThreadIcon /> },
  { name: "Socket Programming", category: "Networking", color: "border-sky-400 text-sky-400", bg: "bg-sky-400/10", icon: <NetworkIcon /> },
  { name: "JSON", category: "Data Format", color: "border-yellow-400 text-yellow-400", bg: "bg-yellow-400/10", icon: <JsonIcon /> },
  { name: "File I/O", category: "Storage", color: "border-emerald-400 text-emerald-400", bg: "bg-emerald-400/10", icon: <FileIcon /> },
  { name: "Data Structures", category: "CS Fundamentals", color: "border-orange-400 text-orange-400", bg: "bg-orange-400/10", icon: <DSAIcon /> },
  { name: "REST APIs", category: "Architecture", color: "border-pink-400 text-pink-400", bg: "bg-pink-400/10", icon: <GlobeIcon /> },
  { name: "AI Integration", category: "AI/ML", color: "border-cyan-400 text-cyan-400", bg: "bg-cyan-400/10", icon: <AIIcon /> },
  { name: "Git", category: "Version Control", color: "border-[#F05032] text-[#F05032]", bg: "bg-[#F05032]/10", icon: <GitIcon /> },
  { name: "Linux", category: "OS", color: "border-foreground text-foreground", bg: "bg-foreground/10", icon: <LinuxIcon /> },
];

export function TechStack() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <section id="skills" className="py-24 bg-card/20 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold font-mono"><span className="text-primary mr-2">02.</span>Tech Stack</h2>
          <div className="h-[1px] bg-border flex-grow max-w-md"></div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap gap-4"
        >
          {technologies.map((tech) => (
            <motion.div key={tech.name} variants={item}>
              <div className={`px-4 py-2 rounded-lg border ${tech.color} ${tech.bg} flex items-center gap-2 hover:-translate-y-1 hover:shadow-lg transition-transform cursor-default`}>
                <span className="shrink-0">{tech.icon}</span>
                <span className="font-bold text-sm">{tech.name}</span>
                <span className="text-[10px] uppercase tracking-wider opacity-70 px-2 py-0.5 rounded bg-background/50 border border-current">
                  {tech.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
