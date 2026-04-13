import { motion } from "framer-motion";
import { Terminal, Code2, Database, Server } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-sm">
                <Terminal className="w-4 h-4" />
                <span>System Online</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                Hi, I'm <span className="text-foreground">Krishna</span>.
                <br />
                <span className="text-muted-foreground">Full Stack</span> <span className="text-primary text-glow">Developer</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground max-w-lg leading-relaxed">
                I build end-to-end web applications — from responsive frontends and robust APIs to scalable microservices and cloud infrastructure.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] transition-all flex items-center gap-2"
              >
                <Code2 className="w-5 h-5" />
                View Projects
              </button>
              <button 
                onClick={() => document.querySelector('#github')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 rounded-md bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 border border-border transition-all flex items-center gap-2"
              >
                <Server className="w-5 h-5" />
                GitHub Stats
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="glass-panel rounded-xl overflow-hidden shadow-2xl hover-box-glow transition-shadow duration-500">
              <div className="bg-secondary/50 px-4 py-3 flex items-center gap-2 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-destructive/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-primary/80" />
                <div className="ml-4 font-mono text-xs text-muted-foreground">server.ts</div>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
                <pre><code className="language-typescript">
<span className="text-purple-400">import</span> { '{' } <span className="text-blue-400">Server</span> { '}' } <span className="text-purple-400">from</span> <span className="text-green-400">'@infrastructure/core'</span>;
<span className="text-purple-400">import</span> { '{' } <span className="text-blue-400">Database</span> { '}' } <span className="text-purple-400">from</span> <span className="text-green-400">'@database/postgres'</span>;

<span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = { '{' }
  name: <span className="text-green-400">'Krishna Kankane'</span>,
  role: <span className="text-green-400">'Full Stack Developer'</span>,
  focus: [<span className="text-green-400">'Frontend'</span>, <span className="text-green-400">'Backend'</span>, <span className="text-green-400">'Cloud'</span>],
  caffeineLevel: <span className="text-orange-400">100</span>,
{ '}' };

<span className="text-purple-400">async function</span> <span className="text-blue-400">bootstrap</span>() { '{' }
  <span className="text-purple-400">const</span> db = <span className="text-purple-400">await</span> Database.<span className="text-yellow-200">connect</span>();
  <span className="text-purple-400">const</span> app = <span className="text-purple-400">new</span> Server(db);
  
  app.<span className="text-yellow-200">registerServices</span>(developer.focus);
  
  <span className="text-purple-400">await</span> app.<span className="text-yellow-200">listen</span>(<span className="text-orange-400">8080</span>, () =&gt; { '{' }
    <span className="text-blue-400">console</span>.<span className="text-yellow-200">log</span>(<span className="text-green-400">\`System ready. Listening for connections...\`</span>);
  { '}' });
{ '}' }

bootstrap();
                </code></pre>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
