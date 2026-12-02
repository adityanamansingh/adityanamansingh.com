import puppeteer from "puppeteer-core";
const routes = ["/","/work","/experience","/work/mono-solutions","/work/collegesearch","/work/heighten-recruiting","/work/mothers-foundation","/work/nope"];
const b = await puppeteer.connect({ browserURL: "http://127.0.0.1:9222", defaultViewport: null, protocolTimeout: 60000 });
for (const theme of ["dark","light"]) for (const r of routes) {
  const ctx = await b.createBrowserContext(); const p = await ctx.newPage(); await p.bringToFront(); await p.setViewport({ width: 1440, height: 900 });
  const out = [];
  await p.evaluateOnNewDocument(t => localStorage.setItem("theme", t), theme);
  p.on("console", m => { if (["error","warn","warning"].includes(m.type())) out.push(`  [${m.type()}] ${m.text().slice(0,200)}`); });
  p.on("pageerror", e => out.push(`  [pageerror] ${e.message.slice(0,200)}`));
  p.on("response", q => { if (q.status() >= 400 && !q.url().includes("/work/nope")) out.push(`  [${q.status()}] ${q.url()}`); });
  try {
    const res = await p.goto("http://localhost:3004"+r, { waitUntil: "load", timeout: 60000 });
    await new Promise(z=>setTimeout(z,1500));
    const h = await p.evaluate(()=>document.body.scrollHeight);
    for (let y=0; y<h; y+=900) { await p.evaluate(y=>scrollTo(0,y), y); await new Promise(z=>setTimeout(z,150)); }
    await new Promise(z=>setTimeout(z,1000));
    console.log(`${theme} ${r} -> ${res.status()}${out.length ? "\n"+out.join("\n") : " clean"}`);
  } catch (e) { console.log(`${theme} ${r} -> CHECK FAILED ${e.message.slice(0,120)}`); }
  await ctx.close();
}
b.disconnect();
