import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold font-mono"><span className="text-primary mr-2">01.</span>About Me</h2>
            <div className="h-[1px] bg-border flex-grow max-w-md"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
            <div className="md:col-span-3 space-y-6 text-muted-foreground leading-relaxed text-lg">
              <p>
                Hello! I'm Krishna, an engineering student and full stack developer who enjoys building things that live on the internet — from pixel-perfect UIs to the APIs and infrastructure powering them behind the scenes.
              </p>
              <p>
                I work across the entire stack: crafting responsive frontends with HTML, CSS, and JavaScript, building backend systems in Java and Spring Boot, and exploring cloud-native architectures with AWS and microservices patterns.
              </p>
              <p>
                I'm passionate about writing clean, efficient code, solving real-world problems, and always picking up new technologies along the way.
              </p>

              <div className="glass-panel p-6 rounded-xl hover:border-primary/50 transition-colors">
                <Terminal className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-4">My Philosophy</h3>
                <ul className="space-y-3 font-mono text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">❯</span>
                    <span>Write code for humans first, machines second.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">❯</span>
                    <span>A well-designed API is like a good joke — it shouldn't need explaining.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">❯</span>
                    <span>The best UI is one users never have to think about.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">❯</span>
                    <span>Always be learning — the stack changes, curiosity doesn't.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-2 flex justify-center md:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative group"
              >
                <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-2xl opacity-40 group-hover:opacity-70 transition-opacity" />
                <div className="relative rounded-2xl overflow-hidden border-2 border-border group-hover:border-primary/50 transition-colors shadow-2xl">
                  <img
                    src={`${import.meta.env.BASE_URL}krishna.jpg`}
                    alt="Krishna Kankane"
                    className="w-full max-w-xs object-cover aspect-[3/4]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-mono text-sm text-primary font-bold">Krishna Kankane</p>
                    <p className="font-mono text-xs text-muted-foreground">Full Stack Developer</p>
                  </div>
                </div>
                <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border-2 border-primary/20 -z-10 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
