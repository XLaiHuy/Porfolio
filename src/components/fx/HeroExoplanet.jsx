import { useEffect, useRef, useState } from 'react';
import earthBumpUrl from '../../assets/images/hero-earth-bump.webp';
import earthCloudsUrl from '../../assets/images/hero-earth-clouds.webp';
import earthDayUrl from '../../assets/images/hero-earth-day.webp';
import earthFallbackImg from '../../assets/images/hero-earth-fallback.webp';
import earthNightUrl from '../../assets/images/hero-earth-night.webp';
import earthSpecUrl from '../../assets/images/hero-earth-spec.webp';

const BASE_SPIN = (Math.PI * 2) / 28.0; // ~28 seconds per full Earth-like axial rotation
const INITIAL_ROT = -1.62; // Frames Asia-Pacific / Vietnam in crisp daylight with twilight Africa/Europe

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uDay;
uniform sampler2D uNight;
uniform sampler2D uClouds;
uniform sampler2D uBump;
uniform sampler2D uSpec;
uniform float uRot;
uniform float uHover;
uniform float uCanvasPx;

const float PI = 3.14159265359;
const float TWO_PI = 6.28318530718;

vec3 tiltVec(vec3 v) {
  // Earth-like 23.4 deg axial tilt around Z + slight polar pitch around X
  float cZ = 0.91775;
  float sZ = 0.39715;
  vec3 vr = vec3(v.x * cZ - v.y * sZ, v.x * sZ + v.y * cZ, v.z);
  float cX = 0.985;
  float sX = -0.172;
  return vec3(vr.x, vr.y * cX - vr.z * sX, vr.y * sX + vr.z * cX);
}

// Dual branch-cut-free spherical sample so hardware mipmaps never seam at atan() +/-PI wrap
vec4 sampleSphere(sampler2D tex, float s1, float s2, float t, float chooseA) {
  vec4 a = texture2D(tex, vec2(s1, t));
  vec4 b = texture2D(tex, vec2(s2, t));
  return mix(b, a, chooseA);
}

void main() {
  vec2 p = vUv / 0.855;
  float r2 = dot(p, p);
  float r = sqrt(r2);

  // Sun direction: ~65% sunlit day hemisphere + rich twilight terminator + shadowed city lights
  vec3 L = normalize(vec3(0.72, 0.28, 0.63));

  // Continuous outer atmospheric limb halo computed across r = 1.0 to eliminate dark rim gap
  float outDist = max(0.0, r - 0.996);
  vec2 dir = p / max(r, 0.0001);
  float sunAlign = smoothstep(-0.28, 0.72, dot(vec3(dir, 0.0), L));
  float innerRim = exp(-outDist * 36.0) * (0.18 + 0.82 * sunAlign);
  float outerRim = exp(-outDist * 11.5) * (0.10 + 0.56 * sunAlign);
  float limbFade = 1.0 - smoothstep(0.095, 0.165, outDist);
  float haloA = clamp((innerRim * 0.60 + outerRim * 0.34) * limbFade * (1.0 + 0.14 * uHover), 0.0, 1.0);
  vec3 haloCol = mix(vec3(0.16, 0.45, 0.96), vec3(0.42, 0.84, 1.0), sunAlign);

  float aa = max(0.0022, 1.35 / max(1.0, uCanvasPx * 0.4275));
  float surfMask = smoothstep(1.0 + aa, 1.0 - aa, r);

  if (surfMask <= 0.0001) {
    gl_FragColor = vec4(haloCol * haloA, haloA);
    return;
  }

  float rSafe = min(r, 0.9999);
  vec3 N = vec3(p.x, p.y, sqrt(max(0.0, 1.0 - rSafe * rSafe)));
  vec3 Nt = tiltVec(N);
  vec3 Lt = tiltVec(L);
  vec3 Vt = tiltVec(vec3(0.0, 0.0, 1.0));
  vec3 Ht = normalize(Lt + Vt);

  float rotTurn = uRot / TWO_PI;
  float u1 = atan(Nt.x, Nt.z) / TWO_PI + 0.5 - rotTurn;
  float u2 = atan(-Nt.x, -Nt.z) / TWO_PI - rotTurn;
  float v = 0.5 - asin(clamp(Nt.y, -1.0, 1.0)) / PI;
  float chooseA = step(0.0, Nt.z);

  float oceanMask = sampleSphere(uSpec, u1, u2, v, chooseA).r;
  float landMask = 1.0 - smoothstep(0.25, 0.75, oceanMask);

  // Land topographic bump relief
  float du = 1.0 / 1024.0;
  float dv = 1.0 / 512.0;
  float hC = sampleSphere(uBump, u1, u2, v, chooseA).r;
  float hR = sampleSphere(uBump, u1 + du, u2 + du, v, chooseA).r;
  float hD = sampleSphere(uBump, u1, u2, clamp(v + dv, 0.001, 0.999), chooseA).r;
  float dhdu = hR - hC;
  float dhdv = hD - hC;
  vec3 eastT = normalize(vec3(Nt.z, 0.0, -Nt.x) + vec3(0.0001, 0.0, 0.0));
  vec3 northT = cross(Nt, eastT);
  vec3 Nbt = normalize(Nt + (eastT * (-dhdu * 2.2) + northT * (dhdv * 2.2)) * landMask);

  vec3 dayTex = sampleSphere(uDay, u1, u2, v, chooseA).rgb;
  vec3 nightTex = sampleSphere(uNight, u1, u2, v, chooseA).rgb;

  // Independently drifting 2K NASA satellite clouds + soft cloud drop shadows
  float cloudShift = uRot * 0.0075;
  float cRaw = sampleSphere(uClouds, u1 - cloudShift, u2 - cloudShift, v, chooseA).r;
  float cloud = smoothstep(0.07, 0.90, cRaw);
  float cShadRaw = sampleSphere(
    uClouds,
    u1 - cloudShift - 0.0032,
    u2 - cloudShift - 0.0032,
    clamp(v + 0.0020, 0.002, 0.998),
    chooseA
  ).r;
  float cloudShadow = smoothstep(0.10, 0.85, cShadRaw);

  float ndotl = dot(Nt, Lt);
  float ndotlBump = dot(Nbt, Lt);
  float diff = smoothstep(-0.10, 0.92, ndotlBump);
  float dayFade = smoothstep(-0.16, 0.22, ndotl);
  float nightFade = smoothstep(0.12, -0.22, ndotl);

  // Crisp ocean sunlight glint suppressed beneath cloud deck
  float ndoth = max(dot(Nt, Ht), 0.0);
  float spec =
    (pow(ndoth, 48.0) * oceanMask * smoothstep(0.0, 0.45, ndotl) * 0.56 +
      pow(ndoth, 10.0) * oceanMask * smoothstep(-0.04, 0.55, ndotl) * 0.14) *
    (1.0 - cloud * 0.82);

  // Subtle twilight atmospheric Rayleigh band along terminator
  float twi = exp(-pow((ndotl - 0.01) * 6.0, 2.0));
  vec3 twilight = mix(vec3(0.18, 0.48, 0.98), vec3(0.96, 0.44, 0.20), 0.16) * twi * 0.22;

  vec3 nightBase = dayTex * vec3(0.025, 0.042, 0.095) + vec3(0.006, 0.014, 0.042);
  vec3 dayLit = dayTex * (0.04 + diff * 1.24) * (1.0 - cloudShadow * 0.36) + vec3(0.84, 0.93, 1.0) * spec;
  vec3 cityGlow = pow(max(nightTex, vec3(0.0)), vec3(0.90)) * vec3(1.55, 1.15, 0.72) * nightFade * (1.0 - cloud * 0.62);
  vec3 groundCol = mix(nightBase, dayLit, dayFade) + cityGlow + twilight;

  float cloudLitDiff = smoothstep(-0.14, 0.82, ndotl);
  vec3 cloudCol = mix(vec3(0.02, 0.04, 0.10), vec3(0.96, 0.98, 1.0), cloudLitDiff) + twilight * 0.55;
  vec3 surface = mix(groundCol, cloudCol, cloud * 0.76);

  // Fresnel electric-cyan atmospheric limb scatter inside sphere silhouette
  float fresnel = pow(1.0 - max(N.z, 0.0), 3.3);
  float dayRim = smoothstep(-0.28, 0.56, ndotl);
  surface += vec3(0.24, 0.68, 1.0) * fresnel * (0.12 + 0.96 * dayRim) * (1.0 + 0.16 * uHover);

  // Premultiplied compositing of anti-aliased sphere over continuous outer halo
  vec3 finalRgb = surface * surfMask + (haloCol * haloA) * (1.0 - surfMask);
  float finalA = surfMask + haloA * (1.0 - surfMask);
  gl_FragColor = vec4(finalRgb, finalA);
}
`;

function compileShader(gl, type, source) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, source);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

/* 3D WebGL Axial-Spinning 2K NASA Earth (23.4° tilt, 28s/rev, day/night city lights, drag inertia, WebP fallback) */
export function HeroExoplanet() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const rectRef = useRef(null);
  const rotRef = useRef(INITIAL_ROT);
  const velRef = useRef(BASE_SPIN);
  const dragRef = useRef({ active: false, lastX: 0, lastTs: 0 });
  const hoverTargetRef = useRef(0);
  const inViewRef = useRef(true);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return undefined;

    const measure = () => {
      rectRef.current = stage.getBoundingClientRect();
    };
    measure();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl =
      canvas.getContext('webgl', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      }) ||
      canvas.getContext('experimental-webgl', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
      });

    if (!gl) return undefined;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return undefined;

    const prog = gl.createProgram();
    if (!prog) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return undefined;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return undefined;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'aPos');
    const uDayLoc = gl.getUniformLocation(prog, 'uDay');
    const uNightLoc = gl.getUniformLocation(prog, 'uNight');
    const uCloudsLoc = gl.getUniformLocation(prog, 'uClouds');
    const uBumpLoc = gl.getUniformLocation(prog, 'uBump');
    const uSpecLoc = gl.getUniformLocation(prog, 'uSpec');
    const uRotLoc = gl.getUniformLocation(prog, 'uRot');
    const uHoverLoc = gl.getUniformLocation(prog, 'uHover');
    const uCanvasPxLoc = gl.getUniformLocation(prog, 'uCanvasPx');

    const anisoExt =
      gl.getExtension('EXT_texture_filter_anisotropic') ||
      gl.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
      gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
    const maxAniso = anisoExt
      ? Math.min(8, gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 1)
      : 1;

    const createPotTexture = () => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (anisoExt && maxAniso > 1) {
        gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, maxAniso);
      }
      return t;
    };

    const dayTex = createPotTexture();
    const nightTex = createPotTexture();
    const cloudTex = createPotTexture();
    const bumpTex = createPotTexture();
    const specTex = createPotTexture();

    let disposed = false;
    let texReady = false;
    let raf = 0;
    let running = false;
    let lastTs = 0;
    let lastDrawTs = 0;
    let hoverSmooth = 0;

    const saveData = Boolean(navigator.connection?.saveData);
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const glRenderer = debugInfo ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '') : '';
    const isSoftwareGpu = /swiftshader|llvmpipe|software|basic render/i.test(glRenderer);
    const isLowTier =
      saveData ||
      isSoftwareGpu ||
      (typeof navigator !== 'undefined' && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4);
    let minFrameMs = isLowTier ? 15.5 : 7.2; // Unlocks native 60Hz & 120Hz displays; adapts smoothly on software/constrained GPUs
    let slowFrames = 0;

    const syncCanvasSize = () => {
      const r = stage.getBoundingClientRect();
      rectRef.current = r;
      const mobileNow = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, mobileNow || isSoftwareGpu ? 1.5 : 2);
      const maxPx = mobileNow || isSoftwareGpu ? 540 : 960;
      const px = Math.max(280, Math.min(maxPx, Math.round((r.width || 480) * dpr)));
      if (canvas.width !== px || canvas.height !== px) {
        canvas.width = px;
        canvas.height = px;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    syncCanvasSize();

    const drawFrame = () => {
      if (!texReady || disposed) return;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, dayTex);
      gl.uniform1i(uDayLoc, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, nightTex);
      gl.uniform1i(uNightLoc, 1);

      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, cloudTex);
      gl.uniform1i(uCloudsLoc, 2);

      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, bumpTex);
      gl.uniform1i(uBumpLoc, 3);

      gl.activeTexture(gl.TEXTURE4);
      gl.bindTexture(gl.TEXTURE_2D, specTex);
      gl.uniform1i(uSpecLoc, 4);

      gl.uniform1f(uRotLoc, rotRef.current);
      gl.uniform1f(uHoverLoc, hoverSmooth);
      gl.uniform1f(uCanvasPxLoc, canvas.width);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const tick = (now) => {
      raf = 0;
      if (!running || !inViewRef.current || document.hidden || disposed) {
        running = false;
        return;
      }

      if (lastDrawTs && now - lastDrawTs < minFrameMs) {
        raf = requestAnimationFrame(tick);
        return;
      }
      lastDrawTs = now;

      const dtSec = Math.min(0.05, Math.max(0.001, (now - (lastTs || now)) / 1000));
      lastTs = now;

      if (!dragRef.current.active) {
        rotRef.current += velRef.current * dtSec;
        velRef.current += (BASE_SPIN - velRef.current) * (1 - Math.exp(-2.8 * dtSec));
      }
      hoverSmooth += (hoverTargetRef.current - hoverSmooth) * (1 - Math.exp(-10 * dtSec));

      const drawStart = performance.now();
      drawFrame();
      if (minFrameMs < 15.5) {
        if (performance.now() - drawStart > 6.5) {
          slowFrames += 1;
          if (slowFrames >= 3) minFrameMs = 15.5;
        } else {
          slowFrames = 0;
        }
      }
      if (running) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || !texReady || reducedMotion || !inViewRef.current || document.hidden || disposed) return;
      running = true;
      lastTs = 0;
      lastDrawTs = 0;
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const texSpecs = [
      { tex: dayTex, src: earthDayUrl },
      { tex: nightTex, src: earthNightUrl },
      { tex: cloudTex, src: earthCloudsUrl },
      { tex: bumpTex, src: earthBumpUrl },
      { tex: specTex, src: earthSpecUrl },
    ];
    let loadedCount = 0;
    let loadFailed = false;
    const images = texSpecs.map(({ tex, src }) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (disposed || loadFailed) return;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        loadedCount += 1;
        if (loadedCount === texSpecs.length) {
          texReady = true;
          setWebglReady(true);
          drawFrame();
          start();
        }
      };
      img.onerror = () => {
        loadFailed = true;
      };
      img.src = src;
      return img;
    });

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            syncCanvasSize();
            drawFrame();
          })
        : null;
    ro?.observe(stage);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              inViewRef.current = Boolean(entry.isIntersecting);
              if (inViewRef.current) start();
              else stop();
            },
            { rootMargin: '80px' }
          )
        : null;
    io?.observe(stage);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    const onContextLost = (e) => {
      e.preventDefault();
      stop();
      setWebglReady(false);
    };
    document.addEventListener('visibilitychange', onVisibility);
    canvas.addEventListener('webglcontextlost', onContextLost);

    return () => {
      disposed = true;
      stop();
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
      gl.deleteTexture(dayTex);
      gl.deleteTexture(nightTex);
      gl.deleteTexture(cloudTex);
      gl.deleteTexture(bumpTex);
      gl.deleteTexture(specTex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragRef.current = { active: true, lastX: e.clientX, lastTs: performance.now() };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el) return;

    if (dragRef.current.active) {
      const now = performance.now();
      const dx = e.clientX - dragRef.current.lastX;
      const dtSec = Math.max(0.004, (now - dragRef.current.lastTs) / 1000);
      const dRot = dx * 0.0085;
      rotRef.current += dRot;
      velRef.current = Math.max(-4.2, Math.min(4.2, dRot / dtSec));
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastTs = now;
    }

    if (!rectRef.current) rectRef.current = el.getBoundingClientRect();
    const r = rectRef.current;
    if (!r || !r.width || !r.height) return;

    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    el.style.setProperty('--rx', `${(-clampedY * 4.5).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(clampedX * 5.5).toFixed(2)}deg`);
    el.style.setProperty('--px', `${(clampedX * 7).toFixed(1)}px`);
    el.style.setProperty('--py', `${(clampedY * 7).toFixed(1)}px`);
  };

  const handlePointerEnter = () => {
    hoverTargetRef.current = 1;
    const el = stageRef.current;
    if (el) rectRef.current = el.getBoundingClientRect();
  };

  const endDrag = () => {
    dragRef.current.active = false;
  };

  const handlePointerLeave = () => {
    hoverTargetRef.current = 0;
    dragRef.current.active = false;
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--px', '0px');
    el.style.setProperty('--py', '0px');
  };

  return (
    <div
      ref={stageRef}
      className={`exoplanet-stage ${webglReady ? 'is-webgl' : ''}`}
      aria-hidden="true"
      onPointerEnter={handlePointerEnter}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={handlePointerLeave}
      style={{ '--rx': '0deg', '--ry': '0deg', '--px': '0px', '--py': '0px' }}
    >
      <div className="exoplanet-aura" />
      <div className="exoplanet-tilt">
        <img
          src={earthFallbackImg}
          alt=""
          width="768"
          height="768"
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className="exoplanet-fallback"
        />
        <canvas ref={canvasRef} className="exoplanet-canvas" />
      </div>
    </div>
  );
}
