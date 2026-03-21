import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contact" className="py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block mb-4 text-primary font-mono tracking-widest text-sm">
            <span className="mr-2">06.</span>What's Next?
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
          
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            I'm currently open to new opportunities. Whether you have a question about backend architecture, want to discuss a potential project, or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <a 
            href="mailto:hello@example.com" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-primary text-primary hover:bg-primary/10 rounded-md font-mono font-bold hover:shadow-[0_0_30px_rgba(99,102,241,0.35)] transition-all duration-300"
          >
            Say Hello
          </a>
        </motion.div>
      </div>
    </section>
  );
}
