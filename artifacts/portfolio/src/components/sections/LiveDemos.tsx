import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Code, AlertCircle, CheckCircle2, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

function JsonFormatter() {
  const [input, setInput] = useState('{\n  "status": "success",\n"data": {"id":1, "name":"Alex"}\n}');
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const formatJson = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setError("");
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
    }
  };

  const minifyJson = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError("");
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
    }
  };

  return (
    <div className="glass-panel rounded-xl overflow-hidden flex flex-col h-[500px]">
      <div className="bg-secondary/50 px-4 py-3 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-2 font-mono text-sm">
          <Code className="w-4 h-4 text-primary" />
          <span>JSON_Formatter.exe</span>
        </div>
        <div className="flex gap-2">
          <button onClick={minifyJson} className="px-3 py-1 text-xs font-mono bg-background border border-border rounded hover:border-primary hover:text-primary transition-colors">Minify</button>
          <button onClick={formatJson} className="px-3 py-1 text-xs font-mono bg-primary/20 text-primary border border-primary/30 rounded hover:bg-primary/30 transition-colors flex items-center gap-1">
            <Play className="w-3 h-3" /> Run
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 flex-grow min-h-0 divide-y md:divide-y-0 md:divide-x divide-border">
        <textarea 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full h-full p-4 bg-background/50 font-mono text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary/50"
          spellCheck={false}
        />
        <div className="relative w-full h-full bg-black/50 p-4 overflow-auto font-mono text-sm">
          {error ? (
            <div className="text-destructive flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span className="break-all">{error}</span>
            </div>
          ) : (
            <pre className="text-indigo-300 whitespace-pre-wrap break-all">{output}</pre>
          )}
          {!output && !error && (
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground italic">
              // Output will appear here
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ApiTester() {
  const [url, setUrl] = useState("/api/healthz");
  const [method, setMethod] = useState("GET");
  const [body, setBody] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [status, setStatus] = useState<{code: number, text: string} | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    setLoading(true);
    setResponse(null);
    setStatus(null);
    
    try {
      const options: RequestInit = { method };
      if (method !== "GET" && method !== "HEAD") {
        options.body = body;
        options.headers = { "Content-Type": "application/json" };
      }
      
      const res = await fetch(url, options);
      setStatus({ code: res.status, text: res.statusText });
      
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const data = await res.json();
        setResponse(JSON.stringify(data, null, 2));
      } else {
        const text = await res.text();
        setResponse(text || "// Empty response body");
      }
    } catch (e) {
      setStatus({ code: 0, text: "Network Error" });
      setResponse((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel rounded-xl overflow-hidden flex flex-col h-[500px]">
      <div className="bg-secondary/50 px-4 py-3 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-2 font-mono text-sm">
          <Terminal className="w-4 h-4 text-primary" />
          <span>REST_Client.sh</span>
        </div>
      </div>
      <div className="p-4 border-b border-border bg-background/30 space-y-3">
        <div className="flex gap-2">
          <select 
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="bg-card border border-border rounded px-3 py-2 font-mono text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40"
          >
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>
          <input 
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://api.example.com/v1/users"
            className="flex-grow bg-background border border-border rounded px-3 py-2 font-mono text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="px-4 py-2 bg-primary/20 text-primary border border-primary/30 rounded font-semibold text-sm hover:bg-primary/30 disabled:opacity-50 transition-colors flex items-center gap-2"
          >
            {loading ? <span className="animate-spin">◷</span> : "Send"}
          </button>
        </div>
        {(method !== "GET" && method !== "HEAD") && (
          <textarea 
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder='{"key": "value"}'
            className="w-full h-24 bg-background border border-border rounded p-3 font-mono text-sm resize-none focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40"
          />
        )}
      </div>
      <div className="flex-grow bg-black/50 p-4 overflow-auto font-mono text-sm relative">
        {status && (
          <div className={cn(
            "mb-3 inline-flex items-center gap-2 px-2 py-1 rounded text-xs border",
            status.code >= 200 && status.code < 300 ? "bg-primary/10 text-primary border-primary/20" : 
            status.code >= 400 ? "bg-red-500/10 text-red-400 border-red-500/20" : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
          )}>
            {status.code >= 200 && status.code < 300 ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
            Status: {status.code} {status.text}
          </div>
        )}
        
        {response ? (
          <pre className="text-gray-300 whitespace-pre-wrap break-all">{response}</pre>
        ) : (
           <div className="absolute inset-0 flex items-center justify-center text-muted-foreground italic">
             // Response will appear here
           </div>
        )}
      </div>
    </div>
  );
}

export function LiveDemos() {
  const [activeTab, setActiveTab] = useState<"json" | "api">("api");

  return (
    <section id="demos" className="py-24 bg-card/10 border-y border-border relative overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <h2 className="text-3xl font-bold font-mono"><span className="text-primary mr-2">04.</span>Live Sandbox</h2>
              <div className="hidden md:block h-[1px] bg-border w-32"></div>
            </div>
            <p className="text-muted-foreground">Test drive some utility widgets running entirely in your browser.</p>
          </div>
          
          <div className="flex p-1 bg-secondary rounded-lg border border-border w-fit">
            <button
              onClick={() => setActiveTab("api")}
              className={cn(
                "px-4 py-2 rounded-md font-mono text-sm transition-all",
                activeTab === "api" ? "bg-card text-primary shadow-sm border border-border" : "text-muted-foreground hover:text-foreground"
              )}
            >
              REST Client
            </button>
            <button
              onClick={() => setActiveTab("json")}
              className={cn(
                "px-4 py-2 rounded-md font-mono text-sm transition-all",
                activeTab === "json" ? "bg-card text-primary shadow-sm border border-border" : "text-muted-foreground hover:text-foreground"
              )}
            >
              JSON Parser
            </button>
          </div>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "api" ? <ApiTester /> : <JsonFormatter />}
        </motion.div>
      </div>
    </section>
  );
}
