const query = `query ($u: String!) {
  matchedUser(username: $u) {
    profile { ranking }
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    badges { displayName }
  }
  userContestRanking(username: $u) { rating attendedContestsCount }
}`;

export default async function handler(req, res) {
  try {
    const r = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({ query, variables: { u: "Ayushman32" } }),
    });
    const { data } = await r.json();
    const u = data.matchedUser;
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json({
      ranking: u.profile.ranking,
      solved: u.submitStatsGlobal.acSubmissionNum,
      badges: u.badges.map((b) => b.displayName),
      contest: data.userContestRanking,
    });
  } catch {
    res.status(502).json({ error: "LeetCode unavailable" });
  }
}
