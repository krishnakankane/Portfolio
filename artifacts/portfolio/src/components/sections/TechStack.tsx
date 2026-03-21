import { motion, type Variants } from "framer-motion";

const technologies = [
  { name: "Node.js", category: "Runtime", color: "border-[#339933] text-[#339933]", bg: "bg-[#339933]/10" },
  { name: "TypeScript", category: "Language", color: "border-[#3178C6] text-[#3178C6]", bg: "bg-[#3178C6]/10" },
  { name: "Go", category: "Language", color: "border-[#00ADD8] text-[#00ADD8]", bg: "bg-[#00ADD8]/10" },
  { name: "PostgreSQL", category: "Database", color: "border-[#4169E1] text-[#4169E1]", bg: "bg-[#4169E1]/10" },
  { name: "Redis", category: "Cache", color: "border-[#DC382D] text-[#DC382D]", bg: "bg-[#DC382D]/10" },
  { name: "Docker", category: "DevOps", color: "border-[#2496ED] text-[#2496ED]", bg: "bg-[#2496ED]/10" },
  { name: "Kubernetes", category: "DevOps", color: "border-[#326CE5] text-[#326CE5]", bg: "bg-[#326CE5]/10" },
  { name: "AWS", category: "Cloud", color: "border-[#FF9900] text-[#FF9900]", bg: "bg-[#FF9900]/10" },
  { name: "GraphQL", category: "API", color: "border-[#E10098] text-[#E10098]", bg: "bg-[#E10098]/10" },
  { name: "Express.js", category: "Framework", color: "border-foreground text-foreground", bg: "bg-foreground/10" },
  { name: "REST APIs", category: "Architecture", color: "border-primary text-primary", bg: "bg-primary/10" },
  { name: "Linux", category: "OS", color: "border-yellow-500 text-yellow-500", bg: "bg-yellow-500/10" },
];

export function TechStack() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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
