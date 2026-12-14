import * as THREE from 'three';

let cachedIsSoftwareGl: boolean | null = null;

/**
 * Detects CPU/software WebGL renderers (SwiftShader, llvmpipe, WARP) using
 * the WebGL renderer string so rendering cost (pixel ratio, transmission,
 * frame pacing) can adapt without altering scene geometry or layout.
 */
export function detectSoftwareWebGl(): boolean {
  if (cachedIsSoftwareGl !== null) return cachedIsSoftwareGl;
  if (typeof document === 'undefined') {
    cachedIsSoftwareGl = false;
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedIsSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedIsSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedIsSoftwareGl;
  } catch {
    cachedIsSoftwareGl = true;
    return true;
  }
}

/**
 * Generates a tileable grayscale brushed-metal texture for the golden orbital ring
 * to deliver authentic anisotropic surface micro-relief without external image files.
 */
export function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y++) {
      const lum = 112 + Math.floor((Math.sin(y * 0.7) * 0.5 + Math.cos(y * 2.3) * 0.5) * 28);
      ctx.fillStyle = `rgb(${lum}, ${lum}, ${lum})`;
      ctx.fillRect(0, y, 256, 1);
    }

    for (let i = 0; i < 420; i++) {
      const y = (i * 37) % 256;
      const x = (i * 71) % 256;
      const len = 30 + ((i * 19) % 90);
      const bright = i % 2 === 0 ? 'rgba(225,225,225,0.22)' : 'rgba(40,40,40,0.2)';
      ctx.fillStyle = bright;
      ctx.fillRect(x, y, len, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 1);
  texture.colorSpace = THREE.NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a crisp high-contrast procedural label sprite texture for each 3D division node,
 * adapting between elevated porcelain-white cards (Pearl) and midnight-navy panels (Original).
 */
export function createNodeLabelTexture(
  indexLabel: string,
  title: string,
  accentHex: string,
  maxAnisotropy: number,
  themeMode: 'pearl' | 'midnight' = 'pearl',
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const isMidnight = themeMode === 'midnight';
    const x = 18;
    const y = 20;
    const w = 476;
    const h = 100;
    const r = 20;

    ctx.save();
    ctx.shadowColor = isMidnight ? 'rgba(0, 0, 0, 0.45)' : 'rgba(11, 31, 58, 0.16)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 6;

    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();

    ctx.fillStyle = isMidnight ? 'rgba(4, 17, 34, 0.94)' : 'rgba(255, 255, 255, 0.96)';
    ctx.fill();
    ctx.restore();

    ctx.lineWidth = 3.5;
    ctx.strokeStyle = accentHex;
    ctx.stroke();

    // Accent bar on left edge inside the card
    ctx.fillStyle = accentHex;
    ctx.fillRect(x + 14, y + 24, 6, h - 48);

    // Index text
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillStyle = accentHex;
    ctx.textBaseline = 'middle';
    ctx.fillText(indexLabel, 50, 71);

    // Subtle vertical separator
    ctx.fillStyle = isMidnight ? 'rgba(148, 163, 184, 0.35)' : 'rgba(11, 31, 58, 0.14)';
    ctx.fillRect(108, 42, 2, 56);

    // High-contrast division label
    ctx.font = '700 38px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = isMidnight ? '#F8FAFC' : '#0B1F3A';
    ctx.fillText(title, 130, 72);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(maxAnisotropy || 1, 8);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a soft radial shadow texture to gently ground the floating 3D hub
 * against the bright sunlit pearl hero surface.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
    grad.addColorStop(0, 'rgba(11, 31, 58, 0.16)');
    grad.addColorStop(0.45, 'rgba(13, 91, 255, 0.08)');
    grad.addColorStop(1, 'rgba(11, 31, 58, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}


/**
 * Generates deterministic Fibonacci sphere points for the holographic dotted globe core.
 */
export function buildFibonacciSpherePoints(count: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    points.push(
      new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius),
    );
  }

  return points;
}
