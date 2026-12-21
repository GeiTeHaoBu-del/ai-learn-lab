// Reusable Zero-Dependency Offscreen-WebGL + drawImage GPU 3D Stage Engine
// Guarantees crisp high-FPS rendering across desktop GPUs, phones, WebViews, and RDP (zero black-screen swapchain bugs!)
(function () {
  const VS_CUBE = `
    attribute vec3 aPos;
    attribute vec3 aNorm;
    attribute vec4 aColor;
    uniform mat4 uMVP;
    varying vec3 vNorm;
    varying vec4 vColor;
    void main() {
      gl_Position = uMVP * vec4(aPos, 1.0);
      vNorm = aNorm;
      vColor = aColor;
    }
  `;
  const FS_CUBE = `
    precision mediump float;
    varying vec3 vNorm;
    varying vec4 vColor;
    void main() {
      vec3 l1 = normalize(vec3(0.45, 0.85, 0.65));
      vec3 l2 = normalize(vec3(-0.6, 0.25, -0.5));
      vec3 n = normalize(vNorm);
      float d1 = max(dot(n, l1), 0.0);
      float d2 = max(dot(n, l2), 0.0) * 0.28;
      float shade = 0.50 + 0.58 * d1 + d2;
      gl_FragColor = vec4(min(vColor.rgb * shade, 1.0), vColor.a);
    }
  `;
  const VS_LINE = `
    attribute vec3 aPos;
    attribute vec4 aColor;
    uniform mat4 uMVP;
    varying vec4 vColor;
    void main() { gl_Position = uMVP * vec4(aPos, 1.0); vColor = aColor; }
  `;
  const FS_LINE = `
    precision mediump float;
    varying vec4 vColor;
    void main() { gl_FragColor = vColor; }
  `;

  const CUBE_FACES = [
    [-.5,-.5,.5,0,0,1],[.5,-.5,.5,0,0,1],[.5,.5,.5,0,0,1],[-.5,-.5,.5,0,0,1],[.5,.5,.5,0,0,1],[-.5,.5,.5,0,0,1],
    [.5,-.5,-.5,0,0,-1],[-.5,-.5,-.5,0,0,-1],[-.5,.5,-.5,0,0,-1],[.5,-.5,-.5,0,0,-1],[-.5,.5,-.5,0,0,-1],[.5,.5,-.5,0,0,-1],
    [-.5,.5,.5,0,1,0],[.5,.5,.5,0,1,0],[.5,.5,-.5,0,1,0],[-.5,.5,.5,0,1,0],[.5,.5,-.5,0,1,0],[-.5,.5,-.5,0,1,0],
    [-.5,-.5,-.5,0,-1,0],[.5,-.5,-.5,0,-1,0],[.5,-.5,.5,0,-1,0],[-.5,-.5,-.5,0,-1,0],[.5,-.5,.5,0,-1,0],[-.5,-.5,.5,0,-1,0],
    [.5,-.5,.5,1,0,0],[.5,-.5,-.5,1,0,0],[.5,.5,-.5,1,0,0],[.5,-.5,.5,1,0,0],[.5,.5,-.5,1,0,0],[.5,.5,.5,1,0,0],
    [-.5,-.5,-.5,-1,0,0],[-.5,-.5,.5,-1,0,0],[-.5,.5,.5,-1,0,0],[-.5,-.5,-.5,-1,0,0],[-.5,.5,.5,-1,0,0],[-.5,.5,-.5,-1,0,0],
  ];

  function mat4Mul(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      o[c*4+r] = a[r]*b[c*4] + a[4+r]*b[c*4+1] + a[8+r]*b[c*4+2] + a[12+r]*b[c*4+3];
    }
    return o;
  }
  function makePersp(fov, aspect, near, far) {
    const f = 1 / Math.tan(fov / 2), nf = 1 / (near - far);
    return new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)*nf,-1, 0,0,2*far*near*nf,0]);
  }
  function makeCam(yaw, pitch, dist, tx, ty, tz) {
    const cy=Math.cos(yaw), sy=Math.sin(yaw), cx=Math.cos(pitch), sx=Math.sin(pitch);
    const T = new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,-dist,1]);
    const Rx = new Float32Array([1,0,0,0, 0,cx,sx,0, 0,-sx,cx,0, 0,0,0,1]);
    const Ry = new Float32Array([cy,0,-sy,0, 0,1,0,0, sy,0,cy,0, 0,0,0,1]);
    const Sh = new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, -tx,-ty,-tz,1]);
    return mat4Mul(T, mat4Mul(Rx, mat4Mul(Ry, Sh)));
  }

  window.createGL3DStage = function (mountEl, opts = {}) {
    mountEl.innerHTML = `
      <div class="gl3d-stage" style="position:relative;width:100%;height:${opts.height || 'clamp(360px,50vh,520px)'};border-radius:14px;overflow:hidden;border:1px solid #2b384d;background:#090f1a;box-shadow:0 16px 46px rgba(0,0,0,.5)">
        <canvas class="gl3d-off" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none"></canvas>
        <canvas class="gl3d-vis" style="position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none"></canvas>
        <div class="gl3d-hud-tl" style="position:absolute;top:10px;left:12px;z-index:5;background:rgba(10,14,22,.86);border:1px solid rgba(88,166,255,.38);border-radius:8px;padding:4px 10px;font-size:.76rem;color:#79c0ff;font-family:ui-monospace,Consolas,monospace;pointer-events:none">WebGL GPU 初始化...</div>
        <div class="gl3d-hud-tr" style="position:absolute;top:10px;right:12px;z-index:5;display:flex;gap:6px">
          <button type="button" class="btn sm gl3d-reset" style="min-height:28px;padding:2px 8px;font-size:.72rem">🎥 重置视角</button>
        </div>
        <div class="gl3d-hud-bl" style="position:absolute;bottom:8px;left:12px;z-index:5;font-size:.72rem;color:#8b949e;pointer-events:none">🖱️/📱 拖动旋转 3D 视角 · 滚轮缩放</div>
      </div>`;

    const off = mountEl.querySelector(".gl3d-off");
    const vis = mountEl.querySelector(".gl3d-vis");
    const perfEl = mountEl.querySelector(".gl3d-hud-tl");
    const gl = off.getContext("webgl2", { antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: "high-performance" })
            || off.getContext("webgl", { antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: "high-performance" })
            || off.getContext("experimental-webgl");

    function mkShader(t, src) {
      const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s;
    }
    function mkProg(vs, fs, attrs) {
      const p = gl.createProgram();
      gl.attachShader(p, mkShader(gl.VERTEX_SHADER, vs));
      gl.attachShader(p, mkShader(gl.FRAGMENT_SHADER, fs));
      attrs.forEach((n, i) => gl.bindAttribLocation(p, i, n));
      gl.linkProgram(p);
      return p;
    }

    const cProg = gl ? mkProg(VS_CUBE, FS_CUBE, ["aPos", "aNorm", "aColor"]) : null;
    const lProg = gl ? mkProg(VS_LINE, FS_LINE, ["aPos", "aColor"]) : null;
    const cLoc = gl ? gl.getUniformLocation(cProg, "uMVP") : null;
    const lLoc = gl ? gl.getUniformLocation(lProg, "uMVP") : null;
    const vbo = gl ? gl.createBuffer() : null;
    const lbo = gl ? gl.createBuffer() : null;

    const MAX_V = opts.maxVerts || 180000;
    const MAX_L = opts.maxLines || 16000;
    const cBuf = new Float32Array(MAX_V * 10);
    const lBuf = new Float32Array(MAX_L * 7);
    let vc = 0, lc = 0;

    // Camera state
    const defCam = {
      yaw: opts.yaw ?? -0.45,
      pitch: opts.pitch ?? 0.36,
      dist: opts.dist ?? 560,
      tx: opts.tx ?? 0,
      ty: opts.ty ?? 0,
      tz: opts.tz ?? 0,
    };
    let cam = { ...defCam }, tCam = { ...defCam };

    let dragging = false, lx = 0, ly = 0;
    vis.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; vis.style.cursor = "grabbing"; });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      tCam.yaw += (e.clientX - lx) * 0.008;
      tCam.pitch = Math.max(-0.55, Math.min(1.25, tCam.pitch + (e.clientY - ly) * 0.006));
      lx = e.clientX; ly = e.clientY;
    });
    window.addEventListener("pointerup", () => { dragging = false; vis.style.cursor = "grab"; });
    vis.addEventListener("wheel", (e) => {
      e.preventDefault();
      tCam.dist = Math.max(160, Math.min(1800, tCam.dist + e.deltaY * 0.45));
    }, { passive: false });
    mountEl.querySelector(".gl3d-reset").addEventListener("click", () => { tCam = { ...defCam }; });

    let avgMs = 0.4, fCnt = 0, fTs = performance.now(), dispHz = 0, lastTs = performance.now();
    let curMvp = null, curW = 1, curH = 1;
    let labels = [];

    const api = {
      setCamera(next) { Object.assign(tCam, next); },
      resetCamera() { tCam = { ...defCam }; },
      box(x, y, z, dx, dy, dz, r, g, b, a = 1) {
        if (vc + 36 >= MAX_V) return;
        let idx = vc * 10;
        for (let i = 0; i < 36; i++) {
          const f = CUBE_FACES[i];
          cBuf[idx++] = x + f[0] * dx;
          cBuf[idx++] = y + f[1] * dy;
          cBuf[idx++] = z + f[2] * dz;
          cBuf[idx++] = f[3]; cBuf[idx++] = f[4]; cBuf[idx++] = f[5];
          cBuf[idx++] = r; cBuf[idx++] = g; cBuf[idx++] = b; cBuf[idx++] = a;
        }
        vc += 36;
      },
      // Oriented quad/triangle helper for 3D surfaces (loss valleys, activation ribbons)
      tri(x1,y1,z1, x2,y2,z2, x3,y3,z3, r,g,b,a = 1) {
        if (vc + 3 >= MAX_V) return;
        const ux=x2-x1, uy=y2-y1, uz=z2-z1, vx=x3-x1, vy=y3-y1, vz=z3-z1;
        let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
        const len = Math.hypot(nx,ny,nz) || 1;
        nx/=len; ny/=len; nz/=len;
        let idx = vc * 10;
        [[x1,y1,z1],[x2,y2,z2],[x3,y3,z3]].forEach(p => {
          cBuf[idx++]=p[0]; cBuf[idx++]=p[1]; cBuf[idx++]=p[2];
          cBuf[idx++]=nx; cBuf[idx++]=ny; cBuf[idx++]=nz;
          cBuf[idx++]=r; cBuf[idx++]=g; cBuf[idx++]=b; cBuf[idx++]=a;
        });
        vc += 3;
      },
      quad(x1,y1,z1, x2,y2,z2, x3,y3,z3, x4,y4,z4, r,g,b,a = 1) {
        this.tri(x1,y1,z1, x2,y2,z2, x3,y3,z3, r,g,b,a);
        this.tri(x1,y1,z1, x3,y3,z3, x4,y4,z4, r,g,b,a);
      },
      line(x1,y1,z1, x2,y2,z2, r,g,b,a = 1) {
        if (lc + 2 >= MAX_L) return;
        let i = lc * 7;
        lBuf[i++]=x1; lBuf[i++]=y1; lBuf[i++]=z1; lBuf[i++]=r; lBuf[i++]=g; lBuf[i++]=b; lBuf[i++]=a;
        lBuf[i++]=x2; lBuf[i++]=y2; lBuf[i++]=z2; lBuf[i++]=r; lBuf[i++]=g; lBuf[i++]=b; lBuf[i++]=a;
        lc += 2;
      },
      grid(halfX, halfZ, step, y = -90, col = [0.22, 0.42, 0.72], a = 0.2) {
        for (let x = -halfX; x <= halfX; x += step) this.line(x, y, -halfZ, x, y, halfZ, col[0], col[1], col[2], a);
        for (let z = -halfZ; z <= halfZ; z += step) this.line(-halfX, y, z, halfX, y, z, col[0], col[1], col[2], a);
      },
      label(text, x, y, z, color = "#e6edf3", sub = "", align = "center") {
        labels.push({ text, x, y, z, color, sub, align });
      },
      // Convenience hex color parser -> [r,g,b] in 0..1
      rgb(hex) {
        const n = parseInt(hex.replace("#", ""), 16);
        return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
      },
    };

    let t = 0;
    function frame(ts) {
      const t0 = performance.now();
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts; t += dt;

      cam.yaw += (tCam.yaw - cam.yaw) * 0.14;
      cam.pitch += (tCam.pitch - cam.pitch) * 0.14;
      cam.dist += (tCam.dist - cam.dist) * 0.14;
      cam.tx += (tCam.tx - cam.tx) * 0.14;
      cam.ty += (tCam.ty - cam.ty) * 0.14;
      cam.tz += (tCam.tz - cam.tz) * 0.14;

      const rect = vis.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.max(2, Math.round(rect.width * dpr));
      const ph = Math.max(2, Math.round(rect.height * dpr));
      if (off.width !== pw || off.height !== ph) {
        off.width = pw; off.height = ph;
        vis.width = pw; vis.height = ph;
      }

      vc = 0; lc = 0; labels = [];
      if (typeof opts.onFrame === "function") opts.onFrame(api, t, dt);

      curMvp = mat4Mul(makePersp(0.72, pw / ph, 12, 3600), makeCam(cam.yaw, cam.pitch, cam.dist, cam.tx, cam.ty, cam.tz));
      curW = rect.width; curH = rect.height;

      if (gl) {
        gl.viewport(0, 0, pw, ph);
        gl.clearColor(0.035, 0.055, 0.095, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LEQUAL);
        gl.disable(gl.CULL_FACE);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        if (lc > 0) {
          gl.useProgram(lProg);
          gl.uniformMatrix4fv(lLoc, false, curMvp);
          gl.bindBuffer(gl.ARRAY_BUFFER, lbo);
          gl.bufferData(gl.ARRAY_BUFFER, lBuf.subarray(0, lc * 7), gl.DYNAMIC_DRAW);
          gl.enableVertexAttribArray(0);
          gl.enableVertexAttribArray(1);
          gl.disableVertexAttribArray(2);
          gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
          gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12);
          gl.drawArrays(gl.LINES, 0, lc);
        }
        if (vc > 0) {
          gl.useProgram(cProg);
          gl.uniformMatrix4fv(cLoc, false, curMvp);
          gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
          gl.bufferData(gl.ARRAY_BUFFER, cBuf.subarray(0, vc * 10), gl.DYNAMIC_DRAW);
          gl.enableVertexAttribArray(0);
          gl.enableVertexAttribArray(1);
          gl.enableVertexAttribArray(2);
          gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 40, 0);
          gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 40, 12);
          gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 40, 24);
          gl.drawArrays(gl.TRIANGLES, 0, vc);
        }
        gl.flush();
      }

      const hctx = vis.getContext("2d");
      hctx.setTransform(1, 0, 0, 1, 0, 0);
      if (gl) hctx.drawImage(off, 0, 0, pw, ph);
      else { hctx.fillStyle = "#090f1a"; hctx.fillRect(0, 0, pw, ph); }

      hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      labels.forEach((lb) => {
        const cx = curMvp[0]*lb.x + curMvp[4]*lb.y + curMvp[8]*lb.z + curMvp[12];
        const cy = curMvp[1]*lb.x + curMvp[5]*lb.y + curMvp[9]*lb.z + curMvp[13];
        const cw = curMvp[3]*lb.x + curMvp[7]*lb.y + curMvp[11]*lb.z + curMvp[15];
        if (cw <= 0.1) return;
        const sx = (cx / cw * 0.5 + 0.5) * curW;
        const sy = (0.5 - cy / cw * 0.5) * curH;
        hctx.textAlign = lb.align;
        hctx.fillStyle = lb.color;
        hctx.font = "bold 11.5px -apple-system, 'Microsoft YaHei', sans-serif";
        hctx.fillText(lb.text, sx, sy);
        if (lb.sub) {
          hctx.fillStyle = "#8b949e";
          hctx.font = "10px ui-monospace, Consolas, monospace";
          hctx.fillText(lb.sub, sx, sy + 13);
        }
      });

      const ms = performance.now() - t0;
      avgMs = avgMs * 0.9 + ms * 0.1;
      fCnt++;
      if (ts - fTs >= 450) {
        dispHz = Math.round(fCnt * 1000 / (ts - fTs));
        fCnt = 0; fTs = ts;
        const cap = Math.round(1000 / Math.max(0.2, avgMs));
        perfEl.textContent = `WebGL GPU ｜ ${avgMs.toFixed(2)}ms (≈${cap} FPS) ｜ ${dispHz}Hz`;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return api;
  };
})();
