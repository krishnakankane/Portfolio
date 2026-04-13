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
      <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.07-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.476 3.618-.476s-.637.272-.898.517c-3.619.952-10.615.508-8.603-.502 1.703-.844 1.657-.889 1.657-.889M17.116 17.584c3.678-1.909 1.977-3.744.79-3.498-.29.061-.42.114-.42.114s.108-.169.314-.242c2.343-.823 4.145 2.429-.758 3.717 0-.001.057-.051.074-.091M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c3.533.226 8.951-.125 9.081-1.8 0 0-.247.634-2.917 1.137-3.01.569-6.727.503-8.927.138 0-.001.452.373 2.763.525"/>
    </svg>
  );
}

function CppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.109c-3.92 0-7.109-3.189-7.109-7.109S8.08 4.891 12 4.891a7.133 7.133 0 0 1 6.156 3.552l-3.076 1.781A3.567 3.567 0 0 0 12 8.445c-1.96 0-3.554 1.595-3.554 3.555S10.04 15.555 12 15.555a3.57 3.57 0 0 0 3.08-1.778l3.077 1.78A7.135 7.135 0 0 1 12 19.109zm7.109-6.714h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z"/>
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

function SpringIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M21.8537 1.4158a10.4504 10.4504 0 0 1-1.284 2.2471A11.9666 11.9666 0 1 0 3.8518 20.7757l.4445.3951a11.9543 11.9543 0 0 0 19.6316-8.2971c.3457-2.9039-.3673-6.7581-2.0742-11.459zM5.5805 20.8289a1.3174 1.3174 0 1 1-.1221-1.8611 1.3174 1.3174 0 0 1 .1221 1.8611zm14.434-5.5617c-3.4444 4.5499-10.8321 2.9879-15.4822 3.4815 0 0-.8341.0508-.1685-.5592 0 0 2.3892-.8107 5.4714-1.121-5.7944-2.3657-10.2413-8.3944-3.8946-14.2227 0 0 1.7882 3.7226 7.1619 5.5974 2.5504.8704 5.3515 1.0607 7.9985.5387 2.1745-.4289 4.5063-1.5196 6.1575-3.0963 0 0 .5592 4.5499-7.212 9.9816z"/>
    </svg>
  );
}

function AWSIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576a.342.342 0 0 1 .056.176c0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.382-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.483.483 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.839.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.43-.287-.862-.415l-1.237-.383c-.622-.2-1.084-.486-1.373-.862a2.052 2.052 0 0 1-.43-1.278c0-.367.08-.694.24-.973.16-.28.375-.518.646-.71.272-.2.575-.343.918-.44a3.757 3.757 0 0 1 1.637-.063c.239.048.455.104.647.168.192.064.343.128.463.192.12.056.207.12.255.176a.553.553 0 0 1 .112.344v.375c0 .168-.064.256-.183.256a.84.84 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.814.072-1.06.224a.745.745 0 0 0-.375.678c0 .208.072.383.224.527.151.144.455.288.902.423l1.214.383c.614.192 1.06.463 1.325.814.264.35.399.748.399 1.19 0 .375-.08.71-.23 1.005-.152.295-.36.543-.63.742a2.75 2.75 0 0 1-.95.463 4.08 4.08 0 0 1-1.197.167z"/>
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

function DSAIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  );
}

function BackendIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2"/>
      <rect x="2" y="14" width="20" height="8" rx="2"/>
      <line x1="6" x2="6.01" y1="6" y2="6"/>
      <line x1="6" x2="6.01" y1="18" y2="18"/>
    </svg>
  );
}

function MicroservicesIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <circle cx="4" cy="6" r="2"/>
      <circle cx="20" cy="6" r="2"/>
      <circle cx="4" cy="18" r="2"/>
      <circle cx="20" cy="18" r="2"/>
      <line x1="9.5" y1="10.5" x2="5.5" y2="7.5"/>
      <line x1="14.5" y1="10.5" x2="18.5" y2="7.5"/>
      <line x1="9.5" y1="13.5" x2="5.5" y2="16.5"/>
      <line x1="14.5" y1="13.5" x2="18.5" y2="16.5"/>
    </svg>
  );
}

function FrontendIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/>
      <path d="M8 21h8M12 17v4"/>
    </svg>
  );
}

function HTMLIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>
    </svg>
  );
}

function CSSIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/>
    </svg>
  );
}

function JSIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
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

function AIIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/>
      <circle cx="8.5" cy="13.5" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="15.5" cy="13.5" r="1.5" fill="currentColor" stroke="none"/>
    </svg>
  );
}

const technologies: Tech[] = [
  { name: "Java", category: "Language", color: "border-[#f89820] text-[#f89820]", bg: "bg-[#f89820]/10", icon: <JavaIcon /> },
  { name: "C++", category: "Language", color: "border-[#00599C] text-[#00599C]", bg: "bg-[#00599C]/10", icon: <CppIcon /> },
  { name: "JavaScript", category: "Language", color: "border-[#F7DF1E] text-[#F7DF1E]", bg: "bg-[#F7DF1E]/10", icon: <JSIcon /> },
  { name: "HTML", category: "Markup", color: "border-[#E34F26] text-[#E34F26]", bg: "bg-[#E34F26]/10", icon: <HTMLIcon /> },
  { name: "CSS", category: "Styling", color: "border-[#1572B6] text-[#1572B6]", bg: "bg-[#1572B6]/10", icon: <CSSIcon /> },
  { name: "DSA", category: "CS Fundamentals", color: "border-orange-400 text-orange-400", bg: "bg-orange-400/10", icon: <DSAIcon /> },
  { name: "OOP", category: "Principles", color: "border-primary text-primary", bg: "bg-primary/10", icon: <OOPIcon /> },
  { name: "Backend", category: "Domain", color: "border-violet-400 text-violet-400", bg: "bg-violet-400/10", icon: <BackendIcon /> },
  { name: "Frontend", category: "Domain", color: "border-cyan-400 text-cyan-400", bg: "bg-cyan-400/10", icon: <FrontendIcon /> },
  { name: "Spring Boot", category: "Framework", color: "border-[#6DB33F] text-[#6DB33F]", bg: "bg-[#6DB33F]/10", icon: <SpringIcon /> },
  { name: "Microservices", category: "Architecture", color: "border-pink-400 text-pink-400", bg: "bg-pink-400/10", icon: <MicroservicesIcon /> },
  { name: "AWS", category: "Cloud", color: "border-[#FF9900] text-[#FF9900]", bg: "bg-[#FF9900]/10", icon: <AWSIcon /> },
  { name: "Multithreading", category: "Concurrency", color: "border-yellow-400 text-yellow-400", bg: "bg-yellow-400/10", icon: <ThreadIcon /> },
  { name: "Socket Programming", category: "Networking", color: "border-sky-400 text-sky-400", bg: "bg-sky-400/10", icon: <NetworkIcon /> },
  { name: "AI Integration", category: "AI/ML", color: "border-emerald-400 text-emerald-400", bg: "bg-emerald-400/10", icon: <AIIcon /> },
  { name: "Git", category: "Version Control", color: "border-[#F05032] text-[#F05032]", bg: "bg-[#F05032]/10", icon: <GitIcon /> },
];

export function TechStack() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06 }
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
          className="flex flex-wrap gap-3"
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
