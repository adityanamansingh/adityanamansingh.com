// Device-mockup cover for a client site: desktop screenshot in a browser frame + mobile screenshot in a phone frame on a brand-colour gradient, 1920x1200.
// Screenshots: desktop 1440x900 @4/3 DPR, mobile 390x844 @2 DPR (iPhone UA), taken in the shared Chrome (port 9222).
// Then convert the PNG to public/images/project-<slug>.jpg (quality ~84).
// Usage: node scripts/cover-mockup.mjs <coversDir> <slug> <accent> <desktopFile> <mobileFile|-> <domain> [free]
// "free" keeps the desktop image's own height (e.g. after cropping) and centres the browser frame vertically.
import puppeteer from "puppeteer-core";
import fs from "node:fs";
const [C, slug, accent, dk, mb, domain, mode] = process.argv.slice(2);
const free = mode === "free";
const ph = mb !== "-";
const html = `<!doctype html><html><head><style>
*{box-sizing:border-box;margin:0} body{width:1920px;height:1200px;overflow:hidden;font-family:-apple-system,"Segoe UI",Roboto,sans-serif;
  background:radial-gradient(120% 90% at 0% 0%, color-mix(in srgb, ${accent} 70%, white) 0%, ${accent} 38%, color-mix(in srgb, ${accent} 45%, #0b0c10) 100%);position:relative}
body::after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.14) 1.5px,transparent 1.5px);background-size:36px 36px;mask-image:linear-gradient(120deg,transparent 30%,#000 100%)}
.browser{position:absolute;z-index:1;left:${ph?120:200}px;${free ? "top:50%;transform:translateY(-50%)" : "top:126px"};width:${ph?1440:1520}px;border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 50px 120px -20px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.25)}
.bar{height:46px;background:#eef0f4;display:flex;align-items:center;gap:9px;padding:0 20px;border-bottom:1px solid #dcdfe5}
.dot{width:13px;height:13px;border-radius:50%}
.url{margin:0 auto;width:460px;height:28px;border-radius:14px;background:#fff;color:#4b5060;font-size:15px;display:flex;align-items:center;justify-content:center;gap:8px;transform:translateX(-30px)}
.url svg{width:12px;height:12px}
.browser img{display:block;width:100%;${free ? "" : "aspect-ratio:16/10;object-fit:cover;object-position:top"}}
.phone{position:absolute;z-index:2;right:110px;top:290px;width:372px;padding:13px;border-radius:58px;background:#101114;box-shadow:0 50px 110px -10px rgba(0,0,0,.6),0 0 0 2px rgba(255,255,255,.18) inset}
.screen{border-radius:46px;overflow:hidden;background:#fff}
.status{height:50px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:6px 30px 0 34px;font-size:16px;font-weight:600;color:#111;position:relative}
.island{position:absolute;top:11px;left:50%;transform:translateX(-50%);width:110px;height:32px;border-radius:16px;background:#101114}
.icons{display:flex;gap:6px;align-items:center} .icons i{display:block;background:#111;border-radius:2px}
.screen img{display:block;width:100%;aspect-ratio:390/760;object-fit:cover;object-position:top}
</style></head><body>
<div class="browser"><div class="bar"><span class="dot" style="background:#ff5f57"></span><span class="dot" style="background:#febc2e"></span><span class="dot" style="background:#28c840"></span>
  <span class="url"><svg viewBox="0 0 12 12"><rect x="2" y="5" width="8" height="6" rx="1.5" fill="#6b7080"/><path d="M4 5V3.5a2 2 0 0 1 4 0V5" stroke="#6b7080" stroke-width="1.4" fill="none"/></svg>${domain}</span></div>
  <img src="file://${C}/${dk}"></div>
${ph ? `<div class="phone"><div class="screen"><div class="status"><span>9:41</span><span class="island"></span><span class="icons"><i style="width:4px;height:6px"></i><i style="width:4px;height:9px"></i><i style="width:4px;height:12px"></i><i style="width:24px;height:12px;border-radius:4px;margin-left:6px"></i></span></div><img src="file://${C}/${mb}"></div></div>` : ""}
</body></html>`;
fs.writeFileSync(C + "/compose.html", html);
const b = await puppeteer.connect({ browserURL: "http://127.0.0.1:9222", defaultViewport: null });
const ctx = await b.createBrowserContext(); const p = await ctx.newPage();
await p.setViewport({ width: 1920, height: 1200, deviceScaleFactor: 2 }); // rendered at 2x (3840x2400) and downscaled when saving, for crisp frames and text
await p.goto("file://" + C + "/compose.html", { waitUntil: "load" });
await new Promise(r => setTimeout(r, 400));
await p.screenshot({ path: C + "/final-" + slug + ".png" });
await ctx.close(); b.disconnect();
