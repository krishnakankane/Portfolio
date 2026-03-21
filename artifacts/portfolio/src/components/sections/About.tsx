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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-muted-foreground leading-relaxed text-lg">
            <div className="space-y-6">
              <p>
                Hello! I'm Alex, a software engineer who enjoys building things that live on the internet's invisible infrastructure. My interest in backend development started back in 2018 when I realized I was more fascinated by how databases worked than how to center a div.
              </p>
              <p>
                Fast-forward to today, and I've had the privilege of building high-performance APIs for massive enterprise applications, designing real-time data pipelines, and architecting scalable microservices deployed on Kubernetes.
              </p>
              <p>
                My main focus these days is building accessible, inclusive, and exceptionally performant distributed systems at scale.
              </p>
            </div>
            
            <div className="relative">
              <div className="glass-panel p-6 rounded-xl relative z-10 hover:border-primary/50 transition-colors group">
                <Terminal className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">My Philosophy</h3>
                <ul className="space-y-4 font-mono text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">❯</span>
                    <span>Write code for humans first, machines second.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">❯</span>
                    <span>A well-designed API is like a good joke - it shouldn't need explaining.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">❯</span>
                    <span>Monitoring and logs are features, not afterthoughts.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">❯</span>
                    <span>Always sanitize inputs. Little Bobby Tables taught us well.</span>
                  </li>
                </ul>
              </div>
              {/* Decorative square behind */}
              <div className="absolute inset-0 border-2 border-primary/20 rounded-xl translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
