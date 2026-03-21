import { motion } from "framer-motion";
import { GitBranch, Star, Users, MapPin, Building, Link as LinkIcon, RefreshCw, AlertTriangle } from "lucide-react";
import { useGetGithubProfile, useGetGithubRepos } from "@workspace/api-client-react";

export function GithubStats() {
  const username = "torvalds"; // Using a well-known default for demo purposes

  const { data: profile, isLoading: profileLoading, isError: profileError } = useGetGithubProfile({ username });
  const { data: repos, isLoading: reposLoading, isError: reposError } = useGetGithubRepos({ username, sort: "updated", per_page: 6 });

  return (
    <section id="github" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold font-mono"><span className="text-primary mr-2">05.</span>GitHub Identity</h2>
          <div className="h-[1px] bg-border flex-grow max-w-md"></div>
        </div>

        {(profileError || reposError) ? (
          <div className="glass-panel p-8 text-center rounded-xl border-destructive/30">
            <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">GitHub Integration Error</h3>
            <p className="text-muted-foreground">Unable to fetch data from GitHub. The API rate limit might be exceeded or the connector is not fully configured.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="glass-panel p-6 rounded-xl h-full border-t-4 border-t-primary">
                {profileLoading ? (
                  <div className="animate-pulse space-y-4">
                    <div className="w-24 h-24 bg-secondary rounded-full mx-auto" />
                    <div className="h-6 bg-secondary rounded w-3/4 mx-auto" />
                    <div className="h-4 bg-secondary rounded w-1/2 mx-auto" />
                    <div className="pt-4 space-y-2">
                      <div className="h-4 bg-secondary rounded w-full" />
                      <div className="h-4 bg-secondary rounded w-full" />
                    </div>
                  </div>
                ) : profile && (
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6 group">
                      <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl group-hover:bg-primary/40 transition-colors" />
                      <img 
                        src={profile.avatar_url} 
                        alt={profile.login} 
                        className="w-32 h-32 rounded-full border-4 border-card relative z-10"
                      />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-foreground">{profile.name || profile.login}</h3>
                    <a href={profile.html_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-mono text-sm mb-4">
                      @{profile.login}
                    </a>
                    
                    {profile.bio && <p className="text-muted-foreground text-sm mb-6">{profile.bio}</p>}
                    
                    <div className="flex justify-center gap-6 mb-8 w-full border-y border-border py-4">
                      <div className="flex flex-col items-center">
                        <span className="font-bold text-xl">{profile.followers}</span>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">Followers</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="font-bold text-xl">{profile.public_repos}</span>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">Repos</span>
                      </div>
                    </div>
                    
                    <div className="w-full space-y-3 text-sm text-left text-muted-foreground">
                      {profile.company && (
                        <div className="flex items-center gap-3">
                          <Building className="w-4 h-4 text-primary" />
                          <span>{profile.company}</span>
                        </div>
                      )}
                      {profile.location && (
                        <div className="flex items-center gap-3">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span>{profile.location}</span>
                        </div>
                      )}
                      {profile.blog && (
                        <div className="flex items-center gap-3">
                          <LinkIcon className="w-4 h-4 text-primary" />
                          <a href={profile.blog.startsWith('http') ? profile.blog : `https://${profile.blog}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors truncate">
                            {profile.blog}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Repositories */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 flex flex-col"
            >
              <div className="flex justify-between items-end mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <GitBranch className="w-5 h-5 text-primary" />
                  Recent Activity
                </h3>
                {reposLoading && <RefreshCw className="w-4 h-4 text-muted-foreground animate-spin" />}
              </div>

              {reposLoading ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {[1,2,3,4,5,6].map(i => (
                    <div key={i} className="glass-panel p-5 rounded-xl h-32 animate-pulse flex flex-col justify-between">
                      <div className="h-5 bg-secondary rounded w-3/4" />
                      <div className="h-4 bg-secondary rounded w-1/2" />
                      <div className="flex justify-between">
                         <div className="h-4 bg-secondary rounded w-1/4" />
                         <div className="h-4 bg-secondary rounded w-1/4" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : repos && repos.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-4 flex-grow">
                  {repos.map(repo => (
                    <a 
                      key={repo.id} 
                      href={repo.html_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="glass-panel p-5 rounded-xl flex flex-col hover:-translate-y-1 hover:border-primary/40 transition-all group"
                    >
                      <h4 className="font-bold text-foreground group-hover:text-primary transition-colors truncate mb-2" title={repo.name}>
                        {repo.name}
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-4 flex-grow">
                        {repo.description || "No description provided."}
                      </p>
                      <div className="flex justify-between items-center text-xs font-mono mt-auto pt-2 border-t border-border/50">
                        <div className="flex items-center gap-3">
                          {repo.language && (
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
                              {repo.language}
                            </span>
                          )}
                          <span className="flex items-center gap-1 text-muted-foreground hover:text-yellow-400 transition-colors">
                            <Star className="w-3 h-3" />
                            {repo.stargazers_count}
                          </span>
                        </div>
                        <span className="text-muted-foreground opacity-60">
                          {new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric'})}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="flex-grow glass-panel rounded-xl flex items-center justify-center p-8 text-muted-foreground">
                  No public repositories found.
                </div>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
