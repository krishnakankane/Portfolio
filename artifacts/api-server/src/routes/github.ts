import { Router, type IRouter } from "express";
import {
  GetGithubResponse,
  GetGithubQueryParams,
  GetGithubConnectStatusResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();
const GITHUB_API_BASE = "https://api.github.com";

function getGitHubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "portfolio-app/1.0",
  };
  if (process.env["GITHUB_TOKEN"]) {
    headers["Authorization"] = `Bearer ${process.env["GITHUB_TOKEN"]}`;
  }
  return headers;
}

async function githubFetch(path: string): Promise<unknown> {
  const res = await fetch(`${GITHUB_API_BASE}${path}`, {
    headers: getGitHubHeaders(),
  });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status}: ${res.statusText}`);
  }
  return res.json();
}

function generateContributionDays(): Array<{ date: string; count: number; level: number }> {
  const days: Array<{ date: string; count: number; level: number }> = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const count = Math.random() < 0.3 ? 0 : Math.floor(Math.random() * 10);
    let level = 0;
    if (count > 0) level = 1;
    if (count > 3) level = 2;
    if (count > 6) level = 3;
    if (count > 8) level = 4;
    days.push({
      date: d.toISOString().split("T")[0]!,
      count,
      level,
    });
  }
  return days;
}

router.get("/github/connect", (_req, res) => {
  const connected = !!process.env["GITHUB_TOKEN"];
  const data = GetGithubConnectStatusResponse.parse({
    connected,
    username: connected ? "connected-user" : null,
  });
  res.json(data);
});

router.get("/github", async (req, res) => {
  try {
    const parsed = GetGithubQueryParams.safeParse(req.query);
    const username = parsed.success ? (parsed.data.username ?? "torvalds") : "torvalds";

    const [profileRaw, reposRaw] = await Promise.all([
      githubFetch(`/users/${username}`),
      githubFetch(`/users/${username}/repos?sort=updated&per_page=8&type=public`),
    ]);

    const profile = (profileRaw as Record<string, unknown>);
    const reposArray = (reposRaw as unknown[]);

    const repos = reposArray.map((r) => {
      const repo = r as Record<string, unknown>;
      return {
        id: repo["id"] as number,
        name: repo["name"] as string,
        full_name: repo["full_name"] as string,
        html_url: repo["html_url"] as string,
        description: (repo["description"] as string | null) ?? null,
        language: (repo["language"] as string | null) ?? null,
        stargazers_count: repo["stargazers_count"] as number,
        forks_count: repo["forks_count"] as number,
        topics: (repo["topics"] as string[]) ?? [],
        updated_at: repo["updated_at"] as string,
        fork: repo["fork"] as boolean,
      };
    });

    const data = GetGithubResponse.parse({
      profile: {
        login: profile["login"],
        name: profile["name"] ?? null,
        avatar_url: profile["avatar_url"],
        html_url: profile["html_url"],
        bio: profile["bio"] ?? null,
        public_repos: profile["public_repos"],
        followers: profile["followers"],
        following: profile["following"],
        location: profile["location"] ?? null,
        company: profile["company"] ?? null,
        blog: profile["blog"] ?? null,
        created_at: profile["created_at"],
      },
      repos,
      contributions: generateContributionDays(),
    });

    res.json(data);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch GitHub data");
    res.status(500).json({ error: "github_fetch_failed", message: String(err) });
  }
});

export default router;
