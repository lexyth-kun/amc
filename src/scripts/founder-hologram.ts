import {reduced as preference} from './motion-core';
function createHologramPortraitTexture(
  img: HTMLImageElement,
  tint: 'primary' | 'ghost'
): HTMLCanvasElement {
  const outW = 380;
  const outH = 430;
  const off = document.createElement('canvas');
  off.width = outW;
  off.height = outH;
  const octx = off.getContext('2d');
  if (!octx) return off;

  // Contain-fit transparent cutout cleanly with subtle headroom above curly hair
  const scale = Math.min((outW * 0.94) / Math.max(1, img.naturalWidth), (outH * 0.96) / Math.max(1, img.naturalHeight));
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  const dx = (outW - dw) * 0.5;
  const dy = outH - dh;

  octx.clearRect(0, 0, outW, outH);
  octx.drawImage(img, dx, dy, dw, dh);
  const frame = octx.getImageData(0, 0, outW, outH);
  const data = frame.data;

  // Copy original alpha for fresnel rim-edge detection along transparent cutout silhouette
  const origAlpha = new Uint8Array(outW * outH);
  for (let p = 0; p < outW * outH; p++) {
    origAlpha[p] = data[p * 4 + 3];
  }

  for (let y = 0; y < outH; y++) {
    const scanStripe = y % 3 === 0 ? 0.80 : 1.07;
    const bottomFade = y > outH * 0.84 ? Math.max(0, 1 - (y - outH * 0.84) / (outH * 0.16)) : 1;

    for (let x = 0; x < outW; x++) {
      const pIdx = y * outW + x;
      const srcAlpha = origAlpha[pIdx] / 255;
      const idx = pIdx * 4;

      if (srcAlpha < 0.02) {
        data[idx + 3] = 0;
        continue;
      }

      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      // Crisp perceptual luminance preserving facial features (eyes, brows, lips, curls) + subtle blazer visibility
      const rawLum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const lifted = Math.min(1, 0.08 + Math.pow(rawLum, 0.96) * 0.90);

      // Compute glowing holographic fresnel rim along transparent cutout silhouette
      let edgeFactor = 0;
      if (x > 2 && x < outW - 3 && y > 2 && y < outH - 3) {
        const minNeighbor = Math.min(
          origAlpha[pIdx - 3],
          origAlpha[pIdx + 3],
          origAlpha[pIdx - outW * 3],
          origAlpha[pIdx + outW * 3]
        ) / 255;
        edgeFactor = Math.max(0, srcAlpha - minNeighbor);
      }

      const curved = Math.min(1, lifted * scanStripe);
      const maskAlpha = srcAlpha * bottomFade;

      if (tint === 'primary') {
        // High-contrast Lusion Electric Sky Blue / Cyan Hologram ramp + bright Fresnel rim
        data[idx] = Math.min(255, Math.round(6 + Math.pow(curved, 1.75) * 205 + edgeFactor * 155));
        data[idx + 1] = Math.min(255, Math.round(42 + Math.pow(curved, 1.1) * 195 + edgeFactor * 120));
        data[idx + 2] = Math.min(255, Math.round(92 + Math.pow(curved, 0.9) * 160 + edgeFactor * 95));
        data[idx + 3] = Math.round(Math.min(1, (0.64 + curved * 0.34 + edgeFactor * 0.3) * maskAlpha) * 255);
      } else {
        // Delicate chromatic cyan-periwinkle parallax echo ghost
        data[idx] = Math.min(255, Math.round(70 + curved * 140));
        data[idx + 1] = Math.min(255, Math.round(170 + curved * 82));
        data[idx + 2] = 255;
        data[idx + 3] = Math.round(Math.min(1, (0.16 + curved * 0.30) * maskAlpha) * 255);
      }
    }
  }

  octx.putImageData(frame, 0, 0);
  return off;
}

export function initFounderHologram(): void {
  const card = document.getElementById('founder-hologram-card');
  const canvas = document.getElementById('founder-hologram-canvas') as HTMLCanvasElement | null;
  if (!card || !canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let reduced = preference.matches;
  const photoSrc = canvas.dataset.photoSrc || '';
  let width = 360;
  let height = 380;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let visible = false;
  let rafId = 0;
  let lastPaint = 0;
  const frameInterval = innerWidth < 768 || navigator.hardwareConcurrency <= 4 ? 32 : 16;

  let targetNx = 0;
  let targetNy = 0;
  let currentNx = 0;
  let currentNy = 0;

  let primaryHoloTex: HTMLCanvasElement | null = null;
  let ghostHoloTex: HTMLCanvasElement | null = null;

  // Deterministic floating hologram data motes
  const motes = Array.from({ length: 30 }, (_, idx) => ({
    x: ((idx * 37) % 100) / 100,
    y: ((idx * 23) % 100) / 100,
    speed: 0.0022 + (idx % 5) * 0.0009,
    size: 1.1 + (idx % 3) * 0.65,
    phase: idx * 0.7,
  }));

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(260, rect.width);
    height = Math.max(280, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const drawHologram = (now: number) => {
    window.cancelAnimationFrame(rafId);
    if (!visible || reduced || document.hidden || document.documentElement.classList.contains('paused')) return;
    if (now - lastPaint < frameInterval) {
      rafId = requestAnimationFrame(drawHologram);
      return;
    }
    lastPaint = now;
    ctx.clearRect(0, 0, width, height);

    currentNx += (targetNx - currentNx) * 0.1;
    currentNy += (targetNy - currentNy) * 0.1;

    const t = now * 0.001;
    const scanPhase = reduced ? 0.36 : (t * 0.32) % 1;
    const emitterY = height * 0.90;

    // 1. Volumetric upward projection light cone from hologram emitter
    const coneGrad = ctx.createLinearGradient(width * 0.5, emitterY, width * 0.5, height * 0.06);
    coneGrad.addColorStop(0, 'rgba(56, 189, 248, 0.36)');
    coneGrad.addColorStop(0.42, 'rgba(125, 211, 252, 0.11)');
    coneGrad.addColorStop(1, 'rgba(125, 211, 252, 0)');
    ctx.beginPath();
    ctx.moveTo(width * 0.28, emitterY);
    ctx.lineTo(width * 0.72, emitterY);
    ctx.lineTo(width * 0.94, height * 0.06);
    ctx.lineTo(width * 0.06, height * 0.06);
    ctx.closePath();
    ctx.fillStyle = coneGrad;
    ctx.fill();

    // 2. Concentric holographic emitter base pedestal rings
    const emitterRadii = [
      { rx: width * 0.34, ry: height * 0.052, alpha: 0.36, dash: [6, 6] },
      { rx: width * 0.24, ry: height * 0.036, alpha: 0.65, dash: [] },
      { rx: width * 0.13, ry: height * 0.020, alpha: 0.9, dash: [] },
    ];
    for (const ring of emitterRadii) {
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash(ring.dash);
      ctx.ellipse(width * 0.5, emitterY, ring.rx, ring.ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(125, 211, 252, ${ring.alpha})`;
      ctx.lineWidth = ring.dash.length ? 1.2 : 1.7;
      ctx.stroke();
      ctx.restore();
    }

    const coreGlow = ctx.createRadialGradient(
      width * 0.5,
      emitterY,
      2,
      width * 0.5,
      emitterY,
      width * 0.30
    );
    coreGlow.addColorStop(0, 'rgba(224, 242, 254, 0.92)');
    coreGlow.addColorStop(0.38, 'rgba(56, 189, 248, 0.42)');
    coreGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.ellipse(width * 0.5, emitterY, width * 0.30, height * 0.058, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3. Subtle background holographic orbital telemetry ellipse
    ctx.save();
    ctx.translate(width * 0.5 + currentNx * 6, height * 0.46 + currentNy * 4);
    ctx.rotate(-0.16 + currentNx * 0.08);
    ctx.beginPath();
    ctx.ellipse(0, 0, width * 0.43, height * 0.14, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.26)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    const orbitA = reduced ? 0.5 : t * 1.15;
    const nodeX = Math.cos(orbitA) * width * 0.43;
    const nodeY = Math.sin(orbitA) * height * 0.14;
    ctx.beginPath();
    ctx.arc(nodeX, nodeY, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(nodeX, nodeY, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.42)';
    ctx.fill();
    ctx.restore();

    // 4. Adrian Ali Muthi's Real Hologram Portrait Projection
    if (primaryHoloTex && ghostHoloTex) {
      const floatY = reduced ? 0 : Math.sin(t * 1.7) * 3.5;
      const drawH = height * 0.88;
      const drawW = drawH * (primaryHoloTex.width / primaryHoloTex.height);
      const baseX = (width - drawW) * 0.5 + currentNx * 10;
      const baseY = height * 0.03 + floatY + currentNy * 7;

      const splitX = 4 + Math.abs(currentNx) * 6;
      const flicker = reduced ? 1 : 0.92 + Math.sin(t * 11) * 0.035 + Math.cos(t * 17) * 0.025;

      // Subtle chromatic cyan-lilac holographic echo behind primary portrait
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.28 * flicker;
      ctx.drawImage(ghostHoloTex, baseX + splitX, baseY - 1, drawW, drawH);
      ctx.globalAlpha = 0.18 * flicker;
      ctx.drawImage(ghostHoloTex, baseX - splitX * 0.7, baseY + 1, drawW, drawH);

      // Primary sharp cyan hologram portrait (preserves deep eyes, brows, curls & suit detail)
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.94 * flicker;
      ctx.drawImage(primaryHoloTex, baseX, baseY, drawW, drawH);

      // Subtle holographic glitch-slice offset during scan wave
      if (!reduced) {
        const glitchY = Math.floor(scanPhase * primaryHoloTex.height);
        const sliceH = 18;
        if (glitchY > 12 && glitchY < primaryHoloTex.height - 24) {
          const destY = baseY + (glitchY / primaryHoloTex.height) * drawH;
          const destH = (sliceH / primaryHoloTex.height) * drawH;
          const jitterX = Math.sin(t * 28) * 5.5;
          ctx.globalAlpha = 0.65;
          ctx.drawImage(
            primaryHoloTex,
            0,
            glitchY,
            primaryHoloTex.width,
            sliceH,
            baseX + jitterX,
            destY,
            drawW,
            destH
          );
        }
      }
      ctx.restore();
    }

    // 5. Sweeping luminous horizontal holographic scanner laser bar
    const scanBarY = height * (0.08 + scanPhase * 0.78);
    const barGrad = ctx.createLinearGradient(0, scanBarY - 22, 0, scanBarY + 22);
    barGrad.addColorStop(0, 'rgba(125, 211, 252, 0)');
    barGrad.addColorStop(0.45, 'rgba(125, 211, 252, 0.22)');
    barGrad.addColorStop(0.5, 'rgba(224, 242, 254, 0.68)');
    barGrad.addColorStop(0.55, 'rgba(125, 211, 252, 0.22)');
    barGrad.addColorStop(1, 'rgba(125, 211, 252, 0)');
    ctx.fillStyle = barGrad;
    ctx.fillRect(0, scanBarY - 22, width, 44);

    // 6. Rising holographic light motes around the portrait
    for (const m of motes) {
      if (!reduced) {
        m.y -= m.speed;
        if (m.y < 0.04) m.y = 0.92;
      }
      const mx = m.x * width + Math.sin(t * 1.4 + m.phase) * 8 + currentNx * 6;
      const my = m.y * height;
      const fade = Math.sin(m.y * Math.PI);
      ctx.beginPath();
      ctx.arc(mx, my, m.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(186, 230, 253, ${Math.max(0.12, fade * 0.72).toFixed(3)})`;
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(drawHologram);
  };

  resize();

  if (photoSrc) {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      primaryHoloTex = createHologramPortraitTexture(img, 'primary');
      ghostHoloTex = createHologramPortraitTexture(img, 'ghost');
      canvas.dataset.hologramPhotoLoaded = 'true';
      drawHologram(performance.now());
    };
    img.src = photoSrc;
  }

  drawHologram(performance.now());

  preference.addEventListener('change', () => {
    reduced = preference.matches;
    if (!reduced) resize();
    drawHologram(performance.now());
  });
  document.addEventListener('visibilitychange', () => drawHologram(performance.now()));
  document.getElementById('pause')?.addEventListener('click', () => drawHologram(performance.now()));

  card.addEventListener(
    'pointermove',
    (e) => {
      if (reduced || document.documentElement.classList.contains('paused')) return;
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
      targetNx = (nx - 0.5) * 2;
      targetNy = (ny - 0.5) * 2;
      card.style.setProperty('--holo-x', `${(nx * 100).toFixed(1)}%`);
      card.style.setProperty('--holo-y', `${(ny * 100).toFixed(1)}%`);
      const tiltY = ((nx - 0.5) * 9).toFixed(2);
      const tiltX = ((0.5 - ny) * 8).toFixed(2);
      card.style.transform = `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    },
    { passive: true }
  );

  card.addEventListener('pointerleave', () => {
    targetNx = 0;
    targetNy = 0;
    card.style.setProperty('--holo-x', '50%');
    card.style.setProperty('--holo-y', '42%');
    card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
  });

  const io = new IntersectionObserver(
    (entries) => {
      visible = Boolean(entries[0]?.isIntersecting);
      if (visible && !reduced && !document.hidden && !document.documentElement.classList.contains('paused')) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(drawHologram);
      } else {
        window.cancelAnimationFrame(rafId);
      }
    },
    { threshold: 0.05 }
  );
  io.observe(canvas);

  window.addEventListener('resize', () => { if (!reduced) resize(); });
}
