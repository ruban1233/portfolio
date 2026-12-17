"use client";

import { useEffect, useRef } from "react";

interface HologramCanvasProps {
  /** Normalized scroll progress [0..1] */
  progress: number;
  /** Reduces density on mobile or low-power devices */
  compact?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  kind: "red" | "cyan";
  phase: number;
}

/**
 * Dynamically imported atmospheric particle & portal energy overlay.
 * Attempts WebGL2/WebGL accelerated point rendering first, with an automatic
 * Canvas 2D fallback if WebGL is unavailable. Suspends when hidden or when
 * prefers-reduced-motion is active.
 */
export function HologramCanvas({
  progress,
  compact = false,
}: HologramCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.75);
    const count = compact ? 32 : 76;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };
    resize();
    window.addEventListener("resize", resize);

    // Seed particles concentrated around the right-side hologram column & portal ring
    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const isCyan = i % 4 === 0;
      return {
        x: isCyan ? Math.random() : 0.56 + Math.random() * 0.34,
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.00018,
        vy: isCyan
          ? (Math.random() - 0.5) * 0.00015
          : -(0.00035 + Math.random() * 0.00065),
        size: isCyan ? 1.2 + Math.random() * 1.4 : 1.4 + Math.random() * 2.2,
        alpha: 0.28 + Math.random() * 0.55,
        kind: isCyan ? "cyan" : "red",
        phase: Math.random() * Math.PI * 2,
      };
    });

    // Try WebGL2 / WebGL first; fallback gracefully to 2D context
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = (canvas.getContext("webgl2", { alpha: true, antialias: false }) ||
        canvas.getContext("webgl", {
          alpha: true,
          antialias: false,
        })) as WebGLRenderingContext | null;
    } catch {
      gl = null;
    }

    let rafId = 0;
    let paused = document.hidden;

    const handleVisibility = () => {
      paused = document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);

    // Build simple WebGL shader program if GL context succeeded
    let glState: {
      program: WebGLProgram;
      buffer: WebGLBuffer;
      posLoc: number;
      colorLoc: number;
      sizeLoc: number;
      data: Float32Array;
    } | null = null;

    if (gl) {
      const vsSrc = `
        attribute vec2 a_pos;
        attribute float a_size;
        attribute vec4 a_color;
        varying vec4 v_color;
        void main() {
          gl_Position = vec4(a_pos.x * 2.0 - 1.0, 1.0 - a_pos.y * 2.0, 0.0, 1.0);
          gl_PointSize = a_size;
          v_color = a_color;
        }
      `;
      const fsSrc = `
        precision mediump float;
        varying vec4 v_color;
        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c);
          if (d > 0.5) discard;
          float soft = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4(v_color.rgb, v_color.a * soft);
        }
      `;

      const compile = (type: number, src: string) => {
        const shader = gl!.createShader(type);
        if (!shader) return null;
        gl!.shaderSource(shader, src);
        gl!.compileShader(shader);
        if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
          gl!.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compile(gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      if (vs && fs) {
        const program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            const buffer = gl.createBuffer();
            if (buffer) {
              gl.enable(gl.BLEND);
              gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
              glState = {
                program,
                buffer,
                posLoc: gl.getAttribLocation(program, "a_pos"),
                sizeLoc: gl.getAttribLocation(program, "a_size"),
                colorLoc: gl.getAttribLocation(program, "a_color"),
                data: new Float32Array(count * 7),
              };
            }
          }
        }
      }
    }

    const ctx2d = !glState ? canvas.getContext("2d") : null;

    let lastTime = performance.now();
    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (paused) return;

      const dt = Math.min(40, now - lastTime);
      lastTime = now;
      const p = progressRef.current;

      // Update particle positions: drift in hologram column early, converge toward portal ring in Scene 3
      const portalWeight = Math.max(0, Math.min(1, (p - 0.68) / 0.22));

      for (let i = 0; i < count; i++) {
        const pt = particles[i];
        pt.phase += dt * 0.0018;

        if (pt.kind === "red" && portalWeight > 0.15) {
          // Subtle orbital drift near portal ring center (0.558, 0.44)
          const targetX = 0.558 + Math.cos(pt.phase) * 0.19;
          const targetY = 0.44 + Math.sin(pt.phase) * 0.27;
          pt.x += (targetX - pt.x) * 0.008 * portalWeight + pt.vx * dt;
          pt.y += (targetY - pt.y) * 0.008 * portalWeight + pt.vy * dt * 0.35;
        } else {
          pt.x += pt.vx * dt + Math.sin(pt.phase) * 0.00009;
          pt.y += pt.vy * dt;
          if (pt.y < 0.05) {
            pt.y = 0.95;
            pt.x =
              pt.kind === "cyan"
                ? Math.random()
                : p > 0.28
                  ? 0.68 + Math.random() * 0.26
                  : 0.57 + Math.random() * 0.32;
          }
          if (pt.x < 0 || pt.x > 1) pt.x = 0.72;
        }
      }

      if (gl && glState) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(glState.program);

        const d = glState.data;
        for (let i = 0; i < count; i++) {
          const pt = particles[i];
          const idx = i * 7;
          const pulse = 0.7 + 0.3 * Math.sin(pt.phase * 1.4);
          d[idx] = pt.x;
          d[idx + 1] = pt.y;
          d[idx + 2] = pt.size * dpr * 1.65;
          if (pt.kind === "red") {
            d[idx + 3] = 1.0;
            d[idx + 4] = 0.16;
            d[idx + 5] = 0.26;
          } else {
            d[idx + 3] = 0.15;
            d[idx + 4] = 0.82;
            d[idx + 5] = 1.0;
          }
          d[idx + 6] = pt.alpha * pulse;
        }

        gl.bindBuffer(gl.ARRAY_BUFFER, glState.buffer);
        gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW);
        const stride = 7 * 4;
        gl.enableVertexAttribArray(glState.posLoc);
        gl.vertexAttribPointer(glState.posLoc, 2, gl.FLOAT, false, stride, 0);
        gl.enableVertexAttribArray(glState.sizeLoc);
        gl.vertexAttribPointer(
          glState.sizeLoc,
          1,
          gl.FLOAT,
          false,
          stride,
          2 * 4
        );
        gl.enableVertexAttribArray(glState.colorLoc);
        gl.vertexAttribPointer(
          glState.colorLoc,
          4,
          gl.FLOAT,
          false,
          stride,
          3 * 4
        );
        gl.drawArrays(gl.POINTS, 0, count);
      } else if (ctx2d) {
        const w = canvas.width;
        const h = canvas.height;
        ctx2d.clearRect(0, 0, w, h);
        for (let i = 0; i < count; i++) {
          const pt = particles[i];
          const pulse = 0.7 + 0.3 * Math.sin(pt.phase * 1.4);
          ctx2d.beginPath();
          ctx2d.arc(
            pt.x * w,
            pt.y * h,
            pt.size * dpr * 0.85,
            0,
            Math.PI * 2
          );
          ctx2d.fillStyle =
            pt.kind === "red"
              ? `rgba(255, 48, 69, ${(pt.alpha * pulse).toFixed(3)})`
              : `rgba(57, 216, 255, ${(pt.alpha * pulse * 0.8).toFixed(3)})`;
          ctx2d.fill();
        }
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [compact]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}
