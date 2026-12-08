(function () {
  var stage = document.getElementById('play-stage');
  var lab = stage && stage.querySelector('.lab');
  if (!stage || !lab || document.querySelector('.play-curation')) return;

  var items = [
    { id: 'atlas', title: 'Latent Atlas', line: 'Explore The Met by visual meaning.', image: '/assets/img/play-atlas-cover.jpg', tags: ['Curated view', 'The Met', 'WebGPU'] },
    { id: 'feral', title: 'FERAL', line: 'Live sightings score a living planet.', image: '/assets/media/ai-prototypes/feral/FERAL-walkthrough-poster.webp', tags: ['Live data', 'WebGPU'] }
  ];
  var section = document.createElement('section');
  section.className = 'play-curation';
  section.setAttribute('aria-labelledby', 'play-curation-title');
  section.innerHTML = '<div class="play-curation__intro"><h2 id="play-curation-title">Two things to try</h2></div><div class="play-curation__grid"></div>';
  var grid = section.querySelector('.play-curation__grid');
  items.forEach(function (item, index) {
    var article = document.createElement('article');
    article.className = 'play-curation__card';
    article.innerHTML = '<button type="button" data-play-open="' + item.id + '" aria-haspopup="dialog" aria-label="Open ' + item.title + ': ' + item.line + '"><img src="' + item.image + '" alt=""' + (index ? ' loading="lazy"' : ' fetchpriority="high"') + '><div class="play-curation__copy"><span class="play-curation__eyebrow"></span><h3>' + item.title + '</h3><p>' + item.line + '</p><ul class="play-curation__tags">' + item.tags.map(function (tag) { return '<li>' + tag + '</li>'; }).join('') + '</ul></div></button>';
    article.querySelector('button').setAttribute('aria-label', item.id === 'atlas'
      ? 'Explore the Latent Atlas artwork preview'
      : 'Play the FERAL walkthrough');
    grid.appendChild(article);
  });
  stage.insertBefore(section, lab);
  var archive = document.createElement('details');
  archive.className = 'play-archive';
  archive.innerHTML = '<summary>Open full experiment index</summary>';
  lab.parentNode.insertBefore(archive, lab);
  archive.appendChild(lab);

  var feral = document.createElement('dialog');
  feral.className = 'play-dialog';
  feral.setAttribute('aria-labelledby', 'feral-dialog-title');
  feral.innerHTML = '<div class="play-dialog__shell"><div class="play-dialog__top"><h2 id="feral-dialog-title">FERAL</h2><button class="play-dialog__close" type="button" aria-label="Close FERAL">×</button></div><video controls playsinline preload="none" poster="/assets/media/ai-prototypes/feral/FERAL-walkthrough-poster.webp"></video><p class="play-dialog__note">Silent walkthrough, 16.8 seconds. <a href="/ai-prototypes/feral/">Open full experiment</a> <span aria-hidden="true">·</span> <a href="/assets/media/ai-prototypes/feral/FERAL-walkthrough.mp4">Original video</a></p></div>';
  var atlas = document.createElement('dialog');
  atlas.className = 'play-dialog atlas-dialog';
  atlas.setAttribute('aria-labelledby', 'atlas-dialog-title');
  atlas.innerHTML = '<div class="play-dialog__shell"><div class="play-dialog__top"><h2 id="atlas-dialog-title">Latent Atlas</h2><button class="play-dialog__close" type="button" aria-label="Close Latent Atlas">×</button></div><div class="atlas-dialog__grid"><button class="atlas-choice" type="button" data-atlas="436293" aria-pressed="true">Flowers</button><button class="atlas-choice" type="button" data-atlas="435877" aria-pressed="false">Landscapes</button><button class="atlas-choice" type="button" data-atlas="459082" aria-pressed="false">Portraits</button></div><div class="atlas-result" aria-live="polite"></div><p class="play-dialog__note"><a href="/ai-prototypes/latent-atlas/">Open full experiment</a> <span aria-hidden="true">·</span> about 300 MB, best on desktop Wi-Fi.</p></div>';
  document.body.append(feral, atlas);
  var feralVideo = feral.querySelector('video');
  var feralNote = feral.querySelector('.play-dialog__note');
  function feralFailure() {
    feralNote.innerHTML = 'Playback could not start. <a href="/ai-prototypes/feral/">Open full experiment</a> <span aria-hidden="true">·</span> <a href="/assets/media/ai-prototypes/feral/FERAL-walkthrough.mp4">Original video</a>';
  }
  feralVideo.addEventListener('error', feralFailure);
  var last = null;
  function close(dialog) {
    var video = dialog.querySelector('video');
    if (video) { video.pause(); video.removeAttribute('src'); video.load(); }
    dialog.close();
    if (last) last.focus({ preventScroll: true });
  }
  [feral, atlas].forEach(function (dialog) {
    dialog.addEventListener('click', function (event) { if (event.target === dialog) close(dialog); });
    dialog.querySelector('.play-dialog__close').addEventListener('click', function () { close(dialog); });
    dialog.addEventListener('cancel', function (event) { event.preventDefault(); close(dialog); });
  });
  section.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-play-open]');
    if (!trigger) return;
    last = trigger;
    var dialog = trigger.dataset.playOpen === 'feral' ? feral : atlas;
    dialog.showModal();
    if (dialog === feral) {
      feralNote.innerHTML = 'Silent walkthrough, 16.8 seconds. <a href="/ai-prototypes/feral/">Open full experiment</a> <span aria-hidden="true">·</span> <a href="/assets/media/ai-prototypes/feral/FERAL-walkthrough.mp4">Original video</a>';
      feralVideo.src = '/assets/media/ai-prototypes/feral/FERAL-walkthrough.mp4';
      feralVideo.play().catch(function () { feralFailure(); });
    }
  });
  var art = {
    '436293': { image: '/assets/media/ai-prototypes/latent-atlas/preview/436293.webp', title: 'Still Life with Flowers and Fruit', credit: 'Henri Fantin-Latour, 1866 · The Met Open Access' },
    '435877': { image: '/assets/media/ai-prototypes/latent-atlas/preview/435877.webp', title: 'Mont Sainte-Victoire and the Viaduct of the Arc River Valley', credit: 'Paul Cézanne, 1882–85 · The Met Open Access' },
    '459082': { image: '/assets/media/ai-prototypes/latent-atlas/preview/459082.webp', title: 'Portrait of Gerard de Lairesse', credit: 'The Met Open Access' }
  };
  function showArt(id) {
    var item = art[id];
    atlas.querySelector('.atlas-result').innerHTML = '<figure><img src="' + item.image + '" alt="' + item.title + '"><figcaption><a href="https://www.metmuseum.org/art/collection/search/' + id + '">' + item.title + '</a><br>' + item.credit + '</figcaption></figure>';
    atlas.querySelectorAll('[data-atlas]').forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.atlas === id)); });
  }
  showArt('436293');
  atlas.addEventListener('click', function (event) { var choice = event.target.closest('[data-atlas]'); if (choice) showArt(choice.dataset.atlas); });
})();
