(() => {
  const section = document.querySelector('[data-cosmology-lens]');
  if (!section) return;

  const canvas = section.querySelector('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;

  let width = 0;
  let height = 0;
  let ellipses = [];
  let pointer = null;
  let frame = 0;
  const colors = ['#d7d9dc', '#c5c8cc', '#b5b9be', '#a6abb1', '#969ca3', '#e3e5e7'];

  function resize() {
    const bounds = section.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    // Keep the field subtle and consistent in density across screen sizes.
    const count = Math.max(350, Math.round((width * height) / 850));
    ellipses = [];
    for (let index = 0; index < count; index += 1) {
      const rx = 1.2 + Math.random() * 5.3;
      ellipses.push({
        rx,
        ry: rx * (0.5 + Math.random() * 0.3),
        x: 20 + Math.random() * Math.max(0, width - 40),
        y: 10 + Math.random() * Math.max(0, height - 20),
        angle: Math.random() * Math.PI,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 0.48 + Math.random() * 0.4
      });
    }
    draw();
  }

  function draw() {
    cancelAnimationFrame(frame);
    context.clearRect(0, 0, width, height);

    ellipses.forEach((ellipse) => {
      let angle = ellipse.angle;
      let rx = ellipse.rx;
      let ry = ellipse.ry;

      if (pointer) {
        const dx = ellipse.x - pointer.x;
        const dy = ellipse.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const radius = Math.max(150, Math.min(420, width * 0.3));
        const influence = Math.max(0, 1 - distance / radius);
        const strength = influence * influence;
        const radialAngle = Math.atan2(dy, dx);
        const tangentialAngle = radialAngle + Math.PI / 2;
        // Ellipse orientation is π-periodic, so blend along the shortest axis path.
        const angleDelta = 0.5 * Math.atan2(
          Math.sin(2 * (tangentialAngle - ellipse.angle)),
          Math.cos(2 * (tangentialAngle - ellipse.angle))
        );
        angle += angleDelta * strength;

        // Stretch the major axis tangentially and gently compress the radial axis.
        rx *= 1 + 0.85 * strength;
        ry *= 1 - 0.18 * strength;
      }

      context.save();
      context.globalAlpha = ellipse.alpha;
      context.fillStyle = ellipse.color;
      context.translate(ellipse.x, ellipse.y);
      context.rotate(angle);
      context.beginPath();
      context.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      context.fill();
      context.restore();
    });
  }

  function setPointer(event) {
    const bounds = section.getBoundingClientRect();
    pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    draw();
  }

  // pointerdown makes a tap on touch screens show the lensing effect immediately.
  section.addEventListener('pointerdown', setPointer);
  section.addEventListener('pointermove', setPointer);

  section.addEventListener('pointerleave', (event) => {
    // Keep the last touch position visible after a tap; mouse hover resets on exit.
    if (event.pointerType === 'touch') return;
    pointer = null;
    draw();
  });

  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(section);
  } else {
    window.addEventListener('resize', resize, { passive: true });
  }
  resize();
})();
