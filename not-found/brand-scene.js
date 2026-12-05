// Loyal Primus globe becomes the buoyant middle character of the 404.
export function makeGlobe(image, fontSize) {
  const size = Math.ceil(fontSize * 0.74);
  const pad = Math.ceil(fontSize * 0.07);
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const art = document.createElement("canvas");
  art.width = art.height = Math.ceil((size + pad * 2) * ratio);
  const ctx = art.getContext("2d");
  ctx.scale(ratio, ratio);
  const center = pad + size / 2;
  ctx.filter = "saturate(0.4) contrast(1.12)";
  ctx.drawImage(
    image,
    pad - size * 0.025,
    pad - size * 0.025,
    size * 1.05,
    size * 1.05,
  );
  ctx.filter = "none";
  // Fine metallic edge: the globe reads as the round zero, not a background image.
  const rim = ctx.createLinearGradient(0, pad, 0, pad + size);
  rim.addColorStop(0, "#eff7ff9c");
  rim.addColorStop(0.4, "#a5b3be30");
  rim.addColorStop(1, "#5b666d20");
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(center, center, size * 0.459, 0, Math.PI * 2);
  ctx.stroke();
  const dark = document.createElement("canvas");
  dark.width = art.width;
  dark.height = art.height;
  const shade = dark.getContext("2d");
  shade.drawImage(art, 0, 0);
  shade.globalCompositeOperation = "source-atop";
  shade.fillStyle = "#000000";
  shade.fillRect(0, 0, dark.width, dark.height);
  const ghost = document.createElement("canvas");
  ghost.width = ghost.height = Math.ceil(art.width / ratio / 3);
  ghost.getContext("2d").drawImage(art, 0, 0, ghost.width, ghost.height);
  const hull = [];
  for (let p = 0; p < 12; p++) {
    const angle = (p / 12) * Math.PI * 2;
    hull.push(Math.cos(angle) * size * 0.46, Math.sin(angle) * size * 0.46);
  }
  return {
    art,
    dark,
    ghost,
    w: size,
    h: size,
    pad,
    hull: Float32Array.from(hull),
  };
}

// The environment is deliberately unlit. Contrast comes from the objects,
// the silver water edge and restrained underwater reflections.
export function drawSeascape(ctx, width, height) {
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, width, height);
}
