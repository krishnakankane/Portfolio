import { Link } from "wouter";
import { Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="glass-panel p-12 rounded-xl max-w-md w-full text-center space-y-6">
        <Terminal className="w-16 h-16 text-destructive mx-auto mb-4" />
        <h1 className="text-6xl font-bold font-mono text-foreground">404</h1>
        <h2 className="text-xl font-mono text-muted-foreground">Page Not Found</h2>
        <div className="p-4 bg-secondary rounded font-mono text-sm text-left border border-border">
          <span className="text-destructive">Error:</span> Route handler not defined for current path.
        </div>
        <Link 
          href="/" 
          className="inline-block w-full py-3 bg-primary/20 text-primary border border-primary/30 rounded font-mono hover:bg-primary/30 transition-colors mt-4"
        >
          Return to root
        </Link>
      </div>
    </div>
  );
}
