import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Linkedin, User, Mail, Phone, MessageSquare, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

type FormState = "idle" | "loading" | "success" | "error";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch(`${BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      const data = await res.json() as { message?: string; error?: string };
      if (res.ok) {
        setStatus("success");
        setFeedback(data.message ?? "Message sent!");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
        setFeedback(data.error ?? "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setFeedback("Could not reach the server. Please try again.");
    }
  };

  const inputClass =
    "w-full bg-card/50 border border-border rounded-lg px-4 py-3 text-sm font-mono placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all";

  return (
    <section id="contact" className="py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block mb-4 text-primary font-mono tracking-widest text-sm">
            <span className="mr-2">05.</span>Get In Touch
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's Connect</h2>

          <p className="text-muted-foreground text-lg mb-10 leading-relaxed max-w-2xl">
            I'm open to new opportunities, collaborations, or just a good tech conversation. Drop me a message and I'll get back to you!
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-panel rounded-xl p-10 flex flex-col items-center justify-center text-center gap-4 h-full min-h-[320px]"
                >
                  <CheckCircle className="w-16 h-16 text-primary" />
                  <h3 className="text-2xl font-bold">Message Received!</h3>
                  <p className="text-muted-foreground">{feedback}</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 px-6 py-2 border border-primary/40 text-primary rounded-lg font-mono text-sm hover:bg-primary/10 transition-colors"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-panel rounded-xl p-8 space-y-5">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      required
                      className={`${inputClass} pl-10`}
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      required
                      className={`${inputClass} pl-10`}
                    />
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      required
                      className={`${inputClass} pl-10`}
                    />
                  </div>

                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Your message (optional)"
                      rows={4}
                      className={`${inputClass} pl-10 resize-none`}
                    />
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 text-destructive text-sm font-mono">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {feedback}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 hover:shadow-[0_0_25px_rgba(99,102,241,0.4)] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-2 flex flex-col gap-6 justify-center">
              <div className="glass-panel rounded-xl p-6 space-y-4">
                <h3 className="text-lg font-bold font-mono text-primary mb-2">Find me on</h3>

                <a
                  href="https://www.linkedin.com/in/krishna-kankane-70b702388"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0A66C2]/10 border border-[#0A66C2]/30 flex items-center justify-center shrink-0">
                    <Linkedin className="w-5 h-5 text-[#0A66C2]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm group-hover:text-primary transition-colors">LinkedIn</p>
                    <p className="text-xs text-muted-foreground font-mono">@krishna-kankane</p>
                  </div>
                </a>

                <a
                  href="https://github.com/krishnakankane"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-foreground/5 border border-border flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm group-hover:text-primary transition-colors">GitHub</p>
                    <p className="text-xs text-muted-foreground font-mono">@krishnakankane</p>
                  </div>
                </a>
              </div>

              <div className="glass-panel rounded-xl p-6">
                <p className="text-sm text-muted-foreground font-mono leading-relaxed">
                  <span className="text-primary">$</span> Currently open to full-time roles, internships, and freelance projects.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
