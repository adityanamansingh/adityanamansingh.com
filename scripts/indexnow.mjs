// Tell Bing (and so ChatGPT search / Copilot) and other IndexNow engines about every page in the live sitemap.
// Run after a deploy is live: npm run indexnow
const SITE = "https://adityanamansingh.com";
const KEY = "32c75c1a4572455b661e6adbd8264775"; // public/<KEY>.txt holds the same value
const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} (${urlList.length} URLs)`);
