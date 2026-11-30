/* Records the Ledger review walkthrough used on the case study: the queue, a candidate opened beside the scorecard,
   four scores and a verdict.

     PUPPETEER_FROM=<folder with puppeteer> node bin/motion/record-ledger.mjs <scratch folder>

   Writes 17.ledger/v3-review.mp4 and its poster. */
import { createRequire } from "module";
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const from = process.env.PUPPETEER_FROM;
const require = createRequire(from ? path.join(path.resolve(from), "package.json") : import.meta.url);
const puppeteer = require("puppeteer");
const work = path.resolve(process.argv[2] || "ledger-frames");
fs.mkdirSync(work, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: process.env.PORTFOLIO_CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  args: [
    "--allow-file-access-from-files",
    "--use-angle=metal",
    "--enable-gpu",
    "--autoplay-policy=no-user-gesture-required",
    "--hide-scrollbars",
    "--force-device-scale-factor=1.25",
    "--window-size=1280,728",
  ],
  defaultViewport: null,
});
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const page = await browser.newPage();
page.on("pageerror", (e) => console.log("error", e.message.slice(0, 140)));
const device = await page.createCDPSession();
await device.send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 728, deviceScaleFactor: 0, mobile: false });
await page.goto("file://" + path.join(root, "ai-prototypes/ledger/index.html"), { waitUntil: "networkidle2" }).catch(() => {});
await wait(2000);

const button = (source, nth = 0) =>
  page.evaluate(
    (src, n) => {
      const re = new RegExp(src);
      const el = [...document.querySelectorAll("button")].filter((e) => re.test(e.innerText.trim()))[n];
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2, top: r.top + window.scrollY, height: r.height };
    },
    source,
    nth
  );

/* light theme, as the rest of the site opens */
const light = await button("^Light$");
if (light) await page.mouse.click(light.x, light.y);
await wait(900);

await page.evaluate(() => {
  const c = document.createElement("div");
  c.innerHTML =
    '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2l15.5 11.2-7 .9-3.7 6.4z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  c.style.cssText =
    "position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;transform:translate(900px,620px);filter:drop-shadow(0 3px 4px rgba(0,0,0,.28))";
  document.documentElement.appendChild(c);
  addEventListener("mousemove", (e) => (c.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 2}px)`), true);
  addEventListener(
    "mousedown",
    (e) => {
      const ring = document.createElement("div");
      ring.style.cssText = `position:fixed;left:${e.clientX - 22}px;top:${e.clientY - 22}px;width:44px;height:44px;border-radius:50%;border:2.5px solid #34518f;z-index:2147483646;pointer-events:none`;
      document.documentElement.appendChild(ring);
      ring.animate(
        [
          { transform: "scale(.3)", opacity: 0.9 },
          { transform: "scale(1.4)", opacity: 0 },
        ],
        { duration: 480, easing: "ease-out" }
      ).onfinish = () => ring.remove();
    },
    true
  );
});

const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
let at = { x: 900, y: 620 };
await page.mouse.move(at.x, at.y);
const move = async (to, ms = 650) => {
  const start = Date.now();
  const began = { ...at };
  for (;;) {
    const p = Math.min(1, (Date.now() - start) / ms);
    at = { x: began.x + (to.x - began.x) * ease(p), y: began.y + (to.y - began.y) * ease(p) };
    await page.mouse.move(at.x, at.y);
    if (p === 1) return;
    await wait(14);
  }
};
const click = async (target, ms) => {
  await move(target, ms);
  await wait(160);
  await page.mouse.down();
  await wait(70);
  await page.mouse.up();
};
const scrollTo = (y, ms) =>
  page.evaluate(
    (target, duration) =>
      new Promise((done) => {
        const began = window.scrollY;
        const start = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          window.scrollTo(0, began + (target - began) * e);
          p < 1 ? requestAnimationFrame(step) : done();
        };
        requestAnimationFrame(step);
      }),
    y,
    ms
  );

const cdp = await page.createCDPSession();
const frames = [];
cdp.on("Page.screencastFrame", async ({ data, metadata, sessionId }) => {
  const file = path.join(work, `f${String(frames.length).padStart(5, "0")}.jpg`);
  frames.push({ file, t: metadata.timestamp });
  fs.writeFileSync(file, Buffer.from(data, "base64"));
  await cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
});
await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: 1600, maxHeight: 910 });

await wait(1800);
await click(await button("Maya Chen"), 900);
await wait(2600);
const first = await button("^3$", 0);
await scrollTo(Math.max(0, first.top - 330), 1300);
await wait(700);
for (const [row, score] of [
  [0, 3],
  [1, 4],
  [2, 3],
  [3, 4],
]) {
  let target = await button(`^${score}$`, row);
  if (target.y > 620 || target.y < 160) {
    await scrollTo(Math.max(0, target.top - 400), 650);
    await wait(200);
    target = await button(`^${score}$`, row);
  }
  await click(target, 520);
  await wait(620);
}
let advance = await button("^Advance");
await scrollTo(Math.max(0, advance.top - 380), 900);
await wait(300);
advance = await button("^Advance");
await click(advance, 600);
await wait(900);
const submit = await button("^Submit review");
if (submit) await click(submit, 600);
await wait(1200);
console.log(
  "toast",
  await page.evaluate(() =>
    [...document.querySelectorAll("body *")]
      .filter((e) => getComputedStyle(e).position === "fixed" && /Maya Chen/.test(e.innerText || ""))
      .map((e) => {
        const r = e.getBoundingClientRect();
        return [e.className, Math.round(r.top), Math.round(r.bottom), innerHeight];
      })
  )
);
await wait(1600);
await cdp.send("Page.stopScreencast");
await browser.close();

const list = frames
  .map((f, i) => `file '${f.file}'\nduration ${((frames[i + 1]?.t ?? f.t + 0.8) - f.t).toFixed(4)}`)
  .concat(`file '${frames.at(-1).file}'`)
  .join("\n");
fs.writeFileSync(path.join(work, "frames.txt"), list);
const out = path.join(root, "17.ledger/v3-review.mp4");
execFileSync("ffmpeg", [
  "-y",
  "-loglevel",
  "error",
  "-f",
  "concat",
  "-safe",
  "0",
  "-i",
  path.join(work, "frames.txt"),
  "-vf",
  "fps=30,scale=1600:910:force_original_aspect_ratio=increase:flags=lanczos,crop=1600:910,format=yuv420p",
  "-c:v",
  "libx264",
  "-preset",
  "slow",
  "-crf",
  "23",
  "-movflags",
  "+faststart",
  "-an",
  out,
]);
console.log(frames.length, "frames,", (frames.at(-1).t - frames[0].t).toFixed(1), "s,", (fs.statSync(out).size / 1024).toFixed(0), "KB");
