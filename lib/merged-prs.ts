export type MergedPr = { repo: string; title: string; url: string; mergedAt: string };

const URL =
  "https://api.github.com/search/issues?q=author:tomrenard+is:pr+is:merged+is:public+user:tomrenard&sort=updated&order=desc&per_page=20";

export const formatDate = (d: string | Date) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Europe/Berlin",
  }).format(new Date(d));

// Runs once at build (static page). No cache option on purpose: force-cache would keep old results across builds.
export async function getMergedPrs(limit = 8): Promise<MergedPr[]> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetch(URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.warn(`merged PRs: GitHub answered ${res.status}, the list is left out`);
      return [];
    }
    const { items = [] } = (await res.json()) as {
      items?: {
        title: string;
        html_url: string;
        repository_url: string;
        pull_request?: { merged_at: string | null };
      }[];
    };
    return items
      .filter((i) => i.pull_request?.merged_at)
      .map((i) => ({
        repo: i.repository_url.split("/").pop()!,
        title: i.title,
        url: i.html_url,
        mergedAt: i.pull_request!.merged_at!,
      }))
      .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt))
      .slice(0, limit);
  } catch (err) {
    console.warn("merged PRs: fetch failed, the list is left out", err);
    return [];
  }
}
