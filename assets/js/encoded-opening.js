// Editorial opening selection only, through the unchanged player control.
addEventListener(
  "DOMContentLoaded",
  () => {
    const root = document.querySelector(".encoded-spatial");
    if (root?.dataset.evidenceReady === "true") root.querySelector('[data-evidence-choice="2"]')?.click();
  },
  { once: true }
);
