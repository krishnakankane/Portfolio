import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Terminal, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Demos", href: "#demos" },
  { label: "GitHub", href: "#github" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-background/80 backdrop-blur-md border-border py-3 shadow-lg" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <Terminal className="w-6 h-6 text-primary group-hover:text-primary/80 transition-colors" />
          <span className="font-mono font-bold text-lg tracking-tight group-hover:text-primary transition-colors">
            KrishnaKankane<span className="text-primary animate-pulse">_</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => scrollTo(item.href)}
              className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors focus:outline-none"
            >
              <span className="text-primary/50 mr-1">~/</span>
              {item.label.toLowerCase()}
            </button>
          ))}
          <button 
            onClick={() => scrollTo("#contact")}
            className="px-4 py-2 font-mono text-sm font-medium bg-primary/10 text-primary border border-primary/30 rounded-md hover:bg-primary/20 hover:border-primary hover:shadow-[0_0_20px_rgba(99,102,241,0.35)] transition-all"
          >
            init_contact()
          </button>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-muted-foreground hover:text-primary transition-colors focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-b border-border overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className="text-left font-mono text-sm text-muted-foreground hover:text-primary p-2 rounded hover:bg-secondary/50 transition-colors"
                >
                  <span className="text-primary mr-2">$</span>
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => scrollTo("#contact")}
                className="w-full mt-2 px-4 py-3 font-mono text-sm text-primary border border-primary/30 rounded bg-primary/5 active:bg-primary/20 transition-colors"
              >
                Contact Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
