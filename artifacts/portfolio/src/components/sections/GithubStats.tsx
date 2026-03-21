import { useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, GitFork, Star, Users, MapPin, Building, Link as LinkIcon, RefreshCw, AlertTriangle, Github, LogOut } from "lucide-react";
import { useGetGithub, useGetGithubConnectStatus } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#dea584",
  C: "#555555",
  "C++": "#f34b7d",
  Java: "#b07219",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Shell: "#89e051",
};

function ContributionGraph({
  contributions,
}: {
  contributions: Array<{ date: string; count: number; level: number }>;
}) {
  const weeks: Array<typeof contributions> = [];
  let week: typeof contributions = [];

  contributions.forEach((day, i) => {
    week.push(day);
    if (week.length === 7 || i === contributions.length - 1) {
      weeks.push(week);
      week = [];
    }
  });

  const levelColors = [
    "bg-white/5 border border-white/10",
    "bg-green-900/60",
    "bg-green-700/70",
    "bg-green-500/80",
    "bg-green-400",
  ];

  return (
    <div className="mt-2">
      <h4 className="text-sm font-mono text-muted-foreground mb-3">
        Contribution Activity (Last 365 Days)
      </h4>
      <div className="flex gap-[3px] overflow-x-auto pb-2">
        {weeks.map((wk, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {wk.map((day) => (
              <div
                key={day.date}
                title={`${day.date}: ${day.count} event${day.count !== 1 ? "s" : ""}`}
                className={cn(
                  "w-[10px] h-[10px] rounded-sm cursor-default transition-opacity hover:opacity-80",
                  levelColors[day.level] ?? levelColors[0]
                )}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-2 justify-end">
        <span className="text-xs text-muted-foreground">Less</span>
        {levelColors.map((c, i) => (
          <div key={i} className={cn("w-[10px] h-[10px] rounded-sm", c)} />
        ))}
        <span className="text-xs text-muted-foreground">More</span>
      </div>
    </div>
  );
}

async function disconnectGitHub() {
  await fetch("/api/github/connect/disconnect", { credentials: "include" });
  window.location.reload();
}

export function GithubStats() {
  const [inputUsername, setInputUsername] = useState("torvalds");
  const [username, setUsername] = useState("torvalds");

  const {
    data: connectStatus,
    isLoading: connectLoading,
    refetch: refetchStatus,
  } = useGetGithubConnectStatus();

  const { data, isLoading, isError, refetch } = useGetGithub(
    { username: connectStatus?.connected ? undefined : username }
  );

  const handleConnectGitHub = () => {
    window.location.href = "/api/github/connect/start";
  };

  const handleDisconnect = async () => {
    await disconnectGitHub();
    await refetchStatus();
  };

  return (
    <section id="github" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <h2 className="text-3xl font-bold font-mono">
                <span className="text-primary mr-2">05.</span>GitHub Identity
              </h2>
              <div className="hidden md:block h-[1px] bg-border w-32"></div>
            </div>
            <p className="text-muted-foreground">
              Live data from GitHub's API — connect to view your own profile.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {connectLoading ? (
              <div className="w-32 h-9 rounded-lg bg-secondary animate-pulse" />
            ) : connectStatus?.connected ? (
              <div className="flex items-center gap-2">
                {connectStatus.avatar_url && (
                  <img
                    src={connectStatus.avatar_url}
                    alt={connectStatus.username ?? ""}
                    className="w-7 h-7 rounded-full border border-border"
                  />
                )}
                <span className="flex items-center gap-1.5 text-xs font-mono text-green-400 border border-green-500/30 bg-green-500/10 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  @{connectStatus.username}
                </span>
                <button
                  onClick={handleDisconnect}
                  title="Disconnect GitHub"
                  className="p-1.5 text-muted-foreground hover:text-foreground transition-colors rounded"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : connectStatus?.hasOAuthApp ? (
              <button
                onClick={handleConnectGitHub}
                className="flex items-center gap-2 px-4 py-2 bg-foreground text-background font-semibold text-sm rounded-lg hover:bg-foreground/90 transition-colors"
              >
                <Github className="w-4 h-4" />
                Connect GitHub
              </button>
            ) : (
              <span className="text-xs font-mono text-muted-foreground border border-dashed border-border px-3 py-1.5 rounded-full">
                Set GITHUB_CLIENT_ID to enable OAuth
              </span>
            )}
          </div>
        </div>

        {!connectStatus?.connected && (
          <div className="glass-panel p-4 rounded-xl mb-8 flex items-center gap-3 border-dashed">
            <Github className="w-5 h-5 text-primary shrink-0" />
            <input
              type="text"
              value={inputUsername}
              onChange={(e) => setInputUsername(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && setUsername(inputUsername.trim() || "torvalds")}
              placeholder="Enter any GitHub username to preview..."
              className="flex-grow bg-transparent font-mono text-sm focus:outline-none placeholder:text-muted-foreground/50"
            />
            <button
              onClick={() => setUsername(inputUsername.trim() || "torvalds")}
              className="px-4 py-1.5 text-xs font-mono bg-primary/20 text-primary border border-primary/30 rounded hover:bg-primary/30 transition-colors shrink-0"
            >
              Fetch
            </button>
          </div>
        )}

        {isError ? (
          <div className="glass-panel p-8 text-center rounded-xl border-destructive/30">
            <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Unable to Load GitHub Data</h3>
            <p className="text-muted-foreground mb-4">
              The GitHub API rate limit may be exceeded or the username doesn't exist.
            </p>
            <button
              onClick={() => refetch()}
              className="px-4 py-2 bg-card border border-border rounded font-mono text-sm hover:border-primary hover:text-primary transition-colors inline-flex items-center gap-2"
            >
              <RefreshCw className="w-3 h-3" /> Retry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="glass-panel p-6 rounded-xl h-full border-t-4 border-t-primary">
                {isLoading ? (
                  <div className="animate-pulse space-y-4">
                    <div className="w-24 h-24 bg-secondary rounded-full mx-auto" />
                    <div className="h-6 bg-secondary rounded w-3/4 mx-auto" />
                    <div className="h-4 bg-secondary rounded w-1/2 mx-auto" />
                    <div className="pt-4 space-y-2">
                      <div className="h-4 bg-secondary rounded w-full" />
                      <div className="h-4 bg-secondary rounded w-full" />
                    </div>
                  </div>
                ) : (
                  data?.profile && (
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-6 group">
                        <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl group-hover:bg-primary/40 transition-colors" />
                        <img
                          src={data.profile.avatar_url}
                          alt={data.profile.login}
                          className="w-28 h-28 rounded-full border-4 border-card relative z-10"
                        />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">
                        {data.profile.name || data.profile.login}
                      </h3>
                      <a
                        href={data.profile.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline font-mono text-sm mb-4"
                      >
                        @{data.profile.login}
                      </a>
                      {data.profile.bio && (
                        <p className="text-muted-foreground text-sm mb-6 italic">
                          "{data.profile.bio}"
                        </p>
                      )}
                      <div className="flex justify-around w-full border-y border-border py-4 mb-6">
                        <div className="flex flex-col items-center">
                          <span className="font-bold text-xl font-mono">
                            {data.profile.public_repos}
                          </span>
                          <span className="text-xs text-muted-foreground uppercase tracking-wider">
                            Repos
                          </span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className="font-bold text-xl font-mono">
                            {data.profile.followers}
                          </span>
                          <span className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                            <Users className="w-3 h-3" /> Followers
                          </span>
                        </div>
                      </div>
                      <div className="w-full space-y-3 text-sm text-left text-muted-foreground">
                        {data.profile.company && (
                          <div className="flex items-center gap-3">
                            <Building className="w-4 h-4 text-primary shrink-0" />
                            <span className="truncate">{data.profile.company}</span>
                          </div>
                        )}
                        {data.profile.location && (
                          <div className="flex items-center gap-3">
                            <MapPin className="w-4 h-4 text-primary shrink-0" />
                            <span>{data.profile.location}</span>
                          </div>
                        )}
                        {data.profile.blog && (
                          <div className="flex items-center gap-3">
                            <LinkIcon className="w-4 h-4 text-primary shrink-0" />
                            <a
                              href={
                                data.profile.blog.startsWith("http")
                                  ? data.profile.blog
                                  : `https://${data.profile.blog}`
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-primary transition-colors truncate"
                            >
                              {data.profile.blog}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 flex flex-col gap-6"
            >
              <div>
                <div className="flex justify-between items-end mb-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <GitBranch className="w-5 h-5 text-primary" />
                    Top Repositories
                  </h3>
                  {isLoading && (
                    <RefreshCw className="w-4 h-4 text-muted-foreground animate-spin" />
                  )}
                </div>

                {isLoading ? (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="glass-panel p-4 rounded-xl h-28 animate-pulse flex flex-col justify-between"
                      >
                        <div className="h-4 bg-secondary rounded w-3/4" />
                        <div className="h-3 bg-secondary rounded w-1/2" />
                        <div className="flex gap-2">
                          <div className="h-3 bg-secondary rounded w-1/4" />
                          <div className="h-3 bg-secondary rounded w-1/4" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : data?.repos && data.repos.length > 0 ? (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {data.repos
                      .filter((r) => !r.fork)
                      .slice(0, 6)
                      .map((repo) => (
                        <a
                          key={repo.id}
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-panel p-4 rounded-xl flex flex-col hover:-translate-y-1 hover:border-primary/40 transition-all group"
                        >
                          <h4
                            className="font-bold text-sm text-foreground group-hover:text-primary transition-colors truncate mb-1"
                            title={repo.name}
                          >
                            {repo.name}
                          </h4>
                          <p className="text-xs text-muted-foreground line-clamp-2 mb-3 flex-grow">
                            {repo.description || "No description provided."}
                          </p>
                          <div className="flex justify-between items-center text-xs font-mono pt-2 border-t border-border/50">
                            <div className="flex items-center gap-3">
                              {repo.language && (
                                <span className="flex items-center gap-1">
                                  <span
                                    className="w-2 h-2 rounded-full inline-block"
                                    style={{
                                      backgroundColor:
                                        LANG_COLORS[repo.language] ?? "#8b949e",
                                    }}
                                  />
                                  <span className="text-muted-foreground">
                                    {repo.language}
                                  </span>
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Star className="w-3 h-3" />
                                {repo.stargazers_count.toLocaleString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <GitFork className="w-3 h-3" />
                                {repo.forks_count.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </a>
                      ))}
                  </div>
                ) : (
                  <div className="glass-panel rounded-xl flex items-center justify-center p-8 text-muted-foreground text-sm">
                    No public repositories found.
                  </div>
                )}
              </div>

              {data?.contributions && data.contributions.length > 0 && (
                <div className="glass-panel p-5 rounded-xl">
                  <ContributionGraph contributions={data.contributions} />
                </div>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
