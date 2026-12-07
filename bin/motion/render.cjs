#!/usr/bin/env node
/* Renders a cover animation to MP4 and its poster stills.

     node bin/motion/render.cjs obin                      full render
     node bin/motion/render.cjs obin --posters            the still covers only
     node bin/motion/render.cjs obin --og                 the 1200x630 share card
     node bin/motion/render.cjs obin --stills 0,2,4 DIR   frames for review

   Needs ffmpeg, Google Chrome and puppeteer. Point PUPPETEER_FROM at any folder
   that has puppeteer installed, and PORTFOLIO_CHROME at Chrome if it differs.
   Each video frame is the average of three sub-frames across half a frame, which
   gives moving things the soft motion blur of a 180 degree shutter. */
const path = require("path");
const fs = require("fs");
const { spawn } = require("child_process");
const { createRequire } = require("module");

const root = path.resolve(__dirname, "../..");
const PIECES = {
  obin: { out: "16.obin/cover-motion", page: "../../ai-prototypes/obin/cover.html", query: "?card&t=0" },
  ledger: { out: "17.ledger/cover-motion" },
};
const FPS = 60;
const SUB = 3;

(async () => {
  const [name, flag, list, dir] = process.argv.slice(2);
  const piece = PIECES[name];
  if (!piece) throw new Error(`usage: render.cjs ${Object.keys(PIECES).join("|")}`);
  const from = process.env.PUPPETEER_FROM;
  const puppeteer = from ? createRequire(path.join(path.resolve(from), "package.json"))("puppeteer") : require("puppeteer");
  const browser = await puppeteer.launch({
    executablePath: process.env.PORTFOLIO_CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
    args: ["--allow-file-access-from-files", "--force-color-profile=srgb", "--hide-scrollbars"],
  });
  const page = await browser.newPage();
  const size = async (scale) => page.setViewport({ width: 1200, height: 900, deviceScaleFactor: scale });
  await size(1.5);
  page.on("pageerror", (e) => {
    console.error(e.message);
    process.exitCode = 1;
  });
  await page.goto("file://" + path.join(__dirname, piece.page || `${name}.html`) + (piece.query || ""), { waitUntil: "networkidle0" });
  await page.evaluate(() => window.ready);
  const { D, off } = await page.evaluate(() => ({ D: window.DURATION, off: window.OFFSET || 0 }));
  const cdp = await page.createCDPSession();
  const draw = (t) => page.evaluate((x) => window.render(x), (((t + off) % D) + D) % D);
  const shot = async (format, quality, scale) => {
    const options = { format, quality, optimizeForSpeed: format === "jpeg" };
    /* a clip with a scale is what actually resizes a still; changing the device scale does not */
    if (scale) options.clip = { x: 0, y: 0, width: 1200, height: 900, scale };
    return Buffer.from((await cdp.send("Page.captureScreenshot", options)).data, "base64");
  };

  if (flag === "--posters") {
    await size(1);
    const target = path.join(root, piece.out);
    for (const [suffix, scale] of [
      ["", 1],
      ["-900", 0.75],
      ["-480", 0.4],
    ]) {
      await draw(0);
      fs.writeFileSync(`${target}${suffix}.webp`, await shot("webp", 90, scale));
    }
    await browser.close();
    return;
  }

  if (flag === "--og" && piece.page) {
    /* a self-scaling composition simply gets the share card viewport */
    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    await draw(0);
    fs.writeFileSync(path.join(root, `assets/img/og/${name}.jpg`), await shot("jpeg", 90));
    await browser.close();
    return;
  }

  if (flag === "--og") {
    /* the share card is the poster set in a wider field: 1714 by 900, drawn at 0.7 to land on 1200 by 630 */
    await page.setViewport({ width: 1714, height: 900, deviceScaleFactor: 1 });
    await draw(0);
    await page.evaluate(() => {
      const field = getComputedStyle(document.body).backgroundImage;
      const html = document.documentElement;
      html.style.cssText = `width:1714px;background:${field}`;
      document.body.style.cssText = "position:relative;left:257px;background:transparent;overflow:visible";
    });
    const card = await cdp.send("Page.captureScreenshot", {
      format: "jpeg",
      quality: 90,
      clip: { x: 0, y: 0, width: 1714, height: 900, scale: 0.7 },
    });
    fs.writeFileSync(path.join(root, `assets/img/og/${name}.jpg`), Buffer.from(card.data, "base64"));
    await browser.close();
    return;
  }

  if (flag === "--stills") {
    fs.mkdirSync(dir, { recursive: true });
    await size(1);
    for (const t of list.split(",").map(Number)) {
      await draw(t);
      fs.writeFileSync(path.join(dir, `${name}-${t.toFixed(2)}.jpg`), await shot("jpeg", 92));
    }
    await browser.close();
    return;
  }

  const base = path.join(root, piece.out);
  const ff = spawn(
    "ffmpeg",
    [
      ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS * SUB), "-c:v", "mjpeg", "-i", "-"],
      [
        "-vf",
        `tmix=frames=${SUB},select='eq(mod(n\\,${SUB})\\,${SUB - 1})',setpts=N/(${FPS}*TB),` +
          "scale=1200:900:flags=lanczos:in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p",
      ],
      ["-r", String(FPS), "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-profile:v", "high"],
      ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", "-an", `${base}.mp4`],
    ].flat(),
    { stdio: ["pipe", "inherit", "inherit"] }
  );
  const done = new Promise((ok, no) => ff.on("close", (c) => (c ? no(new Error(`ffmpeg exited ${c}`)) : ok())));
  const frames = Math.round(D * FPS);
  for (let f = 0; f < frames; f++) {
    for (let s = 0; s < SUB; s++) {
      await draw((f + (s / SUB) * 0.5) / FPS);
      if (!ff.stdin.write(await shot("jpeg", 96))) await new Promise((ok) => ff.stdin.once("drain", ok));
    }
    if (f % 120 === 0) console.log(`${name} ${f}/${frames}`);
  }
  ff.stdin.end();
  await done;

  await size(1);
  for (const [suffix, scale] of [
    ["", 1],
    ["-900", 0.75],
    ["-480", 0.4],
  ]) {
    await draw(0);
    fs.writeFileSync(`${base}${suffix}.webp`, await shot("webp", 90, scale));
  }
  await browser.close();
  console.log(`${piece.out}.mp4 ${(fs.statSync(`${base}.mp4`).size / 1024).toFixed(0)}KB, ${D}s`);
})();
