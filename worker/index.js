// Serves the static site, plus /api/pinned: the repos pinned on the GitHub profile.
// The pinned list is only exposed by GitHub's GraphQL API, which needs a token,
// so the browser asks this Worker instead of GitHub directly.
// Set the token with: npx wrangler secret put GITHUB_TOKEN

const USER = 'sabrianzuhair';
const TTL_MS = 5 * 60 * 1000; // workers.dev has no Cache API, so cache per isolate

const QUERY = `{
  user(login: "${USER}") {
    pinnedItems(first: 6, types: REPOSITORY) {
      nodes {
        ... on Repository {
          name description url homepageUrl pushedAt stargazerCount
          primaryLanguage { name }
          repositoryTopics(first: 8) { nodes { topic { name } } }
        }
      }
    }
  }
}`;

let cached = null; // { at, body }

const fetchPinned = async (token) => {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'portfolio-worker'
    },
    body: JSON.stringify({ query: QUERY })
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors || json));
  return json.data.user.pinnedItems.nodes.map((r) => ({
    name: r.name,
    description: r.description,
    url: r.url,
    homepage: r.homepageUrl || null,
    pushedAt: r.pushedAt,
    stars: r.stargazerCount,
    language: r.primaryLanguage?.name || null,
    topics: r.repositoryTopics.nodes.map((n) => n.topic.name)
  }));
};

const pinned = async (env) => {
  if (!env.GITHUB_TOKEN) return Response.json({ error: 'GITHUB_TOKEN not set' }, { status: 503 });
  if (!cached || Date.now() - cached.at > TTL_MS) {
    try {
      cached = { at: Date.now(), body: JSON.stringify(await fetchPinned(env.GITHUB_TOKEN)) };
    } catch (err) {
      if (!cached) return Response.json({ error: String(err.message) }, { status: 502 });
      // GitHub hiccup: keep serving the last good list
    }
  }
  return new Response(cached.body, {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=60' }
  });
};

export default {
  fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/pinned') return pinned(env);
    return env.ASSETS.fetch(request);
  }
};
