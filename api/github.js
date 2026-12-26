const USER = "Ayush-git403";

async function calendar() {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, {
    headers: { "X-Requested-With": "XMLHttpRequest" },
  });
  if (!res.ok) throw new Error("calendar " + res.status);
  const html = await res.text();
  const counts = {};
  for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>(No|\d+) contribution/g))
    counts[m[1]] = Number(m[2]) || 0;
  const days = [...html.matchAll(/<td[^>]*data-date="[^>]*>/g)].map(([td]) => ({
    date: td.match(/data-date="([^"]+)"/)[1],
    level: Number(td.match(/data-level="(\d)"/)[1]),
    count: counts[td.match(/ id="([^"]+)"/)?.[1]] ?? 0,
  }));
  if (!days.length) throw new Error("calendar format changed");
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

async function repos() {
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, {
    headers: { "User-Agent": USER, ...(token && { Authorization: `Bearer ${token}` }) },
  });
  if (!res.ok) throw new Error("repos " + res.status);
  return (await res.json()).map((r) => ({
    name: r.name, desc: r.description, lang: r.language, stars: r.stargazers_count,
    pushed: r.pushed_at, url: r.html_url, live: r.homepage, fork: r.fork,
  }));
}

export default async function handler(req, res) {
  const [c, r] = await Promise.allSettled([calendar(), repos()]);
  const ok = c.status === "fulfilled" && r.status === "fulfilled";
  res.setHeader("Cache-Control", ok ? "s-maxage=3600, stale-while-revalidate=86400" : "no-store");
  res.status(200).json({ days: c.value ?? null, repos: r.value ?? null });
}
