// Release gate only. Never stages files or changes ignore rules.
const fs = require("node:fs");
const crypto = require("node:crypto");
const cp = require("node:child_process");
const casePosters = ["ai-self", "mind-your-feelings", "bloom"].flatMap((name) =>
  [...fs.readFileSync(`_pages/${name}.md`, "utf8").matchAll(/poster="\{\{ site.baseurl \}\}\/([^"]+)"/g)].map((m) => m[1])
);
const assets = [
  ...new Set([
    // Rejected perspective covers are deliberately excluded from the release.
    "assets/css/edge-dock.css",
    "assets/js/edge-dock.js",
    "assets/js/hand.js",
    ...["Product_Design", "Visual_Brand_Design", "Creative_Technology_XR"].map((role) => `assets/resumes/Siddharth_Mehta_Resume_${role}.pdf`),
    "assets/js/visible-timeline.js",
    "assets/js/project-evidence-player.js",
    "16.obin/cover-motion.mp4",
    ...["be-seen-today-2x.png", "card-evisits.webp", "card-virtual.webp", "card-urgent.webp"].map((name) => `assets/img/fairview/source/${name}`),
    ...[436293, 435877, 459082].map((id) => `assets/media/ai-prototypes/latent-atlas/preview/${id}.webp`),
    ...casePosters,
  ]),
];
const hash = (path) => (fs.existsSync(path) ? crypto.createHash("sha256").update(fs.readFileSync(path)).digest("hex") : null);
const rows = assets.map((path) => {
  const sourceHash = hash(path),
    builtHash = hash(`_site/${path}`);
  return {
    path,
    bytes: sourceHash ? fs.statSync(path).size : 0,
    sha256: sourceHash,
    tracked: cp.spawnSync("git", ["ls-files", "--error-unmatch", "--", path]).status === 0,
    ignored: cp.spawnSync("git", ["check-ignore", "--quiet", "--", path]).status === 0,
    builtPresent: !!builtHash,
    // Production JS is minified; its bytes are expected to differ.
    builtMatches: path.endsWith(".js") ? null : !!sourceHash && sourceHash === builtHash,
  };
});
console.log(
  JSON.stringify(
    {
      scope:
        "Release-critical motion covers, resumes and focal-interaction runtime assets and three reviewed cases' static video fallbacks, plus Play's curated Atlas images. Not a full checkout audit.",
      assets: rows,
    },
    null,
    2
  )
);
if (rows.some((row) => !row.sha256 || !row.tracked || !row.builtPresent || row.builtMatches === false)) process.exitCode = 1;
