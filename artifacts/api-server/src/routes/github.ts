import { Router, type IRouter } from "express";
import {
  GetGithubProfileResponse,
  GetGithubReposResponse,
  GetGithubProfileQueryParams,
  GetGithubReposQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

const GITHUB_API_BASE = "https://api.github.com";

async function fetchGitHub(path: string): Promise<unknown> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "portfolio-app/1.0",
  };

  if (process.env["GITHUB_TOKEN"]) {
    headers["Authorization"] = `Bearer ${process.env["GITHUB_TOKEN"]}`;
  }

  const res = await fetch(`${GITHUB_API_BASE}${path}`, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

router.get("/github/profile", async (req, res) => {
  try {
    const parsed = GetGithubProfileQueryParams.safeParse(req.query);
    const username = parsed.success ? (parsed.data.username ?? "octocat") : "octocat";

    const data = await fetchGitHub(`/users/${username}`);
    const profile = GetGithubProfileResponse.parse(data);
    res.json(profile);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch GitHub profile");
    res.status(500).json({ error: "github_fetch_failed", message: String(err) });
  }
});

router.get("/github/repos", async (req, res) => {
  try {
    const parsed = GetGithubReposQueryParams.safeParse(req.query);
    const username = parsed.success ? (parsed.data.username ?? "octocat") : "octocat";
    const sort = parsed.success ? (parsed.data.sort ?? "updated") : "updated";
    const per_page = parsed.success ? (parsed.data.per_page ?? 10) : 10;

    const data = await fetchGitHub(
      `/users/${username}/repos?sort=${sort}&per_page=${per_page}&type=public`
    );
    const repos = GetGithubReposResponse.parse(data);
    res.json(repos);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch GitHub repos");
    res.status(500).json({ error: "github_fetch_failed", message: String(err) });
  }
});

export default router;
