/* =========================================================================
   RIVO — interaction layer (mounted once the React tree is in the DOM)
   • WebGL chroma-keyed hand that turns with the cursor
   • idle drift, parallax, card tilt + glare
   • about-section word reveal, stat count-up, bronze streak
   • FAQ accordion + halftone dot field (initFaq)
   ========================================================================= */

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
/** Frame-rate independent exponential follow. */
const follow = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));

export function initEffects() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const hero = document.getElementById("hero");
  const handWrap = document.getElementById("handWrap");
  const canvas = document.getElementById("handCanvas");
  const video = document.getElementById("handVideo");
  const hasLegacyHero = Boolean(hero && canvas && video);

  /* ------------------------------------------------------------ pointer -- */

  const pointer = {
    x: 0.5,
    y: 0.5,
    targetX: 0.5,
    targetY: 0.5,
    hasMoved: false,
    lastMove: 0,
    inside: true,
  };

  function pointerActive(now) {
    return pointer.hasMoved && pointer.inside && now - pointer.lastMove < 4000;
  }

  const cards = [...document.querySelectorAll("[data-card]")];

  function glare(clientX, clientY) {
    for (const card of cards) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--gx", `${((clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty("--gy", `${((clientY - r.top) / r.height) * 100}%`);
    }
  }

  const onPointerMove = (event) => {
    pointer.targetX = clamp(event.clientX / window.innerWidth, 0, 1);
    pointer.targetY = clamp(event.clientY / window.innerHeight, 0, 1);
    pointer.hasMoved = true;
    pointer.lastMove = performance.now();
    pointer.inside = true;
    glare(event.clientX, event.clientY);
  };
  if (hasLegacyHero) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }

  const onDocumentLeave = () => {
    pointer.inside = false;
  };
  if (hasLegacyHero) {
    document.addEventListener("pointerleave", onDocumentLeave);
  }

  /* --------------------------------------------------------------- menu --- */

  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");
  const onMenuClick = () => {
    const open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!open));
    menu.classList.toggle("open", !open);
    menu.setAttribute("aria-hidden", String(open));
  };
  menuBtn?.addEventListener("click", onMenuClick);

  /* --------------------------------------------------- cards: tilt ------- */

  function tiltCards(px, py) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const clientX = px * vw;
    const clientY = py * vh;

    for (const card of cards) {
      const r = card.getBoundingClientRect();
      const cx = (clientX - (r.left + r.width / 2)) / vw;
      const cy = (clientY - (r.top + r.height / 2)) / vh;

      const ry = clamp(cx * 2, -1, 1) * 22;
      const rx = clamp(-cy * 2, -1, 1) * 18;
      const tx = clamp(cx * 2, -1, 1) * 0.6;
      const ty = clamp(cy * 2, -1, 1) * 0.6;

      card.style.transform = `translate3d(${tx}rem, ${ty}rem, 0) rotateY(${ry}deg) rotateX(${rx}deg)`;
    }
  }

  /* ---------------------------------------------------------------- hand - */

  const CLIP_SECONDS = 5.04;
  const FACE_ON_AT = 0.36;
  const SAMPLE_EVERY = 0.068;

  let gl = null;
  let texture = null;
  let uTexLocation = null;
  let frames = [];
  let lastUploaded = null;
  let stillImage = null;
  let videoStarted = false;
  let awaitingGesture = false;
  let lastCaptureTime = -1;

  function poseToTime(p) {
    const overdriven = clamp(0.5 + (clamp(p, 0, 1) - 0.5) * 1.12, 0, 1);
    const fraction =
      overdriven <= 0.5
        ? (overdriven / 0.5) * FACE_ON_AT
        : FACE_ON_AT + ((overdriven - 0.5) / 0.5) * (1 - FACE_ON_AT);
    return fraction * CLIP_SECONDS;
  }

  function initGl() {
    const context = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      depth: false,
    });
    if (!context) return null;

    const vertexSource = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = vec2((a_pos.x + 1.0) * 0.5, 1.0 - (a_pos.y + 1.0) * 0.5);
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fragmentSource = `
      precision mediump float;
      varying vec2 v_uv;
      uniform sampler2D u_tex;
      void main() {
        vec4 c = texture2D(u_tex, v_uv);
        float m = max(c.r, c.b);
        float d = c.g - m;
        float alpha = 1.0 - smoothstep(0.10, 0.38, d);
        float spill = smoothstep(0.05, 0.16, d);
        float g = mix(c.g, min(c.g, 0.96 * m), spill);
        gl_FragColor = vec4(c.r * alpha, g * alpha, c.b * alpha, alpha);
      }
    `;

    const compile = (type, source) => {
      const shader = context.createShader(type);
      context.shaderSource(shader, source);
      context.compileShader(shader);
      return shader;
    };

    const program = context.createProgram();
    context.attachShader(program, compile(context.VERTEX_SHADER, vertexSource));
    context.attachShader(program, compile(context.FRAGMENT_SHADER, fragmentSource));
    context.linkProgram(program);
    context.useProgram(program);

    const buffer = context.createBuffer();
    context.bindBuffer(context.ARRAY_BUFFER, buffer);
    context.bufferData(
      context.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      context.STATIC_DRAW,
    );

    const aPos = context.getAttribLocation(program, "a_pos");
    context.enableVertexAttribArray(aPos);
    context.vertexAttribPointer(aPos, 2, context.FLOAT, false, 0, 0);

    const created = context.createTexture();
    texture = created;
    context.bindTexture(context.TEXTURE_2D, texture);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_S, context.CLAMP_TO_EDGE);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_T, context.CLAMP_TO_EDGE);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MIN_FILTER, context.LINEAR);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MAG_FILTER, context.LINEAR);

    uTexLocation = context.getUniformLocation(program, "u_tex");
    context.clearColor(0, 0, 0, 0);
    return context;
  }

  const cacheCanvas = document.createElement("canvas");
  cacheCanvas.width = 495;
  cacheCanvas.height = 660;
  const cacheCtx = cacheCanvas.getContext("2d");

  function captureFrame() {
    if (video.readyState < 2) return;
    const time = video.currentTime;
    if (time <= 0) return;
    if (lastCaptureTime >= 0 && time - lastCaptureTime < SAMPLE_EVERY) return;
    lastCaptureTime = time;

    cacheCtx.drawImage(video, 0, 0, cacheCanvas.width, cacheCanvas.height);
    if (typeof createImageBitmap !== "function") return;

    createImageBitmap(cacheCanvas)
      .then((bitmap) => {
        frames.push({ time, bitmap });
        frames.sort((a, b) => a.time - b.time);
      })
      .catch(() => {});
  }

  function draw(source) {
    if (!gl || !texture || !source) return;
    if (source instanceof HTMLVideoElement && source.videoWidth === 0) return;
    if (source instanceof HTMLImageElement && (!source.complete || source.naturalWidth === 0)) return;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.uniform1i(uTexLocation, 0);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  function startVideo() {
    if (videoStarted) return;
    videoStarted = true;
    video.play().catch(() => {
      awaitingGesture = true;
    });
  }

  function keyStillToCanvas() {
    if (!stillImage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(stillImage, 0, 0, canvas.width, canvas.height);
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const px = data.data;
    for (let i = 0; i < px.length; i += 4) {
      const r = px[i];
      const g = px[i + 1];
      const b = px[i + 2];
      const m = Math.max(r, b);
      const d = g - m;
      if (d > 96) {
        px[i + 3] = 0;
        continue;
      }
      if (d > 12) {
        px[i + 3] = Math.round(255 * (1 - (d - 12) / 84));
        px[i + 1] = Math.min(g, Math.round(0.96 * m));
      }
    }
    ctx.putImageData(data, 0, 0);
  }

  /* --------------------------------------------------- idle drift + loop - */

  const startTime = performance.now();
  let pose = 0.5;
  let smoothX = 0.5;
  let smoothY = 0.5;
  let lastTick = startTime;
  let lastPoseIndex = -1;
  let rafId = 0;
  let running = true;

  function tick(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - lastTick) / 1000);
    lastTick = now;
    const elapsed = (now - startTime) / 1000;

    const active = pointerActive(now);
    let tx = pointer.targetX;
    let ty = pointer.targetY;

    if (!active) {
      tx = 0.5 + 0.34 * Math.sin(0.7 * elapsed);
      ty = 0.5 + 0.2 * Math.sin(0.45 * elapsed);
    }

    const rate = active ? 7 : 2.2;
    smoothX = follow(smoothX, tx, rate, dt);
    smoothY = follow(smoothY, ty, rate, dt);

    const px = smoothX - 0.5;
    const py = smoothY - 0.5;
    hero.style.setProperty("--px", px.toFixed(4));
    hero.style.setProperty("--py", py.toFixed(4));

    pose = reduceMotion ? 0.5 : follow(pose, smoothX, active ? 9 : 4, dt);

    if (handWrap && !reduceMotion) {
      handWrap.style.transform =
        `translate3d(${(px * 2 * 0.8).toFixed(3)}rem, ${(py * 2 * 0.4).toFixed(3)}rem, 0) ` +
        `rotateX(${(py * 2 * 3.5).toFixed(2)}deg) rotateZ(${(px * 2 * 1.1).toFixed(2)}deg)`;
    }

    if (gl) {
      if (!reduceMotion) {
        if (!videoStarted && video.readyState >= 2) startVideo();
        if (videoStarted && !video.ended) captureFrame();
      }

      let source = null;
      let changed = false;

      if (reduceMotion) {
        source = stillImage;
        changed = source !== lastUploaded;
      } else if (frames.length > 0) {
        const targetTime = poseToTime(pose);
        let best = 0;
        let bestDelta = Infinity;
        for (let i = 0; i < frames.length; i += 1) {
          const delta = Math.abs(frames[i].time - targetTime);
          if (delta < bestDelta) {
            bestDelta = delta;
            best = i;
          }
        }
        source = frames[best].bitmap;
        changed = best !== lastPoseIndex;
        lastPoseIndex = best;
      } else if (video.readyState >= 2 && video.currentTime > 0) {
        source = video;
        changed = true;
      } else {
        source = stillImage;
        changed = source !== lastUploaded;
      }

      if (source && changed) {
        lastUploaded = source;
        draw(source);
      }
    }

    if (!reduceMotion) tiltCards(smoothX, smoothY);

    rafId = requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------- start up - */

  if (hasLegacyHero) {
    gl = initGl();

    stillImage = new Image();
    stillImage.decoding = "async";
    stillImage.src = "assets/hand-still.webp";
    const showStill = () => {
      if (gl) {
        draw(stillImage);
        lastUploaded = stillImage;
      } else {
        keyStillToCanvas();
      }
    };
    if (typeof stillImage.decode === "function") {
      stillImage
        .decode()
        .then(showStill)
        .catch(() => stillImage.addEventListener("load", showStill, { once: true }));
    } else {
      stillImage.addEventListener("load", showStill, { once: true });
    }

    if (reduceMotion) {
      video.removeAttribute("autoplay");
      video.pause();
    }

    video.addEventListener("loadeddata", () => {
      if (!reduceMotion) startVideo();
    });

    if (!reduceMotion) {
      video.load();
      video.addEventListener("ended", () => {
        video.pause();
      });
    }
  }

  const onFirstGesture = () => {
    if (awaitingGesture && video) {
      awaitingGesture = false;
      video.play().catch(() => {});
    }
  };
  if (hasLegacyHero) {
    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
  }

  /* ---------------------------------------------------------- about section */

  const statement = document.getElementById("statement");
  const words = statement ? [...statement.querySelectorAll(".w")] : [];

  function revealStatement() {
    if (!statement || words.length === 0) return;
    const rect = statement.getBoundingClientRect();
    const start = window.innerHeight * 0.95;
    const distance = window.innerHeight * 0.75;
    const progress = clamp((start - rect.top) / distance, 0, 1);
    const lit = Math.round(progress * words.length);
    words.forEach((word, index) => {
      word.classList.toggle("on", index < lit);
    });
  }

  /* --------------------------------------------------------------- stats -- */

  const statsRow = document.getElementById("stats");
  const statNumbers = statsRow ? [...statsRow.querySelectorAll(".stat-number")] : [];
  let statsPlayed = false;
  let statsRafId = 0;

  function playStats() {
    if (statsPlayed) return;
    statsPlayed = true;

    const duration = 1400;
    const begin = performance.now();

    const step = (now) => {
      const t = clamp((now - begin) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      for (const node of statNumbers) {
        const target = Number(node.dataset.target ?? 0);
        const prefix = node.dataset.prefix ?? "";
        const suffix = node.dataset.suffix ?? "";
        node.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
      }
      if (t < 1) statsRafId = requestAnimationFrame(step);
    };
    statsRafId = requestAnimationFrame(step);
  }

  let statsObserver = null;
  if (statsRow) {
    if (reduceMotion) {
      playStats();
    } else {
      statsObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              playStats();
              statsObserver.disconnect();
            }
          }
        },
        { threshold: 0.4 },
      );
      statsObserver.observe(statsRow);
    }
  }

  /* -------------------------------------------------------------- bronze -- */

  const bronze = document.getElementById("bronze");
  const onBronzeMove = (event) => {
    const r = bronze.getBoundingClientRect();
    const ratio = clamp((event.clientX - r.left) / r.width, 0, 1);
    bronze.style.setProperty("--streak", `${(20 + ratio * 60).toFixed(2)}%`);
  };
  bronze?.addEventListener("pointermove", onBronzeMove);

  /* --------------------------------------------------------- scroll events */

  const onScroll = () => revealStatement();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  revealStatement();
  if (hasLegacyHero) {
    rafId = requestAnimationFrame(tick);
    requestAnimationFrame(() => document.getElementById("cards")?.classList.add("donuts-in"));
  }

  return () => {
    running = false;
    cancelAnimationFrame(rafId);
    cancelAnimationFrame(statsRafId);
    statsObserver?.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerdown", onFirstGesture);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    document.removeEventListener("pointerleave", onDocumentLeave);
    menuBtn?.removeEventListener("click", onMenuClick);
    bronze?.removeEventListener("pointermove", onBronzeMove);
    for (const frame of frames) frame.bitmap.close?.();
    frames = [];
    if (gl) {
      const loseCtx = gl.getExtension("WEBGL_lose_context");
      loseCtx?.loseContext();
    }
    video?.pause();
  };
}

/* ------------------------------ FAQ accordion + halftone dot field ------- */

export function initFaq() {
  const qs = [...document.querySelectorAll("#faqCard .q")];
  qs.forEach((q) => {
    q.querySelector("button").onclick = () => {
      const open = q.hasAttribute("data-open");
      qs.forEach((o) => {
        o.removeAttribute("data-open");
        o.querySelector("button").setAttribute("aria-expanded", "false");
      });
      if (!open) {
        q.setAttribute("data-open", "");
        q.querySelector("button").setAttribute("aria-expanded", "true");
      }
    };
  });

  const cv = document.getElementById("faqDots");
  if (!cv) return () => {};
  const ctx = cv.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let W = 0, H = 0, dpr = 1, step = 0, cols = 0, rows = 0, seed = [];
  let mx = -9999, my = -9999, tmx = -9999, tmy = -9999;
  let running = true;
  let rafId = 0;

  const hash = (i, j) => {
    let h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return h - Math.floor(h);
  };
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    step = Math.max(14, Math.min(W / 1600, H / 940) * 20.5);
    cols = Math.ceil(W / step) + 1;
    rows = Math.ceil(H / step) + 1;
    seed = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) seed.push([hash(i, j), hash(i + 71, j + 13), hash(i + 9, j + 97)]);
  }
  const onResize = () => size();
  addEventListener("resize", onResize);
  size();
  const onMove = (e) => {
    const r = cv.getBoundingClientRect();
    tmx = e.clientX - r.left;
    tmy = e.clientY - r.top;
  };
  addEventListener("pointermove", onMove);
  const onLeave = () => {
    tmx = tmy = -9999;
  };
  document.addEventListener("pointerleave", onLeave);

  const C0 = [62, 122, 0], C1 = [150, 210, 30], C2 = [200, 255, 0];
  const mix = (a, b, t) => a.map((v, k) => Math.round(v + (b[k] - v) * t));

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    mx += (tmx - mx) * 0.12;
    my += (tmy - my) * 0.12;
    const top = H * 0.1, full = H * 0.36, R = step * 0.37;
    for (let j = 0; j < rows; j++) {
      const y = j * step + step * 0.5;
      if (y < top - step * 2) continue;
      const v = Math.min(1, Math.max(0, (y - top) / (full - top)));
      const col = v < 0.55 ? mix(C0, C1, v / 0.55) : mix(C1, C2, ((v - 0.55) / 0.45) * 0.85 + Math.max(0, (y - H * 0.9) / (H * 0.1)) * 0.15);
      ctx.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
      for (let i = 0; i < cols; i++) {
        const x = i * step + step * 0.5;
        const [a, b, c] = seed[j * cols + i];
        const wave = calm ? 0.7 : 0.5 + 0.5 * Math.sin(t * (1.6 + b * 2.6) + a * 6.283 + Math.sin(t * 0.7 + i * 0.21 + j * 0.13) * 1.4);
        const keep = Math.min(1, v * 1.6 + 0.12) - a * 0.6;
        if (keep <= 0 && c > 0.08) continue;
        let s = (0.42 + 0.58 * Math.pow(wave, 1.3)) * Math.min(1, 0.5 + v * 0.6) * (keep > 0 ? 1 : 0.8);
        const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy, hov = Math.exp(-d2 / (step * step * 22));
        s = Math.min(1.05, s + hov * 0.7);
        const r = R * s;
        if (r < 0.6) continue;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 6.2832);
        ctx.fill();
      }
    }
  }
  function loop(ms) {
    if (!running) return;
    draw(ms / 1000);
    rafId = requestAnimationFrame(loop);
  }
  rafId = requestAnimationFrame(loop);

  return () => {
    running = false;
    cancelAnimationFrame(rafId);
    removeEventListener("resize", onResize);
    removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerleave", onLeave);
  };
}
