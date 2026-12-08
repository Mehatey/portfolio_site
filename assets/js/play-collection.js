(()=>{const e=document.querySelector("#play-stage"),t=document.getElementById("pl-viewer");if(!e||!t||"function"!=typeof t.showModal)return;const n=t.querySelector(".pl-viewer__content"),r=t.querySelector("h2"),o=t.querySelector(".pl-close"),c=matchMedia("(prefers-reduced-motion: reduce)"),a=matchMedia("(hover: hover) and (pointer: fine)");let d,l,s;const i=()=>{clearTimeout(s),l&&(l.pause(),l.removeAttribute("src"),l.load(),l.remove(),l=null)},p=e=>{i(),true||!e.dataset.video||t.open||document.hidden||(s=setTimeout(()=>{const t=document.createElement("video");t.muted=!0,t.playsInline=!0,t.loop=!0,t.setAttribute("aria-hidden","true"),t.src=e.dataset.video,t.addEventListener("playing",()=>t.classList.add("pl-ready"),{once:!0}),e.querySelector(".pl-media").append(t),l=t,t.play().catch(()=>{})},150))},u=(e,t)=>{const n=document.createElement("a");return n.href=e,n.textContent=t,n};for(const t of e.querySelectorAll("[data-gallery-open]"))t.setAttribute("aria-haspopup","dialog"),t.dataset.video&&(t.addEventListener("pointerenter",e=>{a.matches&&"mouse"===e.pointerType&&p(t)}),t.addEventListener("pointerleave",i),t.addEventListener("focus",()=>{t.matches(":focus-visible")&&a.matches&&p(t)}),t.addEventListener("blur",i));c.addEventListener&&c.addEventListener("change",i),document.addEventListener("visibilitychange",()=>{document.hidden&&i()});const m=()=>{const e=document.createElement("div");e.className="pl-music";const n=document.createElement("img");n.alt="Sid\u2019s music library on his phone";const r=document.createElement("label");r.textContent="Scrub the recording";const o=document.createElement("input");o.type="range",o.min="1",o.max="30",o.value="15";const c=e=>t.dataset.base+"/assets/img/coda/g"+String(e).padStart(2,"0")+".jpg",a=()=>{n.src=c(o.value)};o.addEventListener("input",a),a(),r.append(o);const d=document.createElement("p");return d.textContent="Screen recording, no audio.",e.append(n,r,d),e};e.addEventListener("click",e=>{const c=e.target.closest("[data-gallery-open]");if(!(!c||0!==e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey))if(e.preventDefault(),i(),d=c,r.textContent=c.querySelector("h2").textContent,n.replaceChildren(),c.dataset.video){const e=document.createElement("video");e.controls=!0,e.playsInline=!0,e.muted=!0,e.poster=c.querySelector("img").src,e.src=c.dataset.video;const r=document.createElement("p");r.className="pl-viewer__links",c.dataset.full&&r.append(u(c.dataset.full,"Open full experiment")),r.append(u(c.href,"Open recording")),e.addEventListener("error",()=>{r.prepend(document.createTextNode("This preview couldn\u2019t play here. "))},{once:!0}),n.append(e,r),t.showModal(),o.focus({preventScroll:!0}),e.play().catch(()=>{})}else n.append(m()),t.showModal(),o.focus({preventScroll:!0})}),o.addEventListener("click",()=>t.close()),t.addEventListener("click",e=>{if(e.target!==t)return;const n=t.getBoundingClientRect();(e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom)&&t.close()}),t.addEventListener("close",()=>{const e=n.querySelector("video");e&&(e.pause(),e.removeAttribute("src"),e.load()),n.replaceChildren(),d&&d.focus({preventScroll:!0}),i()})})();
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = document.querySelector('#pl-viewer');
  const visible = new Set();
  const playing = new Map();
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'pl-preview-toggle';
  let preference;
  const previewsEnabled = () => preference ?? !motion.matches;
  function stop(card, video) {
    playing.delete(card);
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.remove();
  }
  function sync() {
    toggle.textContent = previewsEnabled() ? 'Pause previews' : 'Play previews';
    const targets = document.hidden || dialog.open || !previewsEnabled()
      ? [] : [...visible].slice(0, 2);
    for (const [card, video] of playing) {
      if (!targets.includes(card)) stop(card, video);
    }
    for (const card of targets) {
      if (playing.has(card)) continue;
      const video = document.createElement('video');
      video.muted = true;
      video.playsInline = true;
      video.loop = true;
      video.setAttribute('aria-hidden', 'true');
      video.addEventListener('playing', () => video.classList.add('pl-ready'), { once: true });
      card.querySelector('.pl-media').append(video);
      playing.set(card, video);
      video.src = card.dataset.video;
      video.play().catch(() => {});
    }
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    sync();
  }, { threshold: 0.55 });
  document.querySelectorAll('[data-gallery-open][data-video]').forEach(card => observer.observe(card));
  new MutationObserver(sync).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  toggle.addEventListener('click', () => {
    preference = !previewsEnabled();
    sync();
  });
  document.querySelector('.pl-intro').append(toggle);
  sync();
})();

(() => {
  const viewer = document.querySelector('#pl-viewer');
  const content = viewer.querySelector('.pl-viewer__content');
  const notes = JSON.parse(document.querySelector('#play-project-notes').textContent);
  new MutationObserver(() => {
    const recording = content.querySelector('video');
    if (!viewer.open || !recording || content.querySelector('.pl-notes')) return;
    const slug = new URL(recording.src).pathname.split('/')[4];
    if (!notes[slug]) return;
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    const text = document.createElement('p');
    details.className = 'pl-notes';
    summary.textContent = 'Read more';
    text.textContent = notes[slug];
    details.append(summary, text);
    content.append(details);
  }).observe(content, { childList: true });
})();
