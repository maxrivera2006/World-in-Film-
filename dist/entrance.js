(() => {
  const page = document.documentElement;
  if (!page.classList.contains('show-entrance')) return;

  const intro = document.querySelector('#entrance');
  const skip = intro.querySelector('button');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const globe = intro.querySelector('canvas').getContext('2d');
  const mapContext = document.createElement('canvas').getContext('2d', {willReadFrequently: true});
  let frame;

  function onFocus(event) {
    if (!intro.contains(event.target)) finish();
  }

  function finish() {
    const restoreFocus = document.activeElement === skip;
    cancelAnimationFrame(frame);
    page.classList.remove('show-entrance');
    document.removeEventListener('focusin', onFocus);
    reducedMotion.removeEventListener('change', finish);
    observer.disconnect();
    if (restoreFocus) document.querySelector('.brand').focus({preventScroll: true});
  }

  const observer = new MutationObserver(() => {
    if (!page.classList.contains('show-entrance')) finish();
  });
  observer.observe(page, {attributes: true, attributeFilter: ['class']});
  skip.addEventListener('click', finish);
  document.addEventListener('focusin', onFocus);
  reducedMotion.addEventListener('change', finish);
  intro.addEventListener('animationend', event => {
    if (event.animationName === 'entrance-reveal') finish();
  });
  try {
    sessionStorage.setItem('world-in-film-entrance-seen', '1');
  } catch {
    // Session storage is optional.
  }

  if (!globe || !mapContext) {
    finish();
    return;
  }

  const texture = new Image();
  texture.src = 'assets/globe-map.png';
  texture.decode().then(() => {
    if (!page.classList.contains('show-entrance')) return;

    const size = globe.canvas.width;
    const earth = globe.createImageData(size, size);
    const {width, height} = texture;
    mapContext.canvas.width = width;
    mapContext.canvas.height = height;
    mapContext.drawImage(texture, 0, 0);
    const map = mapContext.getImageData(0, 0, width, height).data;
    const radius = size / 2;
    const pixels = [];
    const tilt = 0.19;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const nx = (x + 0.5 - radius) / radius;
        const ny = (radius - y - 0.5) / radius;
        const distance = Math.hypot(nx, ny);
        if (distance >= 1) continue;
        const nz = Math.sqrt(1 - distance * distance);
        const vertical = ny * Math.cos(tilt) + nz * Math.sin(tilt);
        const depth = nz * Math.cos(tilt) - ny * Math.sin(tilt);
        const row = Math.min(height - 1, Math.floor((0.5 - Math.asin(vertical) / Math.PI) * height));
        pixels.push({
          index: (y * size + x) * 4,
          row: row * width,
          longitude: (Math.atan2(nx, depth) / (2 * Math.PI) + 0.5) * width,
          shade: 0.78 + 0.22 * Math.max(0, nz - nx * 0.25 + ny * 0.12),
          alpha: Math.min(255, (1 - distance) * radius * 255)
        });
      }
    }

    const start = performance.now();
    const spinDuration = 1850;
    function draw(now) {
      const progress = Math.min(1, (now - start) / spinDuration);
      const offset = width * (1.3 + (1 - (1 - progress) ** 2) * 1.03);
      for (const pixel of pixels) {
        const index = pixel.index;
        const sample = (pixel.row + Math.floor(pixel.longitude + offset) % width) * 4;
        earth.data[index] = map[sample] * pixel.shade;
        earth.data[index + 1] = map[sample + 1] * pixel.shade;
        earth.data[index + 2] = map[sample + 2] * pixel.shade;
        earth.data[index + 3] = pixel.alpha;
      }
      globe.putImageData(earth, 0, 0);
      if (progress < 1) frame = requestAnimationFrame(draw);
    }

    draw(start);
    intro.classList.add('is-playing');
  }).catch(finish);
})();
