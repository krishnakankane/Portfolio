import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Multithreaded Web Server",
    description: "A high-performance web server built in Java using raw socket programming and a custom thread pool. Handles concurrent HTTP requests with worker threads, demonstrating low-level networking and OS concurrency concepts.",
    tech: ["Java", "Socket Programming", "Thread Pool", "HTTP"],
    github: "https://github.com/krishnakankane/Webserver-Multithreading",
    demo: null,
    tags: ["java", "multithreading", "socket-programming"],
  },
  {
    title: "Train Ticket Booking System",
    description: "A full-featured backend for a train ticket reservation system with user authentication (sign up / log in), seat booking, and JSON-based persistent storage. Demonstrates OOP design, file handling, and backend data flow.",
    tech: ["Java", "OOP", "JSON", "File I/O"],
    github: "https://github.com/krishnakankane/Ticket-Booking-System",
    demo: null,
    tags: ["java", "oop", "json"],
  },
  {
    title: "Fintrack AI",
    description: "An AI-powered personal finance tracker that helps users manage expenses, visualize spending patterns, and receive smart budget recommendations — built to explore the intersection of AI and practical financial tooling.",
    tech: ["AI", "Finance", "Data Analysis"],
    github: "https://github.com/krishnakankane/Fintrack-Ai",
    demo: null,
    tags: ["ai", "finance"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold font-mono"><span className="text-primary mr-2">03.</span>Featured Work</h2>
            <div className="h-[1px] bg-border flex-grow max-w-md"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-panel p-6 rounded-xl flex flex-col h-full hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_10px_30px_-15px_rgba(99,102,241,0.35)] transition-all duration-300"
              >
                <div className="flex justify-between items-center mb-6">
                  <FolderGit2 className="w-10 h-10 text-primary" />
                  <div className="flex gap-4">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" title="View on GitHub">
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" title="Live Demo">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm flex-grow mb-6 leading-relaxed">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-primary/80 mt-auto">
                  {project.tech.map(t => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
