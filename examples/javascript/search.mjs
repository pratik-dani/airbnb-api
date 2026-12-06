// Airbnb API: search (/v1/airbnb/search).
// Node.js 18+:  API_KEY=sk_live_... node search.mjs

const inDays = (n) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);

const url = new URL("https://api.perceptlayer.com/v1/airbnb/search");
url.searchParams.set("place", "Paris--France");
url.searchParams.set("checkin", inDays(30));
url.searchParams.set("checkout", inDays(34));
url.searchParams.set("adults", "2");
url.searchParams.set("currency", "EUR");

const response = await fetch(url, {
  headers: { "X-API-Key": process.env.API_KEY },
  signal: AbortSignal.timeout(60_000),
});
const body = await response.json();
if (!response.ok) throw new Error(body.error.message);

console.log("credits used:", response.headers.get("X-Credits-Used"));
console.log(JSON.stringify(body, null, 2).slice(0, 4000));
