import { Router, type IRouter, type Request, type Response } from "express";
import { randomBytes } from "crypto";
import { GetGithubResponse, GetGithubQueryParams, GetGithubConnectStatusResponse } from "@workspace/api-zod";

const router: IRouter = Router();
const GITHUB_API_BASE = "https://api.github.com";

const oauthSessions = new Map<string, { token: string; username: string; avatarUrl: string }>();
const pendingStates = new Map<string, { createdAt: number }>();

const STATE_TTL_MS = 10 * 60 * 1000;

function generateSecureToken(bytes = 32): string {
  return randomBytes(bytes).toString("hex");
}

function cleanExpiredStates(): void {
  const now = Date.now();
  for (const [state, meta] of pendingStates) {
    if (now - meta.createdAt > STATE_TTL_MS) {
      pendingStates.delete(state);
    }
  }
}

function getAuthHeaders(token?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "portfolio-app/1.0",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  } else if (process.env["GITHUB_TOKEN"]) {
    headers["Authorization"] = `Bearer ${process.env["GITHUB_TOKEN"]}`;
  }
  return headers;
}

async function githubFetch(path: string, token?: string): Promise<unknown> {
  const res = await fetch(`${GITHUB_API_BASE}${path}`, {
    headers: getAuthHeaders(token),
  });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status}: ${res.statusText}`);
  }
  return res.json();
}

async function getRealContributions(username: string, token?: string): Promise<Array<{ date: string; count: number; level: number }>> {
  try {
    const since = new Date();
    since.setFullYear(since.getFullYear() - 1);
    const sinceStr = since.toISOString().split("T")[0]!;

    const events = await githubFetch(
      `/users/${username}/events/public?per_page=100`,
      token
    ) as Array<Record<string, unknown>>;

    const countsByDate: Record<string, number> = {};
    for (const event of events) {
      const createdAt = event["created_at"] as string;
      if (!createdAt) continue;
      const date = createdAt.split("T")[0]!;
      if (date >= sinceStr) {
        countsByDate[date] = (countsByDate[date] ?? 0) + 1;
      }
    }

    const days: Array<{ date: string; count: number; level: number }> = [];
    const today = new Date();
    for (let i = 364; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split("T")[0]!;
      const count = countsByDate[dateStr] ?? 0;
      let level = 0;
      if (count >= 1) level = 1;
      if (count >= 3) level = 2;
      if (count >= 6) level = 3;
      if (count >= 10) level = 4;
      days.push({ date: dateStr, count, level });
    }
    return days;
  } catch {
    const days: Array<{ date: string; count: number; level: number }> = [];
    const today = new Date();
    for (let i = 364; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      days.push({ date: d.toISOString().split("T")[0]!, count: 0, level: 0 });
    }
    return days;
  }
}

function isHttps(req: Request): boolean {
  return (
    req.secure ||
    req.headers["x-forwarded-proto"] === "https" ||
    process.env["NODE_ENV"] === "production"
  );
}

router.get("/github/connect/status", (req: Request, res: Response) => {
  const sessionId = req.cookies?.["gh_session"] as string | undefined;
  const session = sessionId ? oauthSessions.get(sessionId) : undefined;

  const hasOAuthApp = !!(process.env["GITHUB_CLIENT_ID"] && process.env["GITHUB_CLIENT_SECRET"]);

  const data = GetGithubConnectStatusResponse.parse({
    connected: !!session,
    username: session?.username ?? null,
    avatar_url: session?.avatarUrl ?? null,
    hasOAuthApp,
  });
  res.json(data);
});

router.get("/github/connect/start", (req: Request, res: Response) => {
  const clientId = process.env["GITHUB_CLIENT_ID"];
  if (!clientId) {
    res.status(400).json({ error: "oauth_not_configured", message: "GITHUB_CLIENT_ID is not set. Please configure a GitHub OAuth App." });
    return;
  }

  cleanExpiredStates();
  const state = generateSecureToken(24);
  pendingStates.set(state, { createdAt: Date.now() });

  const domains = process.env["REPLIT_DOMAINS"]?.split(",")[0] ?? req.headers["host"];
  const callbackUrl = `https://${domains}/api/github/connect/callback`;
  const authUrl = `https://github.com/login/oauth/authorize?client_id=${encodeURIComponent(clientId)}&redirect_uri=${encodeURIComponent(callbackUrl)}&scope=read:user,public_repo&state=${encodeURIComponent(state)}`;
  res.redirect(authUrl);
});

router.get("/github/connect/callback", async (req: Request, res: Response) => {
  const { code, state } = req.query;
  const clientId = process.env["GITHUB_CLIENT_ID"];
  const clientSecret = process.env["GITHUB_CLIENT_SECRET"];

  if (!clientId || !clientSecret) {
    res.status(400).send("GitHub OAuth not configured.");
    return;
  }

  if (!state || typeof state !== "string" || !pendingStates.has(state)) {
    res.status(400).send("Invalid or expired OAuth state. Please try connecting again.");
    return;
  }

  pendingStates.delete(state);

  if (!code || typeof code !== "string") {
    res.status(400).send("Missing authorization code.");
    return;
  }

  try {
    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code }),
    });

    const tokenData = await tokenRes.json() as Record<string, unknown>;
    const accessToken = tokenData["access_token"] as string;

    if (!accessToken) {
      req.log.error({ tokenData }, "GitHub OAuth token exchange failed");
      res.status(400).send("Failed to obtain access token.");
      return;
    }

    const userRaw = await githubFetch("/user", accessToken) as Record<string, unknown>;
    const username = userRaw["login"] as string;
    const avatarUrl = userRaw["avatar_url"] as string;

    const sessionId = generateSecureToken(32);
    oauthSessions.set(sessionId, { token: accessToken, username, avatarUrl });

    const secure = isHttps(req);
    const cookieParts = [
      `gh_session=${sessionId}`,
      "Path=/",
      "HttpOnly",
      "SameSite=Lax",
      "Max-Age=86400",
    ];
    if (secure) cookieParts.push("Secure");

    res.setHeader("Set-Cookie", cookieParts.join("; "));
    res.redirect("/#github");
  } catch (err) {
    req.log.error({ err }, "GitHub OAuth callback failed");
    res.status(500).send("OAuth callback error.");
  }
});

router.get("/github/connect/disconnect", (req: Request, res: Response) => {
  const sessionId = req.cookies?.["gh_session"] as string | undefined;
  if (sessionId) {
    oauthSessions.delete(sessionId);
  }
  res.setHeader("Set-Cookie", "gh_session=; Path=/; HttpOnly; Max-Age=0");
  res.json({ success: true });
});

router.get("/github", async (req: Request, res: Response) => {
  try {
    const parsed = GetGithubQueryParams.safeParse(req.query);
    const sessionId = req.cookies?.["gh_session"] as string | undefined;
    const session = sessionId ? oauthSessions.get(sessionId) : undefined;
    const token = session?.token;

    let username: string;
    if (session?.username) {
      username = session.username;
    } else {
      username = parsed.success ? (parsed.data.username ?? "torvalds") : "torvalds";
    }

    const [profileRaw, reposRaw, contributions] = await Promise.all([
      githubFetch(`/users/${username}`, token),
      githubFetch(`/users/${username}/repos?sort=updated&per_page=8&type=public`, token),
      getRealContributions(username, token),
    ]);

    const profile = profileRaw as Record<string, unknown>;
    const reposArray = reposRaw as unknown[];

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
      contributions,
    });

    res.json(data);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch GitHub data");
    res.status(500).json({ error: "github_fetch_failed", message: String(err) });
  }
});

export default router;
