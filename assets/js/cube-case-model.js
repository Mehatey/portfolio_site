const stage = document.querySelector(".cube-model-stage");

if (stage && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      startModel(stage).catch(() => {
        // The authored image remains visible if WebGL or the model cannot load.
        stage.querySelector("canvas")?.remove();
      });
    },
    { rootMargin: "320px" }
  );
  observer.observe(stage);
}

async function startModel(mount) {
  const [THREE, { GLTFLoader }] = await Promise.all([import("three"), import("three/addons/loaders/GLTFLoader.js")]);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  mount.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 100);
  const hemi = new THREE.HemisphereLight(0xd7edff, 0x846b57, 2.35);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffe4bc, 3.2);
  key.position.set(-3, 5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xb0d8ff, 2.7);
  rim.position.set(4, 3, -5);
  scene.add(rim);

  const gltf = await new GLTFLoader().loadAsync(mount.dataset.modelSrc);
  const figure = gltf.scene;
  const bounds = new THREE.Box3().setFromObject(figure);
  const size = bounds.getSize(new THREE.Vector3());
  const unit = 4.2 / Math.max(size.y, 0.001);
  figure.scale.setScalar(unit);
  const scaledCenter = new THREE.Box3().setFromObject(figure).getCenter(new THREE.Vector3());
  figure.position.sub(scaledCenter);
  const rig = new THREE.Group();
  rig.add(figure);
  scene.add(rig);

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const mixer = gltf.animations.length ? new THREE.AnimationMixer(figure) : null;
  if (mixer) mixer.clipAction(gltf.animations.find((clip) => /idle/i.test(clip.name)) || gltf.animations[0]).play();
  const clock = new THREE.Clock();
  let visible = true;
  let dragging = false;
  let lastX = 0;
  let angle = -0.2;
  let elapsed = 0;

  function resize() {
    const w = mount.clientWidth;
    const h = mount.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(0, 0.1, 9.4 * Math.max(1, 0.6 / camera.aspect));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(mount);
  resize();
  mount.tabIndex = 0;
  mount.setAttribute("aria-label", "Interactive 3D Cube Guy. Drag or use left and right arrow keys to rotate the character.");
  mount.classList.add("is-ready");

  mount.addEventListener("pointerdown", (event) => {
    dragging = true;
    lastX = event.clientX;
    mount.setPointerCapture(event.pointerId);
  });
  mount.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    angle += (event.clientX - lastX) * 0.009;
    lastX = event.clientX;
    rig.rotation.y = angle;
    if (motion.matches) renderer.render(scene, camera);
  });
  mount.addEventListener("pointerup", () => {
    dragging = false;
  });
  mount.addEventListener("pointercancel", () => {
    dragging = false;
  });
  mount.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    angle += event.key === "ArrowLeft" ? -0.22 : 0.22;
    rig.rotation.y = angle;
    renderer.render(scene, camera);
  });

  let frameHandle = 0;
  function schedule() {
    if (!frameHandle && visible && !document.hidden && !motion.matches) frameHandle = requestAnimationFrame(frame);
  }
  const visibility = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (visible) schedule();
  });
  visibility.observe(mount);
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", schedule);
  function frame() {
    frameHandle = 0;
    const delta = Math.min(clock.getDelta(), 0.04);
    if (!visible || document.hidden || motion.matches) return;
    elapsed += delta;
    if (!dragging) angle += delta * 0.16;
    rig.rotation.y = angle;
    rig.position.y = Math.sin(elapsed * 0.9) * 0.055;
    if (mixer) mixer.update(delta);
    renderer.render(scene, camera);
    schedule();
  }
  schedule();
}
