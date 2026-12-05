/* Aquarium renderer adapted from the public Living UI 404 page.
 * Standalone Canvas 2D + Web Audio; no React, Next.js, CDN or analytics.
 */
import * as n from "./fluid.js";
import { makeGlobe, drawSeascape } from "./brand-scene.js";
const i = {
  rgbOf(name) {
    let hex = getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim()
      .replace("#", "");
    const value = parseInt(
      hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex,
      16,
    );
    return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
  },
};
const r = (min, max) => min + Math.random() * (max - min),
  o = (v, min, max) => Math.min(max, Math.max(min, v));
const s = r,
  d = o,
  h = "loyal-primus-ocean-sound";
export function mountAquarium(canvas, soundButton, globeImage) {
  let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let repaintUntil = 0;
  const c = { current: canvas },
    f = { current: null },
    g = { current: false };
  let soundState = "idle";
  const u = (state) => {
    soundState = state;
    soundButton.setAttribute("aria-pressed", String(state === "on"));
    soundButton.querySelector("[data-sound-label]").textContent =
      state === "on" ? "Sound on" : "Sound off";
    soundButton
      .querySelector("[data-sound-icon]")
      .setAttribute(
        "d",
        state === "on"
          ? "M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.3 6.3 0 0 1 0 9"
          : "M10.5 6l3.5 4M14 6l-3.5 4",
      );
  };
  soundButton.addEventListener("click", () => {
    const audio = f.current;
    if (!audio) return;
    const next = soundState === "on" ? "off" : "on";
    g.current = next === "off";
    try {
      localStorage.setItem(h, next);
    } catch {}
    audio.mute(next === "off");
    if (next === "off") u("off");
    else audio.start().then((ok) => u(ok ? "on" : "off"));
  });
  const cleanup = (() => {
    let t,
      a,
      l,
      m,
      p,
      M,
      y,
      x,
      b,
      v,
      w,
      T,
      k,
      P,
      S,
      C,
      $ = c.current,
      A = $?.getContext("2d");
    if (!$ || !A) return;
    let I =
      ((y = null),
      (x = !1),
      (b = { pop: -1, drip: -1, knock: -1 }),
      (v = (e, t) => {
        let l = y.createBufferSource();
        ((l.buffer = m), (l.loop = !0));
        let o = y.createBiquadFilter();
        ((o.type = "bandpass"), (o.frequency.value = e), (o.Q.value = t));
        let n = y.createGain();
        n.gain.value = 0;
        let i = y.createStereoPanner();
        return (
          l.connect(o).connect(n).connect(i).connect(a),
          l.start(0, r(0, 1)),
          { gain: n, filter: o, pan: i }
        );
      }),
      (w = () => y?.state === "running" && !x),
      (T = (e) => {
        let t = y.createStereoPanner();
        return ((t.pan.value = 0.8 * o(e, -1, 1)), t);
      }),
      (k = (e, t, r, o, n, i, h, s) => {
        let d = y.createOscillator();
        (d.frequency.setValueAtTime(t, e),
          d.frequency.exponentialRampToValueAtTime(r, e + o));
        let c = y.createGain();
        ((c.gain.value = 0),
          c.gain.setValueAtTime(1e-4, e),
          c.gain.exponentialRampToValueAtTime(n, e + 0.004),
          c.gain.exponentialRampToValueAtTime(1e-4, e + i),
          d
            .connect(c)
            .connect(T(h))
            .connect(s ? l : a),
          d.start(e),
          d.stop(e + i + 0.02),
          (d.onended = () => c.disconnect()));
      }),
      (P = (e, t, o, n, i, h, s, d, c) => {
        let f = y.createBufferSource();
        f.buffer = m;
        let g = y.createBiquadFilter();
        ((g.type = t), (g.frequency.value = o), (g.Q.value = n));
        let u = y.createGain();
        return (
          (u.gain.value = 0),
          u.gain.setValueAtTime(1e-4, e),
          u.gain.exponentialRampToValueAtTime(i, e + h),
          u.gain.exponentialRampToValueAtTime(1e-4, e + h + s),
          f
            .connect(g)
            .connect(u)
            .connect(T(d))
            .connect(c ? l : a),
          f.start(e, r(0, 1.5)),
          f.stop(e + h + s + 0.02),
          (f.onended = () => u.disconnect()),
          g
        );
      }),
      {
        async start() {
          let e, r;
          return (
            y ||
              (((t = (y = new AudioContext()).createGain()).gain.value = 0),
              ((e = y.createDynamicsCompressor()).threshold.value = -16),
              (e.ratio.value = 4),
              (e.attack.value = 0.004),
              (e.release.value = 0.2),
              t.connect(e).connect(y.destination),
              (a = y.createGain()).connect(t),
              ((r = y.createGain()).gain.value = 0.28),
              a
                .connect(r)
                .connect(
                  (() => {
                    let e = y.sampleRate,
                      t = Math.round(1.8 * e),
                      a = y.createBuffer(2, t, e);
                    for (let l = 0; l < 2; l++) {
                      let r = a.getChannelData(l),
                        o = 0;
                      for (let a = 0; a < t; a++) {
                        let t = a / e;
                        ((o +=
                          (2 * Math.random() - 1 - o) *
                          (0.5 - 0.42 * Math.min(1, t / 1.2))),
                          (r[a] =
                            o *
                            Math.exp(-(3.4 * t)) *
                            (t < 0.012 ? t / 0.012 : 1)));
                      }
                    }
                    let l = y.createConvolver();
                    return ((l.buffer = a), l);
                  })(),
                )
                .connect(t),
              ((l = y.createBiquadFilter()).type = "lowpass"),
              (l.frequency.value = 650),
              (l.Q.value = 0.4),
              l.connect(a),
              (m = (() => {
                let e = y.createBuffer(
                    1,
                    Math.round(2 * y.sampleRate),
                    y.sampleRate,
                  ),
                  t = e.getChannelData(0);
                for (let e = 0; e < t.length; e++) t[e] = 2 * Math.random() - 1;
                return e;
              })()),
              (p = v(320, 0.9)),
              (M = v(1900, 0.7))),
            "running" !== y.state && (await y.resume().catch(() => {})),
            "running" !== y.state ||
              x ||
              t.gain.setTargetAtTime(1, y.currentTime, 0.4),
            "running" === y.state
          );
        },
        mute(e) {
          ((x = e),
            y && t.gain.setTargetAtTime(+!e, y.currentTime, e ? 0.08 : 0.4));
        },
        live: () => w(),
        pause(e) {
          y && (e ? y.suspend() : x || y.resume());
        },
        pop(e, t) {
          if (!w()) return;
          let a = y.currentTime;
          if (a - b.pop < 0.035) return;
          b.pop = a;
          let l = o(2400 / (e + 0.8), 320, 2300) * r(0.92, 1.08);
          k(
            a,
            l,
            l * r(1.35, 1.7),
            0.05,
            o(0.1 * Math.sqrt(e), 0.045, 0.22),
            r(0.06, 0.11),
            t,
            !1,
          );
        },
        splash(e, t) {
          if (!w()) return;
          let a = y.currentTime,
            l = o(e, 0, 1),
            n = P(
              a,
              "bandpass",
              2200,
              0.6,
              0.9 * l + 0.1,
              0.008,
              0.38 + 0.3 * l,
              t,
              !1,
            );
          (n.frequency.setValueAtTime(2600, a),
            n.frequency.exponentialRampToValueAtTime(700, a + 0.5),
            P(a, "lowpass", 520, 0.7, 1.3 * l + 0.1, 0.01, 0.24, t, !1),
            k(a, 180, 70, 0.2, 0.3 * l + 0.03, 0.26, t, !1));
          let i = Math.round(3 + 9 * l);
          for (let e = 0; e < i; e++) {
            let e = a + r(0.06, 0.7),
              l = r(380, 1300);
            k(
              e,
              l,
              l * r(1.3, 1.8),
              0.06,
              r(0.04, 0.1),
              r(0.06, 0.12),
              t + r(-0.15, 0.15),
              !0,
            );
          }
        },
        plunge(e, t) {
          if (!w()) return;
          let a = y.currentTime,
            l = o(e, 0, 1);
          (P(a, "highpass", 900, 0.7, 0.55 * l + 0.06, 0.0015, 0.05, t, !1),
            P(a, "lowpass", 280, 0.8, 0.45 * l + 0.04, 0.003, 0.07, t, !1));
          let n = P(
            a + 0.004,
            "bandpass",
            3400,
            0.8,
            0.32 * l + 0.04,
            0.02,
            0.35 + 0.3 * l,
            t,
            !1,
          );
          (n.frequency.setValueAtTime(3600, a),
            n.frequency.exponentialRampToValueAtTime(1800, a + 0.55));
          let i = Math.round(10 + 22 * l);
          for (let e = 0; e < i; e++)
            P(
              a + 0.01 + Math.pow(Math.random(), 1.8) * (0.45 + 0.3 * l),
              "bandpass",
              r(2e3, 6e3),
              1.2,
              r(0.03, 0.09) * (0.5 + l),
              0.001,
              r(0.008, 0.025),
              t + r(-0.3, 0.3),
              !1,
            );
          let h = r(200, 280) * (1.3 - 0.4 * l);
          (k(
            a + r(0.05, 0.09),
            h,
            h * r(2.2, 2.8),
            0.07,
            0.22 * l + 0.05,
            0.12,
            t,
            !1,
          ),
            l > 0.4 &&
              k(a + r(0.11, 0.16), 1.4 * h, 3 * h, 0.06, 0.1 * l, 0.1, t, !1));
          for (let e = 0; e < Math.round(4 + 10 * l); e++) {
            let e = r(1300, 3200);
            k(
              a + r(0.22, 0.85),
              e,
              e * r(1.3, 1.7),
              0.02,
              r(0.015, 0.05),
              r(0.03, 0.06),
              t + r(-0.4, 0.4),
              !1,
            );
          }
          for (let e = 0; e < Math.round(2 + 5 * l); e++) {
            let e = r(500, 1100);
            k(
              a + r(0.08, 0.6),
              e,
              e * r(1.4, 1.9),
              0.05,
              r(0.04, 0.09),
              r(0.06, 0.1),
              t,
              !0,
            );
          }
        },
        drip(e, t) {
          if (!w()) return;
          let a = y.currentTime;
          if (a - b.drip < 0.045) return;
          b.drip = a;
          let l = o(3600 / Math.sqrt(e + 0.5), 1200, 4200) * r(0.9, 1.1);
          k(a, 0.7 * l, l, 0.025, 0.085, 0.05, t, !1);
        },
        knock(e, t, a) {
          if (!w()) return;
          let l = y.currentTime;
          if (l - b.knock < 0.06) return;
          b.knock = l;
          let n = o(e, 0, 1),
            i = a ? 0.5 : 1;
          for (let [e, o, h] of [
            [612, 0.2, 0.32],
            [1490, 0.12, 0.2],
            [2730, 0.07, 0.12],
            [4310, 0.035, 0.07],
          ]) {
            let s = e * r(0.98, 1.02);
            k(l, s, 0.997 * s, h, o * n + 0.004, h * i, t, a);
          }
          (P(l, "highpass", 1800, 0.7, 0.35 * n + 0.01, 0.001, 0.012, t, a),
            k(l, 140, 85, 0.08, 0.24 * n + 0.02, 0.12, t, a));
        },
        stir(e, t, a) {
          if (!y || "running" !== y.state) return;
          let l = y.currentTime,
            r = o(e, 0, 1),
            n = o(t, 0, 1);
          (p.gain.gain.setTargetAtTime(1.2 * Math.pow(r, 1.2), l, 0.09),
            p.filter.frequency.setTargetAtTime(240 + 520 * r, l, 0.12),
            M.gain.gain.setTargetAtTime(
              0.22 * Math.pow(r, 1.4) + 0.3 * n,
              l,
              0.06,
            ),
            M.filter.frequency.setTargetAtTime(1500 + 2200 * n, l, 0.1),
            p.pan.pan.setTargetAtTime(0.7 * o(a, -1, 1), l, 0.15),
            M.pan.pan.setTargetAtTime(0.7 * o(a, -1, 1), l, 0.15));
        },
        close() {
          (y?.close(), (y = null));
        },
      });
    f.current = I;
    try {
      g.current = "off" === window.localStorage.getItem(h);
    } catch {}
    let O = (function () {
        let t = (0, n.emptySea)(),
          a = !1,
          l = null,
          r = null,
          o = null,
          i = {
            gx: 0,
            gy: 0,
            kickX: 0,
            kickY: 0,
            nudges: [],
            share: 0,
            fresh: !1,
          },
          h = () => {
            (r?.terminate(),
              (r = null),
              (a = !1),
              (l = (0, n.createSeaFluid)()),
              o &&
                (l.resize(o.width, o.height, o.floor, o.level),
                l.pour(o.share),
                (t = l.frame())));
          };
        try {
          (((r = new Worker(new URL("./fluid-worker.js", import.meta.url), {
            type: "module",
          })).onmessage = (e) => {
            ((t = e.data), (a = !1), s());
          }),
            (r.onerror = h));
        } catch {
          h();
        }
        let s = () => {
            if (!i.fresh) return;
            let e = {
              kind: "step",
              gx: i.gx,
              gy: i.gy,
              kickX: i.kickX,
              kickY: i.kickY,
              nudges: i.nudges,
              share: i.share,
            };
            if (
              ((i.kickX = 0), (i.kickY = 0), (i.nudges = []), (i.fresh = !1), l)
            ) {
              for (let t = 0; t < e.nudges.length; t += 5)
                l.nudge(
                  e.nudges[t],
                  e.nudges[t + 1],
                  e.nudges[t + 2],
                  e.nudges[t + 3],
                  e.nudges[t + 4],
                );
              (l.pour(e.share),
                l.step(e.gx, e.gy, e.kickX, e.kickY),
                (t = l.frame()));
            } else r && !a && ((a = !0), r.postMessage(e));
          },
          d = (e, a) => {
            let { h: l, nx: r, ny: o } = t;
            if (!r) return -1;
            let n = Math.min(r - 1, Math.max(0, Math.floor((e + l) / l))),
              i = Math.min(o - 1, Math.max(0, Math.floor((a + l) / l)));
            return n * o + i;
          };
        return {
          get frame() {
            return t;
          },
          resize: (e, n, i, h, s) => {
            !(o && 1 > Math.abs(o.width - e) && 1 > Math.abs(o.height - n)) &&
              ((o = {
                kind: "size",
                width: e,
                height: n,
                floor: i,
                level: h,
                share: s,
              }),
              l
                ? (l.resize(e, n, i, h), l.pour(s), (t = l.frame()))
                : r && ((a = !0), r.postMessage(o)));
          },
          step: (e, t, r, o, n) => {
            ((i.gx = e),
              (i.gy = t),
              (i.kickX += r),
              (i.kickY += o),
              (i.share = n),
              (i.fresh = !0),
              (l || !a) && s());
          },
          nudge: (e, t, a, l, r) => {
            i.nudges.push(e, t, a, l, r);
          },
          top: (e) => {
            let { tops: a, h: l, height: r } = t;
            if (!a.length) return r || 1e6;
            let o = Math.min(a.length - 1, Math.max(0, e / l - 0.5)),
              n = Math.floor(o),
              i = Math.min(a.length - 1, n + 1);
            return a[n] + (a[i] - a[n]) * (o - n);
          },
          inside: (e, a) => {
            let l = d(e, a);
            return l >= 0 && 1 === t.wet[l];
          },
          flow: (e, a) => {
            let l = d(e, a);
            return l < 0 || !t.wet[l] ? null : [t.flowX[l], t.flowY[l]];
          },
          close: () => r?.terminate(),
        };
      })(),
      z = { x: 0, y: 1, upright: 0 },
      E = { x: window.screenX, y: window.screenY, ax: 0, ay: 0 },
      R = (e) => [
        { at: e, speed: 0 },
        { at: e, speed: 0 },
      ],
      q = { x: R(E.x), y: R(E.y) },
      D = { x: 0, y: 0 },
      L = { x: 0, y: 0 },
      B = new Float32Array(0),
      F = new Path2D(),
      W = -1,
      j = -1,
      G = 0,
      X = (e) => (0, i.rgbOf)(e).join(", "),
      V = X("--color-ink"),
      Y = X("--color-text"),
      N = X("--color-core"),
      _ = X("--color-deep"),
      U = X("--color-sea"),
      J = (0, i.rgbOf)("--color-sea")
        .map((e, t) => Math.round((e + (0, i.rgbOf)("--color-core")[t]) / 2))
        .join(", "),
      Q = document.createElement("canvas"),
      H = Q.getContext("2d"),
      K = document.createElement("canvas"),
      Z = K.getContext("2d"),
      ee = document.createElement("canvas"),
      et = Array.from({ length: 70 }, () => ({
        u: Math.random(),
        v: Math.random(),
        seed: s(0, 9),
        size: s(0.6, 1.6),
      })),
      ea = getComputedStyle(document.body).fontFamily,
      el = document.createElement("canvas"),
      er = document.createElement("canvas"),
      eo = document.createElement("canvas");
    ((eo.width = 192), (eo.height = 192));
    let en = eo.getContext("2d"),
      ei = en.createImageData(192, 192);
    for (let e = 0; e < ei.data.length; e += 4) {
      let t = 128 + (Math.random() + Math.random() + Math.random() - 1.5) * 60;
      ((ei.data[e] = t),
        (ei.data[e + 1] = t),
        (ei.data[e + 2] = t),
        (ei.data[e + 3] = 255));
    }
    en.putImageData(ei, 0, 0);
    let eh = A.createPattern(eo, "repeat"),
      es = er.getContext("2d"),
      ed = 1,
      ec = 0,
      ef = 0,
      sceneInset = 0,
      sceneHeight = 0,
      eg = 0,
      em = 0,
      eu = 0,
      ep = 0,
      eM = 0,
      ey = 0,
      ex = 0,
      eb = 0,
      ev = [],
      ew = [],
      eT = [],
      ek = [],
      eP = ["--color-kelp-root", "--color-kelp", "--color-kelp-tip"].map((e) =>
        (0, i.rgbOf)(e),
      ),
      eS = (0, i.rgbOf)("--color-sea"),
      eC = (e, t, a) => e.map((e, l) => Math.round(e + (t[l] - e) * a)),
      e$ = (e, t, a) => eC(e, t, a).join(", "),
      eA = (0, i.rgbOf)("--color-fish"),
      eI = (0, i.rgbOf)("--color-fish-belly"),
      eO = (0, i.rgbOf)("--color-crab"),
      ez = (0, i.rgbOf)("--color-clown"),
      eE = (0, i.rgbOf)("--color-clown-band"),
      eR = (0, i.rgbOf)("--color-tang"),
      eq = (0, i.rgbOf)("--color-tang-tail"),
      eD = (0, i.rgbOf)("--color-crab-dark"),
      eL = (0, i.rgbOf)("--color-sand"),
      eB = (0, i.rgbOf)("--color-sand-deep"),
      eF = document.createElement("canvas"),
      eW = document.createElement("canvas"),
      ej = 40,
      eG = s(0, 9),
      eX = (e) => {
        let t = Math.pow(
          Math.max(0, Math.cos(d(e / ec - 0.5, -0.5, 0.5) * Math.PI)),
          1.8,
        );
        return (
          ef -
          3 -
          ej *
            t *
            (1 +
              (0.18 * Math.sin(0.006 * e + eG) +
                0.07 * Math.sin(0.017 * e + 2 * eG))) -
          1.2 * Math.sin(0.04 * e + 3 * eG) * t
        );
      },
      eV = (0, i.rgbOf)("--color-deep"),
      eY = Array.from({ length: 120 }, () => ({
        u: Math.random(),
        v: Math.random(),
        size: s(0.4, 1.3),
        seed: s(0, 9),
        alpha: s(0.08, 0.26),
        sink: s(2, 7),
      })),
      eN = [],
      e_ = null,
      eU = { x: -999, y: -999, vx: 0, vy: 0 },
      eJ = window.matchMedia("(pointer: fine)").matches,
      eQ = 0,
      eH = performance.now(),
      eK = 0,
      eZ = 0,
      e0 = 1,
      e1 = { frames: 0, time: 0 },
      e2 = (e) => O.top(e),
      e5 = (e) => (e / (ec || 1)) * 2 - 1,
      e3 = (e, t, a = 3) => {
        let l = Math.round(e / O.frame.h - 0.5);
        for (let e = -a; e <= a; e++) {
          let r = l + e;
          r >= 0 &&
            r < B.length &&
            (B[r] = Math.min(1, B[r] + t * (1 - Math.abs(e) / (a + 1))));
        }
      },
      e4 = (e, t) => {
        let a = Math.min(t, 13),
          l = Math.min(22, Math.round(1.7 * a));
        for (let t = 0; t < l; t++)
          eN.push({
            x: e + s(-34, 34),
            y: e2(e) - 2,
            vx: s(-2.6, 2.6),
            vy: -s(0.35, 0.85) * a,
            r: s(1, 2.6),
          });
        for (let a = 0; a < Math.round(t); a++)
          ew.push({
            x: e + s(-40, 40),
            y: e2(e) + s(20, 80),
            r: s(1.5, 4.5),
            speed: s(0.6, 1.5),
            seed: s(0, 9),
            age: 0,
            wobble: s(0.2, 0.6),
            loud: !0,
          });
        (e3(e, Math.min(1, t / 10), 5), I.plunge(t / 16, e5(e)));
      },
      e6 = () => {
        let e = d(Math.min(0.30 * ec, 0.58 * sceneHeight), 110, 340),
          t = {
            face: `rgb(${N})`,
            foot: `rgb(${X("--color-accent")})`,
            edge: "#20252a",
            night: `rgb(${V})`,
          },
          a = Math.min(0.8 * e, ec / 3.5);
        ev = ["4", "0", "4"].map((l, r) => {
          let o = (function (e, t, a, l) {
            if (e === "0") return makeGlobe(globeImage, t);
            let r = document.createElement("canvas").getContext("2d");
            r.font = `600 ${t}px ${a}`;
            let o = r.measureText(e),
              n = Math.ceil(o.actualBoundingBoxLeft + o.actualBoundingBoxRight),
              i = Math.ceil(
                o.actualBoundingBoxAscent + o.actualBoundingBoxDescent,
              ),
              h = Math.round(0.055 * t),
              s = Math.ceil(0.06 * t),
              d = Math.min(window.devicePixelRatio || 1, 2),
              c = document.createElement("canvas");
            ((c.width = Math.ceil((n + 2 * s) * d)),
              (c.height = Math.ceil((i + 2 * s + h) * d)));
            let f = c.getContext("2d");
            (f.scale(d, d), (f.font = r.font));
            let g = s + o.actualBoundingBoxLeft,
              m = s + o.actualBoundingBoxAscent;
            f.fillStyle = l.edge;
            for (let t = h; t > 0; t--) f.fillText(e, g, m + t);
            let u = f.createLinearGradient(0, s, 0, s + i);
            (u.addColorStop(0, l.face),
              u.addColorStop(0.3, "#e3e7ea"),
              u.addColorStop(0.48, "#92999f"),
              u.addColorStop(0.53, "#333a41"),
              u.addColorStop(0.55, "#b1b8be"),
              u.addColorStop(0.81, "#626a70"),
              u.addColorStop(1, l.foot),
              (f.fillStyle = u),
              f.fillText(e, g, m),
              (f.strokeStyle = "#eaf2f580"),
              (f.lineWidth = 0.8),
              f.strokeText(e, g, m),
              (f.globalCompositeOperation = "source-atop"));
            let p = f.createLinearGradient(0, s, 0, s + 0.35 * i);
            (p.addColorStop(0, "rgba(255, 255, 255, 0.45)"),
              p.addColorStop(1, "rgba(255, 255, 255, 0)"),
              (f.fillStyle = p),
              f.fillRect(0, 0, n + 2 * s, 0.4 * i + s));
            let M = document.createElement("canvas");
            ((M.width = c.width), (M.height = c.height));
            let y = M.getContext("2d");
            (y.drawImage(c, 0, 0),
              (y.globalCompositeOperation = "source-atop"),
              (y.fillStyle = l.night),
              y.fillRect(0, 0, M.width, M.height));
            let x = document.createElement("canvas");
            return (
              (x.width = Math.max(1, Math.ceil(c.width / d / 3))),
              (x.height = Math.max(1, Math.ceil(c.height / d / 3))),
              x.getContext("2d").drawImage(c, 0, 0, x.width, x.height),
              {
                art: c,
                dark: M,
                ghost: x,
                w: n,
                h: i,
                pad: s,
                hull: (function (e, t, a, l) {
                  let {
                      data: r,
                      width: o,
                      height: n,
                    } = e
                      .getContext("2d")
                      .getImageData(0, 0, e.width, e.height),
                    i = [],
                    h = Math.max(1, Math.round(t));
                  for (let e = 0; e < n; e += h) {
                    let n = -1,
                      h = -1;
                    for (let t = 0; t < o; t++)
                      r[(e * o + t) * 4 + 3] < 60 ||
                        (n < 0 && (n = t), (h = t));
                    n < 0 ||
                      i.push(
                        [n / t - a, e / t - l],
                        [(h + 1) / t - a, e / t - l],
                      );
                  }
                  i.sort((e, t) => e[0] - t[0] || e[1] - t[1]);
                  let s = (e, t, a) =>
                      (t[0] - e[0]) * (a[1] - e[1]) -
                      (t[1] - e[1]) * (a[0] - e[0]),
                    d = (e) => {
                      let t = [];
                      for (let a of e) {
                        for (
                          ;
                          t.length >= 2 &&
                          0 >= s(t[t.length - 2], t[t.length - 1], a);

                        )
                          t.pop();
                        t.push(a);
                      }
                      return (t.pop(), t);
                    },
                    c = [...d(i), ...d([...i].reverse())];
                  for (; c.length > 12; ) {
                    let e = 0,
                      t = 1 / 0;
                    (c.forEach((a, l) => {
                      let r = c[(l - 1 + c.length) % c.length],
                        o = c[(l + 1) % c.length],
                        n =
                          Math.abs(s(r, a, o)) /
                          (Math.hypot(o[0] - r[0], o[1] - r[1]) || 1);
                      n < t && ((t = n), (e = l));
                    }),
                      c.splice(e, 1));
                  }
                  return Float32Array.from(c.flat());
                })(c, d, s + n / 2, s + i / 2),
              }
            );
          })(l, e, ea, t);
          return {
            char: l,
            home: ec * (0.5) + (r - 1) * a,
            x: ec * (0.5) + (r - 1) * a,
            y: -o.h * (1.7 + 0.6 * r),
            vx: 0,
            vy: 0,
            angle: s(-0.12, 0.12),
            spin: 0,
            w: o.w,
            h: o.h,
            wet: 0,
            art: o.art,
            dark: o.dark,
            ghost: o.ghost,
            light: 0,
            pad: o.pad,
            shade: 0,
            hull: o.hull,
          };
        });
      },
      e8 = () => {
        repaintUntil = performance.now() + 250;
        let e = ec;
        ((ed = Math.max(
          0.75,
          Math.min(window.devicePixelRatio || 1, 1.5) * e0,
        )),
          (ec = $.offsetWidth),
          (ef = $.offsetHeight),
          // The canvas reaches behind the header; keep the aquarium composition below it.
          (sceneInset = document.querySelector(".header").offsetHeight),
          (sceneHeight = Math.max(1, ef - sceneInset)),
          ($.width = Math.round(ec * ed)),
          ($.height = Math.round(ef * ed)),
          (em = (sceneInset + 0.55 * sceneHeight)),
          eg || (eg = ef),
          (eT = Array.from({ length: 4 }, () => s(0.08 * ec, 0.92 * ec))),
          (ej = d(0.05 * sceneHeight, 26, 48)));
        let t = new Float32Array(Math.ceil(ec) + 2);
        for (let e = 0; e < t.length; e++) t[e] = eX(Math.min(e, ec));
        (O.resize(ec, ef, t, em, 1 - Math.pow(1 - eu, 3)),
          (Q.width = Math.ceil(ec / 3)),
          (Q.height = Math.ceil(ef / 3)),
          (K.width = Q.width),
          (K.height = Q.height),
          (er.width = $.width),
          (er.height = $.height),
          (el.width = $.width),
          (el.height = $.height));
        let a = el.getContext("2d");
        a.scale(ed, ed);
        drawSeascape(a, ec, ef);
        a.fillStyle = `rgba(${Y}, 0)`;
        for (let e = 11; e < ef; e += 44)
          for (let t = 11; t < ec; t += 44)
            a.fillRect(t - 0.6, e - 0.6, 1.2, 1.2);
        ((!ev.length || Math.abs(e - ec) > 0.35 * ec) && e6(),
          (!ek.length || Math.abs(e - ec) > 0.2 * ec) && to(),
          (!tn.length || Math.abs(e - ec) > 0.2 * ec) && ti(),
          (!ts.length || Math.abs(e - ec) > 0.2 * ec) && td());
      },
      e9 = (e, t) => {
        1.5 > Math.hypot(e.vx, e.vy) ||
          e.y + e.h / 2 < t ||
          O.nudge(e.x, Math.max(t + 8, e.y), 0.55 * e.w, 5 * e.vx, 5 * e.vy);
      },
      e7 = (e) => {
        let t = Math.cos(e.angle),
          a = Math.sin(e.angle),
          { hull: l } = e,
          r = new Float32Array(l.length);
        for (let o = 0; o < l.length; o += 2)
          ((r[o] = e.x + l[o] * t - l[o + 1] * a),
            (r[o + 1] = e.y + l[o] * a + l[o + 1] * t));
        return r;
      },
      te = (e, t, a) => {
        let l = 1 / 0,
          r = -1 / 0;
        for (let o = 0; o < e.length; o += 2) {
          let n = e[o] * t + e[o + 1] * a;
          ((l = Math.min(l, n)), (r = Math.max(r, n)));
        }
        return [l, r];
      },
      tt = (e) => (e_?.digit === e ? 0.15 : 1),
      ta = (e, t, a) => {
        let l = e7(e),
          r = e7(t),
          o = ((e, t) => {
            let a = 1 / 0,
              l = 0,
              r = 0;
            for (let o of [e, t])
              for (let n = 0; n < o.length; n += 2) {
                let i = (n + 2) % o.length,
                  h = o[n + 1] - o[i + 1],
                  s = o[i] - o[n],
                  d = Math.hypot(h, s);
                if (!d) continue;
                let [c, f] = te(e, (h /= d), (s /= d)),
                  [g, m] = te(t, h, s),
                  u = Math.min(f, m) - Math.max(c, g);
                if (u <= 0) return null;
                u < a && ((a = u), (l = h), (r = s));
              }
            return { depth: a, nx: l, ny: r };
          })(l, r);
        if (!o) return;
        let { nx: n, ny: i } = o;
        (t.x - e.x) * n + (t.y - e.y) * i < 0 && ((n = -n), (i = -i));
        let h = tt(e),
          s = tt(t),
          c = h + s,
          f = (0.8 * Math.min(Math.max(0, o.depth - 0.5), 6)) / c;
        ((e.x -= n * f * h),
          (e.y -= i * f * h),
          (t.x += n * f * s),
          (t.y += i * f * s));
        let [, g] = te(l, n, i),
          [m] = te(r, n, i),
          u = (g + m) / 2,
          p = (-i * (e.x + t.x) + n * (e.y + t.y)) / 2,
          M = n * u - i * p,
          y = i * u + n * p,
          x = (t.vx - e.vx) * n + (t.vy - e.vy) * i;
        if (x >= 0) return;
        let b = (-1.2 * x) / c;
        for (let [l, r, o] of (a &&
          x < -2 &&
          I.knock(Math.min(1, -x / 18), e5(M), e.wet + t.wet > 0.3),
        [
          [e, -1, h],
          [t, 1, s],
        ])) {
          ((l.vx += r * b * n * o), (l.vy += r * b * i * o));
          let e = (M - l.x) * (r * b * i) - (y - l.y) * (r * b * n);
          l.spin = d(
            l.spin + ((e * o) / ((l.w * l.w + l.h * l.h) / 12)) * 0.5,
            -0.12,
            0.12,
          );
        }
      },
      tl = (e, t) => {
        let a = e7(e),
          [l, r] = te(a, 1, 0),
          [o, n] = te(a, 0, 1);
        if (l < 8 || r > ec - 8) {
          let a = l < 8 ? 8 - l : ec - 8 - r;
          (t &&
            Math.abs(e.vx) > 1.5 &&
            I.knock(Math.abs(e.vx) / 18, e5(e.x), e.wet > 0.3),
            t &&
              Math.abs(e.vx) > 4 &&
              e.wet > 0 &&
              e4(e.x, 0.6 * Math.abs(e.vx)),
            (e.x += a),
            e.vx * a < 0 && (e.vx *= -0.35));
        }
        let i = -(0.05 * e.h);
        (o < i &&
          e.vy < 0 &&
          (t && e.vy < -2 && I.knock(-e.vy / 18, e5(e.x), !1),
          (e.y += i - o),
          e.vy < 0 && ((e.vy *= -0.25), (e.spin *= 0.6))),
          n > ef - 6 &&
            (t && e.vy > 2 && I.knock(e.vy / 30, e5(e.x), !0),
            (e.y -= n - (ef - 6)),
            e.vy > 0 && (e.vy *= -0.2)));
      },
      tr = () => {
        eu < 1 && (eu = Math.min(1, eu + 1 / 60 / 1.2));
        let e = Math.sin(G),
          t = Math.cos(G);
        ((z.x = d(e - tI(E.ax, 1.1) - D.x, -2.5, 2.5)),
          (z.y = d(t - tI(E.ay, 1.4) - D.y, -1.5, 3.5)),
          (z.upright +=
            (Math.atan2(-z.x, Math.max(0.2, z.y)) - z.upright) * 0.08));
        let a = Math.hypot(z.x - e, z.y - t);
        if (a > 0.35 && eZ > 3) {
          for (let e of tn) e.scare = Math.max(e.scare, Math.min(1, a));
          for (let e of ts) e.scare = Math.max(e.scare, Math.min(1, a));
        }
        for (let e of (!e_ &&
          eU.y > e2(eU.x) - 24 &&
          Math.abs(eU.vx) + Math.abs(eU.vy) > 1 &&
          O.nudge(
            eU.x,
            eU.y,
            56,
            16 * d(eU.vx, -40, 40),
            16 * d(eU.vy, -40, 40),
          ),
        ek)) {
          let t = ef - e.length;
          for (let a of ((e.drift +=
            0.0016 *
            d((O.flow(e.x, ef - 0.5 * e.length)?.[0] ?? 0) / 60, -8, 8)),
          eU.y > t &&
            eU.y < ef &&
            70 > Math.abs(eU.x - e.x) &&
            (e.drift += 45e-5 * d(eU.vx, -12, 12)),
          ev))
            a.y + a.h / 2 > t &&
              Math.abs(a.x - e.x) < a.w / 2 + 40 &&
              (e.drift += 6e-4 * d(a.vx, -12, 12));
          ((e.drift += -(0.012 * e.push) - 0.05 * e.drift),
            (e.push = d(e.push + e.drift, -0.4, 0.4)));
        }
        ((eU.vx *= 0.6),
          (eU.vy *= 0.6),
          (() => {
            (O.step(
              5200 * Math.sin(G),
              5200 * Math.cos(G),
              -(2 * (60 * L.x)),
              -(2 * (60 * L.y)),
              1 - Math.pow(1 - eu, 3),
            ),
              (L.x = 0),
              (L.y = 0));
            for (let e = 0; e < B.length; e++) B[e] *= 0.982;
            let e = O.frame;
            if (e.id === W) return;
            ((W = e.id),
              B.length !== e.tops.length &&
                (B = new Float32Array(e.tops.length)));
            let t = 0;
            for (let a of e.tops) t += a;
            eg = e.tops.length ? t / e.tops.length : ef;
            let a = 0,
              l = 0;
            for (let t = 0; t < e.impacts.length; t += 3) {
              let r = e.impacts[t],
                o = e.impacts[t + 1],
                n = (e.impacts[t + 2] - 600) / 2400;
              (e3(r, Math.min(0.5, 0.6 * n), 2),
                0.6 > Math.random() &&
                  ew.push({
                    x: r + s(-6, 6),
                    y: o + s(6, 30),
                    r: s(1, 3.2),
                    speed: s(0.5, 1.2),
                    seed: s(0, 9),
                    age: 0,
                    wobble: s(0.2, 0.5),
                    loud: n > 0.5 && 0.3 > Math.random(),
                  }),
                (a += n),
                (l += r * n));
            }
            if (a > 0.8 && eZ - j > 0.3)
              for (let e of ((j = eZ),
              I.splash(Math.min(1, a / 5), e5(l / a)),
              tn))
                e.scare = Math.max(e.scare, Math.min(1, a / 4));
            else a > 0 && I.drip(1 + 2 * a, e5(l / a));
          })(),
          (() => {
            if (eu < 0.32) return;
            for (let e of ev) {
              if (
                ((e.shade +=
                  (d((e.y - eg) / (0.6 * e.h) + 0.5, 0, 1) - e.shade) * 0.04),
                e_?.digit === e)
              ) {
                let t = eU.x - e_.dx,
                  a = eU.y - e_.dy;
                ((e.vx = (t - e.x) * 0.35),
                  (e.vy = (a - e.y) * 0.35),
                  (e.x += e.vx),
                  (e.y += e.vy),
                  (e.spin += (-e.angle + 0.01 * e.vx) * 0.1 - 0.2 * e.spin),
                  (e.angle += e.spin),
                  e9(e, e2(e.x)));
                continue;
              }
              let t = e.y + e.h / 2,
                a = e.w / 2,
                l = 0;
              for (let t = -2; t <= 2; t++) l += e2(e.x + (t / 2) * a) / 5;
              let r = d(t - l, 0, e.h) / e.h;
              if (0 === e.wet && r > 0 && e.vy > 5) {
                let t = eZ < 4 ? 0.3 : 1;
                (1 === t ? e4(e.x, e.vy) : I.plunge((e.vy * t) / 16, e5(e.x)),
                  O.nudge(e.x, l, 0.55 * e.w, 0, 36 * e.vy * t),
                  O.nudge(
                    e.x - 0.5 * e.w,
                    l,
                    0.32 * e.w,
                    -(20 * e.vy) * t,
                    -(26 * e.vy) * t,
                  ),
                  O.nudge(
                    e.x + 0.5 * e.w,
                    l,
                    0.32 * e.w,
                    20 * e.vy * t,
                    -(26 * e.vy) * t,
                  ),
                  (e.vy *= 0.55));
              }
              let o = 1 - r / 0.48;
              if (((e.vx += 0.5 * z.x * o), (e.vy += 0.5 * z.y * o), r > 0)) {
                e9(e, l);
                let o = 0,
                  n = 0,
                  i = 0;
                for (let [t, l] of [
                  [0, 0],
                  [-(0.6 * a), 0.25 * e.h],
                  [0.6 * a, 0.25 * e.h],
                  [0, 0.4 * e.h],
                ]) {
                  let a = O.flow(e.x + t, e.y + l);
                  a && ((o += a[0]), (n += a[1]), i++);
                }
                (i &&
                  ((e.vx += (o / i / 60 - e.vx) * 0.05 * r),
                  (e.vy += (n / i / 60 - e.vy) * 0.03 * r)),
                  (e.vy *= 1 - 0.06 * r),
                  (e.vx += (e.home - e.x) * 6e-4 * r),
                  (e.vx *= 1 - 0.02 * r));
                let h = (e2(e.x + a) - e2(e.x - a)) / e.w;
                ((e.vx += (h * z.y + z.x) * 0.45 * r),
                  (e.spin +=
                    (0.9 * Math.atan(h) - e.angle) * 0.012 * r - 0.05 * e.spin),
                  Math.random() < 0.03 * r &&
                    ew.push({
                      x: e.x + s(-e.w / 3, e.w / 3),
                      y: t - 6,
                      r: s(1.2, 3.4),
                      speed: s(0.5, 1.2),
                      seed: s(0, 9),
                      age: 0,
                      wobble: s(0.2, 0.5),
                      loud: Math.abs(e.vx) + Math.abs(e.vy) > 4,
                    }));
              } else e.spin *= 0.99;
              ((e.wet = r),
                (e.angle += e.spin),
                (e.x += e.vx),
                (e.y += e.vy),
                tl(e, !0));
            }
            let e = ev.map((e) => e.home).sort((e, t) => e - t);
            [...ev]
              .sort((e, t) => e.x - t.x)
              .forEach((t, a) => (t.home = e[a]));
            for (let e = 0; e < 4; e++) {
              for (let t = 0; t < ev.length; t++)
                for (let a = t + 1; a < ev.length; a++)
                  ta(ev[t], ev[a], 0 === e);
              for (let e of ev) tl(e, !1);
            }
          })(),
          (() => {
            if (Math.random() < (ec / 1440) * 0.11) {
              let e =
                0.35 > Math.random()
                  ? eT[Math.floor(Math.random() * eT.length)] + s(-6, 6)
                  : s(0, ec);
              ew.push({
                x: e,
                y: eX(e),
                r: 0.6 + 3 * Math.pow(Math.random(), 2.2),
                speed: s(0.45, 1.25),
                seed: s(0, 9),
                age: 0,
                wobble: s(0.2, 0.7),
              });
            }
            for (let e of ek)
              if (0.0025 > Math.random()) {
                let t = tm(e).at(-1);
                ew.push({
                  x: t.x,
                  y: t.y,
                  r: 0.5 + 1.2 * Math.random(),
                  speed: s(0.35, 0.8),
                  seed: s(0, 9),
                  age: 0,
                  wobble: s(0.1, 0.35),
                });
              }
            for (let e = ew.length - 1; e >= 0; e--) {
              let t = ew[e];
              ((t.age += 1 / 60),
                (t.speed = Math.min(1.002 * t.speed, 2.2)),
                (t.y -= t.speed * z.y),
                (t.x +=
                  Math.sin(3 * t.age + t.seed) * t.wobble - t.speed * z.x));
              let a = O.flow(t.x, t.y);
              (a && ((t.x += (a[0] / 60) * 0.7), (t.y += (a[1] / 60) * 0.7)),
                O.inside(t.x, t.y - t.r)
                  ? (t.y > ef + 10 || t.x < -10 || t.x > ec + 10) &&
                    ew.splice(e, 1)
                  : (t.r > 1.6 && e3(t.x, 0.03 * t.r, 0),
                    t.loud && I.pop(t.r, e5(t.x)),
                    ew.splice(e, 1)));
            }
            for (let e = eN.length - 1; e >= 0; e--) {
              let t = eN[e];
              ((t.vx += 0.35 * z.x),
                (t.vy += 0.35 * z.y),
                (t.x += t.vx),
                (t.y += t.vy),
                t.vy > 0 && O.inside(t.x, t.y)
                  ? (e3(t.x, 0.05 * t.r, 1),
                    I.drip(t.r, e5(t.x)),
                    eN.splice(e, 1))
                  : (t.x < 0 || t.x > ec || t.y < -60) && eN.splice(e, 1));
            }
          })(),
          th(),
          tc());
      },
      to = () => {
        ek = [];
        let e = 0.28 * sceneHeight,
          t = (t, a, l) => {
            let r = e * l;
            ek.push({
              x: t,
              length: r,
              base: r * s(0.22, 0.32) * (a ? 0.85 : 1),
              phase: s(0, 9),
              speed: s(0.45, 0.75),
              back: a,
              bend: s(-0.15, 0.15),
              push: 0,
              drift: 0,
            });
          },
          a = Array.from(
            { length: 8 },
            (e, t) => 0.32 + ((0.37 * t) % 1) * 0.58,
          ).sort(() => Math.random() - 0.5);
        for (let e = 0; e < 4; e++)
          t(((e + 0.5 + s(-0.28, 0.28)) / 4) * ec, !0, a[e]);
        for (let [e, a] of [
          [0, 0.2],
          [0.8, 1],
        ])
          [s(0.62, 0.86), s(0.42, 0.58), s(0.24, 0.36)]
            .sort(() => Math.random() - 0.5)
            .forEach((l, r) =>
              t((e + ((r + 0.5 + s(-0.25, 0.25)) / 3) * (a - e)) * ec, !1, l),
            );
      },
      tn = [],
      ti = () => {
        tn.length = 0;
        let e = Math.round(2 + ec / 850),
          t = [0.18, 0.5, 0.82];
        for (let a = 0; a < e; a++) {
          let l = (a % 2 ? 0.25 : 0.75) + s(-0.2, 0.2),
            r = (1 - 0.4 * l) * s(42, 70),
            o = t[(2 * a) % t.length],
            n =
              (sceneInset + 0.55 * sceneHeight) +
              40 +
              (0.4 * sceneHeight - 80) * (o + s(-0.08, 0.08)),
            i = a % 2 ? -1 : 1;
          tn.push({
            kind: "rock",
            x: ((a + 0.5 + s(-0.3, 0.3)) / e) * ec,
            y: n,
            ty: n,
            dir: i,
            facing: i,
            size: r,
            depth: l,
            speed: s(0.35, 0.75) * (r / 40),
            swim: s(0, 9),
            scare: 0,
            phase: s(0, 9),
          });
        }
        let a = ec > 700 ? 2 : 1;
        for (let e of [])
          for (let t = 0; t < a; t++) {
            let t = "clown" === e ? s(30, 38) : s(42, 54),
              a =
                (sceneInset + 0.55 * sceneHeight) +
                60 +
                (0.4 * sceneHeight - 120) * s(0.15, 0.85),
              l = 0.5 > Math.random() ? -1 : 1;
            tn.push({
              kind: e,
              x: s(0.1, 0.9) * ec,
              y: a,
              ty: a,
              dir: l,
              facing: l,
              size: t,
              depth: s(0.05, 0.35),
              speed: ("clown" === e ? s(0.3, 0.45) : s(0.4, 0.6)) * (t / 40),
              swim: s(0, 9),
              scare: 0,
              phase: s(0, 9),
            });
          }
        tn.sort((e, t) => t.depth - e.depth);
      },
      th = () => {
        let e = eU.y > eg;
        for (let e = 0; e < tn.length; e++)
          for (let t = e + 1; t < tn.length; t++) {
            let a = tn[e],
              l = tn[t],
              r = (a.size + l.size) * 0.9,
              o = a.y - l.y;
            if (Math.abs(a.x - l.x) > r || Math.abs(o) > 0.6 * r) continue;
            let n = Math.sign(o || 1) * s(30, 70);
            ((a.ty = d(a.y + n, eg + 40, ef - 40)),
              (l.ty = d(l.y - n, eg + 40, ef - 40)),
              a.dir === l.dir && 0.02 > Math.random() && (l.dir *= -1));
          }
        for (let t of tn) {
          let a = (e, a, l) => {
            let r = t.x - e,
              o = t.y - a;
            Math.hypot(r, o) > l ||
              ((t.dir = 0 === r ? t.dir : Math.sign(r)),
              (t.scare = Math.max(t.scare, 0.75)),
              (t.ty = d(
                t.y + Math.sign(o || 1) * s(40, 90),
                eg + 40,
                ef - 30,
              )));
          };
          if ((e && a(eU.x, eU.y, 90 + t.size), eZ > 4))
            for (let e of ev)
              Math.abs(e.vx) + Math.abs(e.vy) > 5 &&
                e.wet > 0 &&
                a(e.x, e.y, 0.55 * e.w + 0.6 * t.size);
          let l = 1.2 * t.size;
          if (
            (t.x < l && t.dir < 0 && (t.dir = 1),
            t.x > ec - l && t.dir > 0 && (t.dir = -1),
            t.scare < 0.05 && 5e-4 > Math.random() && (t.dir *= -1),
            0.003 > Math.random())
          ) {
            let e = tn.filter((e) => e !== t).map((e) => e.ty),
              a = t.ty,
              l = -1;
            for (let t = 0; t < 6; t++) {
              let t = s(eg + 50, ef - 40),
                r = Math.min(...e.map((e) => Math.abs(e - t)), 1 / 0);
              r > l && ((l = r), (a = t));
            }
            t.ty = a;
          }
          ((t.scare *= 0.985),
            (t.facing +=
              d(t.dir - t.facing, -1, 1) * (0.045 + 0.05 * t.scare)));
          let r =
            t.speed * (1 + 2.2 * t.scare) * (0.6 + 0.4 * Math.abs(t.facing));
          ((t.x +=
            t.facing * r + 0.25 * d((O.flow(t.x, t.y)?.[0] ?? 0) / 60, -6, 6)),
            (t.y +=
              (t.ty - t.y) * (0.004 + 0.02 * t.scare) +
              0.06 * Math.sin(1.2 * eZ + t.phase)),
            (t.y = d(t.y, e2(t.x) + 0.6 * t.size, eX(t.x) - 0.5 * t.size)),
            (t.swim += 0.07 + 0.14 * r));
        }
      },
      ts = [],
      td = () => {
        ts.length = 0;
        let e = ec > 900 ? 3 : 2;
        for (let t = 0; t < e; t++) {
          let a = 0.5 > Math.random() ? 0 : 1,
            l = [1, 1];
          ((l[a] = s(1.05, 1.35)),
            (l[1 - a] = s(0.7, 0.95)),
            ts.push({
              x: ((t + 0.5 + s(-0.25, 0.25)) / e) * ec,
              dir: 0.5 > Math.random() ? -1 : 1,
              size: [s(27, 32), s(33, 39), s(40, 47)][t % 3],
              speed: s(0.25, 0.6),
              walk: s(0, 9),
              rest: 0,
              timer: s(1, 4),
              snap: 0,
              scare: 0,
              seed: s(0, 9),
              shade: s(0.42, 0.62),
              warmth: s(-0.25, 0.3),
              wide: s(0.32, 0.42),
              claws: l,
              legs: s(0.85, 1.15),
              stalk: s(0.8, 1.3),
              spots: Array.from({ length: Math.floor(s(0, 4)) }, () =>
                s(-0.7, 0.7),
              ),
            }));
        }
      },
      tc = () => {
        for (let e of ts) {
          let t = eX(e.x);
          for (let a of (90 > Math.abs(eU.x - e.x) &&
            110 > Math.abs(eU.y - t) &&
            eU.y > eg &&
            ((e.dir = Math.sign(e.x - eU.x) || 1), (e.scare = 1), (e.rest = 0)),
          (e.scare *= 0.98),
          (e.timer -= 1 / 60),
          e.timer <= 0 &&
            ((e.rest = e.rest > 0 ? 0 : +(0.5 > Math.random())),
            !e.rest && 0.4 > Math.random() && (e.dir *= -1),
            (e.timer = e.rest ? s(1.2, 3) : s(2, 5))),
          e.rest && 0.01 > Math.random() && (e.snap = 1),
          (e.snap *= 0.9),
          ts))
            a === e ||
              Math.abs(a.x - e.x) > (a.size + e.size) * 0.8 ||
              (e.dir = Math.sign(e.x - a.x) || e.dir);
          let a = e.size;
          (e.x < a && (e.dir = 1), e.x > ec - a && (e.dir = -1));
          let l = e.rest && e.scare < 0.1 ? 0 : e.speed * (1 + 4 * e.scare);
          ((e.x += e.dir * l), (e.walk += 0.32 * l));
        }
      },
      tf = (e) => {
        let t = e.size,
          a = (t) => eX(e.x + t) + 1.5,
          l = (a(-(0.4 * t)) + a(0.4 * t)) / 2,
          r = Math.atan2(a(0.4 * t) - a(-(0.4 * t)), 0.8 * t),
          o = tk(e.x, l - 0.3 * t) * eM,
          n = e.warmth > 0 ? eC(eO, eL, e.warmth) : eC(eO, eD, -e.warmth),
          i = (t, a = 0) =>
            e$(eC(t, eV, e.shade + a), [255, 230, 200], 0.25 * o),
          h = i(n),
          s = i(eD, 0.05),
          d = l - 0.32 * t * e.legs;
        for (let n of (A.save(),
        A.translate(e.x, l),
        A.rotate(0.6 * r),
        A.translate(0, -l),
        (A.lineCap = "round"),
        (A.lineJoin = "round"),
        (A.strokeStyle = `rgb(${s})`),
        [-1, 1])) {
          for (let r = 0; r < 3; r++) {
            let o = 2 * e.walk + 2.1 * r + (n > 0 ? Math.PI : 0),
              i = Math.max(0, Math.sin(o)) * t * 0.07,
              h = n * t * (0.7 * e.wide + 0.04 * r),
              s = d + t * (0.02 + 0.04 * r),
              c =
                n * t * (e.wide + 0.14 + 0.1 * r) * e.legs +
                Math.cos(o) * t * 0.05,
              f = l + (a(c) - l) * 0.9 - i,
              g = n * t * (e.wide + 0.12 + 0.09 * r) * e.legs,
              m = d - t * (0.12 - 0.03 * r) - 0.5 * i;
            ((A.lineWidth = Math.max(1.6, 0.06 * t)),
              A.beginPath(),
              A.moveTo(h, s),
              A.lineTo(g, m),
              A.stroke(),
              (A.lineWidth = Math.max(1.1, 0.038 * t)),
              A.beginPath(),
              A.moveTo(g, m),
              A.quadraticCurveTo(c + n * t * 0.02, (m + f) / 2, c, f),
              A.stroke());
          }
          let r =
              0.5 * e.scare +
              0.25 * e.snap +
              0.05 * Math.sin(1.5 * eZ + e.seed + n),
            i = n * t * 0.48,
            c = d - t * (0.24 + 0.25 * r);
          ((A.lineWidth = Math.max(2.2, 0.09 * t)),
            (A.strokeStyle = `rgb(${h})`),
            A.beginPath(),
            A.moveTo(n * t * 0.3, d - 0.05 * t),
            A.lineTo(i, c),
            A.stroke(),
            A.save(),
            A.translate(i, c));
          let f = e.claws[n < 0 ? 0 : 1];
          (A.scale(n * f, f), A.rotate(0.35 - 0.5 * r));
          let g = 0.18 + 0.45 * e.snap + 0.25 * e.scare,
            m = A.createLinearGradient(0, 0, 0, -(0.22 * t));
          (m.addColorStop(0, `rgb(${s})`),
            m.addColorStop(1, `rgb(${h})`),
            (A.fillStyle = m),
            A.beginPath(),
            A.moveTo(-(0.05 * t), 0),
            A.bezierCurveTo(
              -(0.13 * t),
              -(0.06 * t),
              -(0.12 * t),
              -(0.17 * t),
              -(0.06 * t),
              -(0.2 * t),
            ),
            A.lineTo(0.06 * t, -(0.2 * t)),
            A.bezierCurveTo(
              0.11 * t,
              -(0.15 * t),
              0.09 * t,
              -(0.04 * t),
              0.04 * t,
              0,
            ),
            A.closePath(),
            A.fill(),
            A.beginPath(),
            A.moveTo(-(0.06 * t), -(0.19 * t)),
            A.quadraticCurveTo(
              -(0.07 * t),
              -(0.3 * t),
              -(0.01 * t),
              -(0.36 * t),
            ),
            A.quadraticCurveTo(-(0.01 * t), -(0.27 * t), 0 * t, -(0.2 * t)),
            A.closePath(),
            A.fill(),
            A.save(),
            A.translate(0.05 * t, -(0.19 * t)),
            A.rotate(g),
            A.beginPath(),
            A.moveTo(-(0.04 * t), 0),
            A.quadraticCurveTo(
              -(0.02 * t),
              -(0.1 * t),
              -(0.04 * t),
              -(0.16 * t),
            ),
            A.quadraticCurveTo(0.03 * t, -(0.1 * t), 0.02 * t, 0),
            A.closePath(),
            A.fill(),
            A.restore(),
            (A.fillStyle = `rgba(255, 235, 210, ${0.1 + 0.2 * o})`),
            A.beginPath(),
            A.ellipse(
              -(0.03 * t),
              -(0.13 * t),
              0.025 * t,
              0.05 * t,
              0.2,
              0,
              2 * Math.PI,
            ),
            A.fill(),
            A.restore(),
            (A.strokeStyle = `rgb(${s})`));
        }
        let c = A.createLinearGradient(0, d - 0.3 * t, 0, d + 0.2 * t);
        for (let a of (c.addColorStop(0, `rgb(${i(eO, -0.12)})`),
        c.addColorStop(1, `rgb(${s})`),
        (A.fillStyle = c),
        A.beginPath(),
        A.ellipse(0, d, t * e.wide, 0.2 * t, 0, Math.PI, 0),
        A.quadraticCurveTo(t * e.wide * 0.85, d + 0.16 * t, 0, d + 0.16 * t),
        A.quadraticCurveTo(-t * e.wide * 0.85, d + 0.16 * t, -t * e.wide, d),
        A.fill(),
        (A.fillStyle = `rgba(255, 235, 210, ${0.12 + 0.2 * o})`),
        A.beginPath(),
        A.ellipse(
          -(0.08 * t),
          d - 0.11 * t,
          0.12 * t,
          0.04 * t,
          -0.2,
          0,
          2 * Math.PI,
        ),
        A.fill(),
        (A.fillStyle = `rgba(${s}, 0.5)`),
        e.spots))
          (A.beginPath(),
            A.arc(
              a * t * e.wide,
              d - 0.06 * t + Math.abs(a) * t * 0.04,
              0.025 * t,
              0,
              2 * Math.PI,
            ),
            A.fill());
        for (let a of [-1, 1]) {
          ((A.strokeStyle = `rgb(${s})`),
            (A.lineWidth = Math.max(1, 0.035 * t)),
            A.beginPath(),
            A.moveTo(a * t * 0.08, d - 0.16 * t),
            A.lineTo(a * t * 0.1, d - 0.16 * t - 0.11 * t * e.stalk),
            A.stroke());
          let l = a * t * 0.1,
            r = d - 0.18 * t - 0.11 * t * e.stalk,
            o = Math.max(1.6, 0.055 * t);
          ((A.fillStyle = `rgb(${i([236, 226, 205], -0.15)})`),
            A.beginPath(),
            A.arc(l, r, o, 0, 2 * Math.PI),
            A.fill(),
            (A.fillStyle = "rgb(16, 10, 8)"),
            A.beginPath(),
            A.arc(
              l + a * o * 0.18 + e.dir * o * 0.15,
              r + 0.1 * o,
              0.6 * o,
              0,
              2 * Math.PI,
            ),
            A.fill(),
            (A.fillStyle = "rgba(255, 255, 255, 0.9)"),
            A.beginPath(),
            A.arc(
              l - 0.3 * o,
              r - 0.35 * o,
              Math.max(0.45, 0.22 * o),
              0,
              2 * Math.PI,
            ),
            A.fill());
        }
        A.restore();
      },
      tg = (e, t) => {
        if ("rock" !== e.kind)
          return ((e) => {
            let t = e.size,
              a = "clown" === e.kind,
              l = t * (a ? 0.46 : 0.62),
              r = Math.sign(e.facing || 1) * Math.max(0.12, Math.abs(e.facing)),
              o = Math.sin(e.swim * (a ? 1.4 : 1)) * (0.3 + 0.2 * e.scare),
              n = tk(e.x, e.y) * eM,
              i = 0.12 + 0.5 * d((e.y - eg) / (ef - eg), 0, 1),
              h = (e, t = 0) =>
                e$(
                  eC(eC(eC(e, [255, 255, 255], t), eS, 0.36), eV, i),
                  [255, 250, 230],
                  0.16 * n,
                ),
              s = a ? ez : eR,
              c = h([18, 16, 20]);
            (A.save(),
              A.translate(e.x, e.y),
              A.scale(r, 1),
              A.rotate(d((e.ty - e.y) * 0.004, -0.25, 0.25)));
            let f = new Path2D();
            (f.moveTo(0.5 * t, 0.05 * l),
              f.bezierCurveTo(
                0.46 * t,
                -(0.5 * l),
                0.05 * t,
                -(0.56 * l),
                -(0.3 * t),
                -(0.16 * l),
              ),
              f.lineTo(-(0.3 * t), 0.16 * l),
              f.bezierCurveTo(
                0.05 * t,
                0.56 * l,
                0.44 * t,
                0.48 * l,
                0.5 * t,
                0.05 * l,
              ),
              A.save(),
              A.translate(-(0.28 * t), 0),
              A.rotate(o),
              (A.fillStyle = `rgb(${h(a ? s : eq)})`),
              A.beginPath(),
              a
                ? (A.moveTo(0, -(0.12 * l)),
                  A.bezierCurveTo(
                    -(0.12 * t),
                    -(0.5 * l),
                    -(0.24 * t),
                    -(0.38 * l),
                    -(0.22 * t),
                    0,
                  ),
                  A.bezierCurveTo(
                    -(0.24 * t),
                    0.38 * l,
                    -(0.12 * t),
                    0.5 * l,
                    0,
                    0.12 * l,
                  ))
                : (A.moveTo(0, -(0.08 * l)),
                  A.lineTo(-(0.2 * t), -(0.42 * l)),
                  A.quadraticCurveTo(-(0.13 * t), 0, -(0.2 * t), 0.42 * l),
                  A.lineTo(0, 0.08 * l)),
              A.closePath(),
              A.fill(),
              a &&
                ((A.strokeStyle = `rgba(${c}, 0.8)`),
                (A.lineWidth = Math.max(0.8, 0.025 * t)),
                A.stroke()),
              A.restore(),
              (A.fillStyle = `rgb(${h(s, a ? 0 : -0.1)})`),
              A.beginPath(),
              A.moveTo(0.2 * t, -(0.4 * l)),
              A.quadraticCurveTo(
                -(0.05 * t),
                -l * (a ? 0.82 : 0.78),
                -(0.26 * t),
                -(0.2 * l),
              ),
              A.lineTo(-(0.1 * t), -(0.3 * l)),
              A.closePath(),
              A.moveTo(0.12 * t, 0.38 * l),
              A.quadraticCurveTo(
                -(0.05 * t),
                l * (a ? 0.72 : 0.74),
                -(0.26 * t),
                0.2 * l,
              ),
              A.lineTo(-(0.1 * t), 0.3 * l),
              A.closePath(),
              A.fill());
            let g = A.createLinearGradient(0, -(0.5 * l), 0, 0.5 * l);
            if (
              (g.addColorStop(0, `rgb(${h(s, -0.08)})`),
              g.addColorStop(1, `rgb(${h(s, a ? 0.28 : 0.18)})`),
              (A.fillStyle = g),
              A.fill(f),
              A.save(),
              A.clip(f),
              a)
            )
              for (let e of [0.3, 0.02, -0.24]) {
                let a = t * (e > 0.2 ? 0.075 : 0.065);
                ((A.fillStyle = `rgb(${c})`),
                  A.fillRect(t * e - a / 2 - 0.02 * t, -l, a + 0.04 * t, 2 * l),
                  (A.fillStyle = `rgb(${h(eE)})`),
                  A.beginPath(),
                  A.ellipse(t * e, 0, a / 2, l, 0.6 * e, 0, 2 * Math.PI),
                  A.fill());
              }
            else
              ((A.fillStyle = `rgba(${c}, 0.9)`),
                A.beginPath(),
                A.moveTo(0.3 * t, -(0.18 * l)),
                A.bezierCurveTo(
                  0.1 * t,
                  -(0.42 * l),
                  -(0.2 * t),
                  -(0.3 * l),
                  -(0.3 * t),
                  -(0.05 * l),
                ),
                A.bezierCurveTo(
                  -(0.15 * t),
                  -(0.14 * l),
                  -(0.05 * t),
                  0.02 * l,
                  0.12 * t,
                  0.16 * l,
                ),
                A.bezierCurveTo(
                  -(0.02 * t),
                  0.28 * l,
                  -(0.2 * t),
                  0.18 * l,
                  -(0.24 * t),
                  0.06 * l,
                ),
                A.bezierCurveTo(
                  -(0.1 * t),
                  0.36 * l,
                  0.14 * t,
                  0.3 * l,
                  0.22 * t,
                  0.08 * l,
                ),
                A.bezierCurveTo(
                  0.05 * t,
                  -(0.04 * l),
                  0.12 * t,
                  -(0.2 * l),
                  0.3 * t,
                  -(0.18 * l),
                ),
                A.fill());
            (A.restore(),
              (A.strokeStyle = `rgba(${c}, ${a ? 0.35 : 0.2})`),
              (A.lineWidth = 0.8),
              A.stroke(f),
              A.save(),
              A.translate(0.14 * t, 0.12 * l),
              A.rotate(0.6 + 0.4 * Math.sin(1.4 * e.swim)),
              (A.fillStyle = `rgba(${h(a ? s : eq)}, 0.9)`),
              A.beginPath(),
              A.ellipse(-(0.06 * t), 0, 0.07 * t, 0.1 * l, 0, 0, 2 * Math.PI),
              A.fill(),
              A.restore());
            let m = Math.max(1.2, 0.04 * t);
            ((A.fillStyle = `rgb(${h([240, 236, 226])})`),
              A.beginPath(),
              A.arc(0.33 * t, -(0.08 * l), m, 0, 2 * Math.PI),
              A.fill(),
              (A.fillStyle = "rgb(12, 10, 12)"),
              A.beginPath(),
              A.arc(0.34 * t, -(0.08 * l), 0.6 * m, 0, 2 * Math.PI),
              A.fill(),
              (A.fillStyle = "rgba(255, 255, 255, 0.85)"),
              A.beginPath(),
              A.arc(
                0.325 * t,
                -(0.11 * l),
                Math.max(0.4, 0.22 * m),
                0,
                2 * Math.PI,
              ),
              A.fill(),
              A.restore());
          })(e);
        let a = e.size,
          l = 0.36 * a,
          r = Math.sign(e.facing || 1) * Math.max(0.12, Math.abs(e.facing)),
          o = Math.sin(e.swim) * (0.28 + 0.2 * e.scare),
          n = tk(e.x, e.y) * eM,
          i = 0.55 * d((e.y - eg) / (ef - eg), 0, 1),
          h = (e) => eC(eC(eC(e, eS, t), eV, i), [255, 250, 230], 0.25 * n),
          s = h(eA),
          c = h(eI),
          f = s.join(", "),
          g = c.join(", ");
        (A.save(),
          A.translate(e.x, e.y),
          A.scale(r, 1),
          A.rotate(d((e.ty - e.y) * 0.004, -0.25, 0.25)),
          A.save(),
          A.translate(-(0.3 * a), 0),
          A.rotate(o),
          (A.fillStyle = `rgba(${f}, 0.85)`),
          A.beginPath(),
          A.moveTo(0, -(0.1 * l)),
          A.quadraticCurveTo(
            -(0.12 * a),
            -(0.35 * l),
            -(0.24 * a),
            -(0.62 * l),
          ),
          A.lineTo(-(0.17 * a), 0),
          A.lineTo(-(0.24 * a), 0.62 * l),
          A.quadraticCurveTo(-(0.12 * a), 0.35 * l, 0, 0.1 * l),
          A.closePath(),
          A.fill(),
          A.restore(),
          (A.fillStyle = `rgba(${f}, 0.8)`),
          A.beginPath(),
          A.moveTo(0.2 * a, -(0.38 * l)),
          A.quadraticCurveTo(0.02 * a, -(0.82 * l), -(0.2 * a), -(0.3 * l)),
          A.lineTo(-(0.1 * a), -(0.2 * l)),
          A.closePath(),
          A.fill());
        let m = A.createLinearGradient(0, -(0.55 * l), 0, 0.5 * l);
        (m.addColorStop(0, `rgb(${f})`),
          m.addColorStop(0.55, `rgb(${e$(s, c, 0.45)})`),
          m.addColorStop(1, `rgb(${g})`),
          (A.fillStyle = m),
          A.beginPath(),
          A.moveTo(0.5 * a, 0.04 * l),
          A.bezierCurveTo(
            0.44 * a,
            -(0.5 * l),
            0.02 * a,
            -(0.62 * l),
            -(0.32 * a),
            -(0.12 * l),
          ),
          A.lineTo(-(0.32 * a), 0.12 * l),
          A.bezierCurveTo(
            0.02 * a,
            0.56 * l,
            0.4 * a,
            0.44 * l,
            0.5 * a,
            0.04 * l,
          ),
          A.fill(),
          (A.fillStyle = `rgba(${f}, 0.9)`),
          A.save(),
          A.translate(0.16 * a, 0.14 * l),
          A.rotate(0.5 + 0.35 * Math.sin(1.3 * e.swim)),
          A.beginPath(),
          A.moveTo(0, 0),
          A.quadraticCurveTo(-(0.1 * a), 0.15 * l, -(0.15 * a), 0.05 * l),
          A.closePath(),
          A.fill(),
          A.restore(),
          (A.fillStyle = `rgba(${e$(c, [255, 255, 245], 0.4)}, 0.85)`),
          A.beginPath(),
          A.arc(0.34 * a, -(0.08 * l), Math.max(1, 0.032 * a), 0, 2 * Math.PI),
          A.fill(),
          (A.fillStyle = `rgb(${eV.join(", ")})`),
          A.beginPath(),
          A.arc(
            0.345 * a,
            -(0.08 * l),
            Math.max(0.6, 0.018 * a),
            0,
            2 * Math.PI,
          ),
          A.fill(),
          n > 0.05 &&
            ((A.strokeStyle = `rgba(255, 248, 225, ${0.35 * n})`),
            (A.lineWidth = 1),
            A.beginPath(),
            A.moveTo(0.42 * a, -(0.3 * l)),
            A.bezierCurveTo(
              0.2 * a,
              -(0.56 * l),
              -(0.05 * a),
              -(0.5 * l),
              -(0.25 * a),
              -(0.15 * l),
            ),
            A.stroke()),
          A.restore());
      },
      tm = (e) => {
        let t = (e.length * ex) / 16,
          a = e.x,
          l = e.back ? ef + 6 : eX(e.x) + 10,
          r = [{ x: a, y: l, angle: 0, s: 0 }];
        for (let o = 1; o <= 16; o++) {
          let n = o / 16,
            i =
              0.24 * Math.sin(eZ * e.speed + e.phase - 3.2 * n) * n +
              0.06 * Math.sin(eZ * e.speed * 1.7 + 2 * e.phase - 5 * n) * n,
            h = e.bend * n + i + e.push * n * 1.3 + z.upright * n;
          ((a += Math.sin(h) * t),
            (l -= Math.cos(h) * t),
            r.push({ x: a, y: l, angle: h, s: n }));
        }
        return r;
      },
      tu = (e) => {
        let t = tm(e),
          a = e.back ? 0.6 : 0.36,
          l = (t, l) =>
            e$(
              eC(t, eS, a),
              eV,
              0.12 + d((l - eg) / (ef - eg), 0, 1) * (e.back ? 0.55 : 0.6),
            ),
          r = e.back ? 0.42 : 0.86,
          o = new Path2D();
        (t.forEach(({ x: e, y: t }, a) =>
          a ? o.lineTo(e, t) : o.moveTo(e, t),
        ),
          (A.lineCap = "round"),
          (A.strokeStyle = `rgba(${l(eP[1], 0.85 * ef)}, ${r})`),
          (A.lineWidth = e.back ? 1.6 : 2.6),
          A.stroke(o));
        for (let a = 3; a < t.length; a += 2) {
          let o = t[a],
            n = o.s,
            i = (a - 1) % 4 ? 1 : -1,
            h = e.base * Math.min(1, 2 * n) * (1 - 0.35 * n),
            s =
              0.2 * Math.sin(1.2 * eZ + e.phase + 0.9 * a) +
              0.08 * Math.sin(0.55 * eZ + a),
            d = o.angle + i * (0.42 + s) + 0.5 * e.push,
            c = Math.sin(d),
            f = -Math.cos(d),
            g = Math.cos(d),
            m = Math.sin(d),
            u = 0.17 * h,
            p = new Path2D();
          p.moveTo(o.x, o.y);
          let M = (e) => {
              let t = [];
              for (let l = 1; l <= 12; l++) {
                let r = l / 12,
                  n = 1 + 0.22 * Math.sin(19 * r + 2.4 * eZ + 1.7 * a) * r,
                  d =
                    u *
                    Math.pow(Math.sin(Math.PI * Math.min(1, 1.02 * r)), 0.6) *
                    (1 - 0.25 * r) *
                    n,
                  p = Math.sin(r * Math.PI) * h * 0.16 * i * (0.6 + s);
                t.push([
                  o.x + c * h * r + g * (d * e + p),
                  o.y + f * h * r + m * (d * e + p),
                ]);
              }
              return t;
            },
            y = M(1),
            x = M(-1).reverse();
          for (let [e, t] of y) p.lineTo(e, t);
          for (let [e, t] of x) p.lineTo(e, t);
          p.closePath();
          let b = o.x + c * h,
            v = o.y + f * h,
            w = e.back ? 0 : tk(o.x + c * h * 0.5, o.y + f * h * 0.5) * eM,
            T = A.createLinearGradient(o.x, o.y, b, v);
          (T.addColorStop(0, `rgba(${l(eP[0], o.y)}, ${r})`),
            T.addColorStop(0.45, `rgba(${l(eP[1], o.y)}, ${r})`),
            T.addColorStop(
              1,
              `rgba(${l(eC(eP[2], [255, 248, 210], 0.5 * w), v)}, ${0.9 * r})`,
            ),
            (A.fillStyle = T),
            A.fill(p),
            e.back ||
              ((A.strokeStyle = `rgba(${e$(eP[2], [255, 255, 230], 0.3)}, ${0.1 + 0.25 * w})`),
              (A.lineWidth = 0.8),
              A.beginPath(),
              A.moveTo(o.x, o.y),
              A.quadraticCurveTo(
                o.x + c * h * 0.5 + g * h * 0.05 * i,
                o.y + f * h * 0.5 + m * h * 0.05 * i,
                b,
                v,
              ),
              A.stroke()));
        }
      },
      tp = 0,
      tM = 0,
      ty = 0,
      tx = (e) => {
        let { xs: t, ys: a, starts: l } = O.frame;
        for (let r = 0; r < l.length - 1; r++) {
          let o = l[r],
            n = l[r + 1];
          e.moveTo(t[o], a[o]);
          for (let l = o + 1; l < n; l++) e.lineTo(t[l], a[l]);
          e.closePath();
        }
        return e;
      };
    ((ee.width = 64),
      (ee.height = 64),
      (S = ee.getContext("2d")).translate(32, 32),
      (C = S.createRadialGradient(0, 0, 13.5, 0, 0, 30)).addColorStop(
        0,
        `rgba(${J}, 0)`,
      ),
      C.addColorStop(0.7, `rgba(${J}, 0.06)`),
      C.addColorStop(0.92, `rgba(${N}, 0.45)`),
      C.addColorStop(1, `rgba(${N}, 0)`),
      (S.fillStyle = C),
      S.beginPath(),
      S.arc(0, 0, 30, 0, 2 * Math.PI),
      S.fill(),
      (S.fillStyle = `rgba(${N}, 0.75)`),
      S.beginPath(),
      S.arc(-10.799999999999999, -12, 5.1000000000000005, 0, 2 * Math.PI),
      S.fill(),
      (S.fillStyle = `rgba(${N}, 0.2)`),
      S.beginPath(),
      S.arc(9, 12.6, 3, 0, 2 * Math.PI),
      S.fill());
    let tb = (e, t, a = A) => {
        (a.save(),
          a.translate(
            e.x + (t ? 4 * Math.sin(0.02 * e.y + 1.4 * eZ) : 0),
            e.y + 3 * !!t,
          ),
          a.rotate(e.angle),
          t && (a.scale(1.03, 1.03), (a.globalAlpha = 0.8)));
        let l = Math.min(window.devicePixelRatio || 1, 2);
        a.drawImage(
          e.art,
          -e.w / 2 - e.pad,
          -e.h / 2 - e.pad,
          e.art.width / l,
          e.art.height / l,
        );
        let r = eM * (1 - e.light) * 0.14;
        (r > 0.01 &&
          ((a.globalAlpha *= r),
          a.drawImage(
            e.dark,
            -e.w / 2 - e.pad,
            -e.h / 2 - e.pad,
            e.dark.width / l,
            e.dark.height / l,
          )),
          a.restore());
      },
      tv = null,
      tw = () => {
        let e = `${ec}x${ef}`;
        return (tv?.key !== e && (tv = { key: e, value: tT() }), tv.value);
      },
      tT = (e = 1) => {
        // Place the light source beyond the page edge, with no fade-in cap.
        let t = -(0.2 * sceneHeight),
          a = (sceneInset + 0.55 * sceneHeight),
          l = 0.67 * ec,
          r = (ec * 0.49 - l) / (a - 20 - t),
          o = (e) => l + (e - t) * r,
          n = Math.max(22, 0.045 * ec) * e,
          i = Math.max(135, 0.27 * ec) * e,
          h = (e) => {
            let l = { x: o(t) + e * n, y: t },
              r = { x: o(a) + e * i, y: a },
              h = (r.x - l.x) / (r.y - l.y),
              s = Math.tan(Math.asin(Math.sin(Math.atan(h)) / 1.33));
            return {
              from: l,
              hit: r,
              slope: h,
              bend: s,
              at: (e) => (e < a ? l.x + (e - t) * h : r.x + (e - a) * s),
            };
          },
          s = Math.atan(-r);
        return {
          top: t,
          left: h(-1),
          right: h(1),
          tilt: s,
          under: Math.asin(Math.sin(s) / 1.33),
        };
      },
      tk = (e, t) => {
        let { left: a, right: l } = tw(),
          r = a.at(t);
        return d(1 - Math.abs(((e - r) / (l.at(t) - r || 1)) * 2 - 1), 0, 1);
      },
      tP = {
        air: document.createElement("canvas"),
        water: document.createElement("canvas"),
        key: "",
      },
      tS = "",
      tC = () => {
        let e = (1 - ey) * ej * 1.8;
        for (let t of (A.save(),
        A.translate(0, e),
        (A.globalAlpha = ey),
        A.drawImage(eF, 0, 0, ec, ef),
        eM > 0 &&
          ((A.globalCompositeOperation = "lighter"),
          (A.globalAlpha = eM * ey),
          A.drawImage(eW, 0, 0, ec, ef),
          (A.globalCompositeOperation = "source-over")),
        (A.globalAlpha = ey),
        ts))
          void t;
        for (let e of (A.restore(), (A.globalAlpha = ey), ek)) e.back || tu(e);
        A.globalAlpha = 1;
      },
      t$ = (e, t, a) => {
        let l = e[1].speed,
          r = Math.exp(-16 * a),
          o = t;
        for (let t of e) {
          let e = t.at - o,
            l = t.speed + 16 * e;
          ((t.at = o + (e + l * a) * r),
            (t.speed = (l - 16 * (e + l * a)) * r),
            (o = t.at));
        }
        return (e[1].speed - l) / 60;
      },
      tA = (e, t) => Math.sign(e) * Math.max(0, Math.abs(e) - t),
      tI = (e, t) => d(tA(0.18 * e, 0.025), -t, t),
      tO = 0,
      tz = (e) => {
        if (paused && eZ > 5 && e > repaintUntil) {
          eH = e;
          eQ = requestAnimationFrame(tz);
          return;
        }
        let t = Math.min(100, e - eH);
        (((e) => {
          if (!eJ) return;
          let t = window.screenX,
            a = window.screenY,
            l = Math.abs(t - E.x) + Math.abs(a - E.y) > 400;
          if (((E.x = t), (E.y = a), e > 250 || l)) {
            ((q = { x: R(t), y: R(a) }), (E.ax = 0), (E.ay = 0));
            return;
          }
          let r = Math.max(0.5, e / (1e3 / 60)),
            o = t$(q.x, t, e / 1e3),
            n = t$(q.y, a, e / 1e3);
          ((E.ax = o / r), (E.ay = n / r), (L.x += o), (L.y += n));
        })(e - eH),
          (eH = e),
          (eK += t / 1e3));
        let a = 0;
        for (; eK >= 1 / 60 - 0.002 && a < 3; )
          (tr(), (eZ += 1 / 60), (eK -= 1 / 60), (a += 1));
        if ((3 === a && (eK = Math.min(eK, 1 / 60)), a)) {
          let t;
          ((() => {
            let e;
            ep = Math.min(1, ep + 1 / 60 / 1.9);
            let t = (e, t) => {
              let a = d((eu - e) / (t - e), 0, 1);
              return a * a * (3 - 2 * a);
            };
            for (let e of ((ey = t(0.02, 0.55)),
            (ex = 0.15 + 0.85 * t(0.15, 0.95)),
            (eb = t(0.5, 1)),
            (eM = ep * ep * (3 - 2 * ep)),
            (() => {
              let { ys: e } = O.frame;
              tp = ef;
              for (let t = 0; t < e.length; t++) tp = Math.min(tp, e[t]);
              ((tp = Math.max(0, tp - 4)),
                (tM = Math.min(1, O.frame.spray.length / 4 / 260)));
            })(),
            ev)) {
              let t = [
                  [0, 0],
                  [-0.32, 0],
                  [0.32, 0],
                  [0, -0.32],
                  [0, 0.32],
                ],
                a =
                  t.reduce(
                    (t, [a, l]) => t + tk(e.x + a * e.w, e.y + l * e.h),
                    0,
                  ) / t.length;
              e.light += (Math.min(1, 1.6 * a) - e.light) * 0.12;
            }
            (A.setTransform(ed, 0, 0, ed, 0, 0),
              (A.globalCompositeOperation = "source-over"),
              (A.fillStyle = `rgb(${V})`),
              A.fillRect(0, 0, ec, ef));
            let a = tx(new Path2D()),
              l = ((e = new Path2D()).rect(0, 0, ec, ef), tx(e));
            for (let e of ((() => {
              let e = `${ec}x${ef}@${ej}@${ed}`;
              if (tS === e) return;
              ((tS = e), (F = new Path2D()).moveTo(0, -40), F.lineTo(ec, -40));
              for (let e = ec; e >= 0; e -= 4) F.lineTo(e, eX(e) + 2);
              for (let e of (F.lineTo(0, eX(0) + 2), F.closePath(), [eF, eW]))
                ((e.width = $.width), (e.height = $.height));
              let t = eF.getContext("2d");
              t.setTransform(ed, 0, 0, ed, 0, 0);
              let a = new Path2D();
              a.moveTo(0, ef);
              for (let e = 0; e <= ec + 4; e += 4)
                a.lineTo(Math.min(e, ec), eX(Math.min(e, ec)));
              (a.lineTo(ec, ef), a.closePath());
              let l = ef - 1.5 * ej,
                r = (e, t) => e$(eC(e, eS, 0.05), eV, t),
                o = t.createLinearGradient(0, l, 0, ef);
              (o.addColorStop(0, `rgb(${r(eL, 0.36)})`),
                o.addColorStop(0.45, `rgb(${r(eC(eL, eB, 0.5), 0.5)})`),
                o.addColorStop(1, `rgb(${r(eB, 0.62)})`),
                (t.fillStyle = o),
                t.fill(a),
                t.save(),
                t.clip(a));
              let n = t.getImageData(
                0,
                Math.floor(l * ed),
                eF.width,
                eF.height - Math.floor(l * ed),
              );
              for (let e = 0; e < n.data.length; e += 4) {
                if (!n.data[e + 3]) continue;
                let t =
                  (Math.random() - 0.5) * 26 +
                  34 * (0.012 > Math.random()) -
                  30 * (0.02 > Math.random());
                ((n.data[e] = d(n.data[e] + t, 0, 255)),
                  (n.data[e + 1] = d(n.data[e + 1] + 0.9 * t, 0, 255)),
                  (n.data[e + 2] = d(n.data[e + 2] + 0.7 * t, 0, 255)));
              }
              t.putImageData(n, 0, Math.floor(l * ed));
              for (let e = 0; e < Math.round(ec / 26); e++) {
                let e = s(0, ec),
                  a = eX(e) + s(4, ej),
                  l = s(1.5, 4.5),
                  o = e$(
                    r(0.5 > Math.random() ? eB : [120, 118, 110], 0.45)
                      .split(", ")
                      .map(Number),
                    [0, 0, 0],
                    s(0, 0.3),
                  );
                ((t.fillStyle = `rgb(${o})`),
                  t.beginPath(),
                  t.ellipse(
                    e,
                    a,
                    l * s(1, 1.6),
                    l,
                    s(-0.4, 0.4),
                    0,
                    2 * Math.PI,
                  ),
                  t.fill(),
                  (t.fillStyle = `rgba(${r([255, 245, 225], 0.4)}, 0.35)`),
                  t.beginPath(),
                  t.ellipse(
                    e - 0.3 * l,
                    a - 0.4 * l,
                    0.45 * l,
                    0.25 * l,
                    0,
                    0,
                    2 * Math.PI,
                  ),
                  t.fill());
              }
              for (let e = 0; e < Math.round(ec / 260); e++) {
                let e = s(0, ec),
                  a = eX(e) + s(6, 0.8 * ej),
                  l = s(4, 7);
                (t.save(),
                  t.translate(e, a),
                  t.rotate(s(-0.6, 0.6)),
                  (t.fillStyle = `rgba(${r([240, 225, 200], 0.38)}, 0.85)`),
                  t.beginPath(),
                  t.moveTo(0, 0.4 * l),
                  t.arc(0, 0.4 * l, l, 1.15 * Math.PI, 1.85 * Math.PI),
                  t.closePath(),
                  t.fill(),
                  (t.strokeStyle = `rgba(${r(eB, 0.4)}, 0.6)`),
                  (t.lineWidth = 0.6));
                for (let e = -2; e <= 2; e++)
                  (t.beginPath(),
                    t.moveTo(0, 0.4 * l),
                    t.lineTo(
                      Math.sin(0.28 * e) * l,
                      0.4 * l - Math.cos(0.28 * e) * l,
                    ),
                    t.stroke());
                t.restore();
              }
              t.restore();
              let i = new Path2D();
              for (let e = 0; e <= ec + 4; e += 4)
                (e ? i.lineTo : i.moveTo).call(
                  i,
                  Math.min(e, ec),
                  eX(Math.min(e, ec)),
                );
              ((t.strokeStyle = `rgba(${r([255, 238, 200], 0.38)}, 0.35)`),
                (t.lineWidth = 1.2),
                t.stroke(i));
              let h = eW.getContext("2d");
              (h.setTransform(ed, 0, 0, ed, 0, 0), h.save(), h.clip(a));
              let c = h.createLinearGradient(0, 0, ec, 0);
              for (let e = 0; e <= ec; e += 24)
                c.addColorStop(
                  e / ec,
                  `rgba(${eL.join(", ")}, ${(0.34 * tk(e, eX(e))).toFixed(3)})`,
                );
              ((h.fillStyle = c),
                h.fill(a),
                (h.globalCompositeOperation = "destination-in"));
              let f = h.createLinearGradient(0, ef - 1.6 * ej, 0, ef);
              (f.addColorStop(0, "rgba(0, 0, 0, 1)"),
                f.addColorStop(1, "rgba(0, 0, 0, 0.15)"),
                (h.fillStyle = f),
                h.fillRect(0, 0, ec, ef),
                (h.globalCompositeOperation = "source-over"),
                h.restore());
            })(),
            A.save(),
            A.clip(l, "evenodd"),
            A.drawImage(el, 0, 0, ec, ef),
            (A.globalAlpha = ey),
            ek))
              e.back && tu(e);
            for (let e of ((A.globalAlpha = 1), tC(), ev)) tb(e, !1);
            (A.restore(), A.save(), A.clip(a, "evenodd"));
            let r = Math.max(0, eg - 0.4 * sceneHeight);
            for (let e = r; e < ef; e += 12) {
              let t = 2.5 * Math.sin(0.035 * e + 1.3 * eZ);
              A.drawImage(el, 0, e * ed, el.width, 12 * ed, t, e, ec, 12);
            }
            for (let e of ((A.globalAlpha = ey), ek)) e.back && tu(e);
            for (let e of ((A.globalAlpha = eb), tn))
              e.depth > 0.5 && tg(e, 0.4);
            for (let e of ((A.globalAlpha = 1), eY)) {
              let t = ef - eg,
                a = eg + ((e.v * t + eZ * e.sink) % t),
                l =
                  (((e.u * ec + 24 * Math.sin(0.25 * eZ + e.seed) + 2 * eZ) %
                    ec) +
                    ec) %
                  ec;
              ((A.fillStyle = `rgba(${J}, ${e.alpha})`),
                A.fillRect(l, a, e.size, e.size));
            }
            let o = em - 30,
              n = A.createLinearGradient(0, o, 0, ef),
              h = A.createLinearGradient(0, o, 0, ef);
            for (let e = 0; e <= 12; e++) {
              let t = e / 12,
                a = t * t * (3 - 2 * t);
              (n.addColorStop(t, `rgba(${_}, ${(0.1 + 0.86 * a).toFixed(3)})`),
                h.addColorStop(
                  t,
                  `rgba(${U}, ${(0.2 * Math.pow(1 - t, 2.2)).toFixed(3)})`,
                ));
            }
            for (let e of ((A.fillStyle = n),
            A.fillRect(0, tp, ec, ef - tp),
            (A.globalCompositeOperation = "lighter"),
            (A.fillStyle = h),
            A.fillRect(0, tp, ec, ef - tp),
            (A.globalCompositeOperation = "source-over"),
            (A.globalAlpha = eb),
            tn))
              e.depth <= 0.5 && tg(e, 0.3 + 0.3 * e.depth);
            ((A.globalAlpha = 1), tC());
            let c = { left: ec, top: ef, right: 0, bottom: 0 },
              f = ev.filter((e) => {
                let t = 1.05 * Math.hypot(e.w / 2 + e.pad, e.h / 2 + e.pad) + 8;
                return (
                  !(e.y + t < tp) &&
                  ((c.left = Math.min(c.left, e.x - t)),
                  (c.top = Math.min(c.top, e.y - t)),
                  (c.right = Math.max(c.right, e.x + t)),
                  (c.bottom = Math.max(c.bottom, e.y + t)),
                  !0)
                );
              }),
              g = Math.max(0, Math.floor(c.left * ed)),
              m = Math.max(0, Math.floor(Math.max(c.top, tp) * ed)),
              u = Math.min(er.width, Math.ceil(c.right * ed)) - g,
              p = Math.min(er.height, Math.ceil(c.bottom * ed)) - m;
            if (f.length && u > 0 && p > 0) {
              for (let e of (es.setTransform(1, 0, 0, 1, 0, 0),
              (es.globalCompositeOperation = "source-over"),
              es.clearRect(g, m, u, p),
              es.setTransform(ed, 0, 0, ed, 0, 0),
              f))
                tb(e, !0, es);
              ((es.globalAlpha = 1),
                (es.globalCompositeOperation = "source-atop"),
                (es.fillStyle = n),
                es.fillRect(g / ed, m / ed, u / ed, p / ed),
                (es.fillStyle = h),
                es.fillRect(g / ed, m / ed, u / ed, p / ed),
                A.drawImage(er, g, m, u, p, g / ed, m / ed, u / ed, p / ed));
            }
            A.globalCompositeOperation = "lighter";
            let M = tx(new Path2D()),
              { tops: y, h: x } = O.frame,
              b = (e, t) => {
                let a = A.createLinearGradient(0, 0, ec, 0);
                for (let l = 0; l < y.length; l += 2) {
                  let r = (l + 0.5) * x,
                    o = 0.5 * d((em - y[l]) / 16, 0, 1) + (B[l] ?? 0) * 0.6,
                    n = 0.45 + 0.55 * tk(r, em) * eM;
                  a.addColorStop(
                    d(r / ec, 0, 1),
                    `rgba(${J}, ${(e + o * t * n).toFixed(3)})`,
                  );
                }
                return a;
              };
            for (let [e, t, a] of (A.save(),
            A.clip(F),
            (A.lineJoin = "round"),
            [
              [34, 0, 0.09],
              [16, 0.045, 0.12],
              [5, 0.09, 0.22],
            ]))
              ((A.strokeStyle = b(t, a)), (A.lineWidth = e), A.stroke(M));
            for (let e of (A.restore(), ew)) {
              let t = d((e.y - eg) / (ef - eg), 0, 1),
                a = Math.min(1, 2 * e.age) * (1 - 0.6 * t),
                l = e.r * (1 + (1 - t) * 0.3),
                r =
                  1 + 0.07 * Math.sin(11 * e.age + e.seed) * Math.min(1, l / 2),
                o = (32 * l) / 30;
              ((A.globalAlpha = d(a, 0, 1)),
                A.drawImage(
                  ee,
                  e.x - o * r,
                  e.y - o / r,
                  2 * o * r,
                  (2 * o) / r,
                ));
            }
            for (let e of ((A.globalAlpha = 1),
            A.restore(),
            eM > 0 &&
              (((e, t) => {
                let { tilt: a, under: l } = tw();
                for (let [a, l] of ((() => {
                  let e = (sceneInset + 0.55 * sceneHeight),
                    t = `${Q.width}x${Q.height}@${Math.round(e)}`;
                  if (tP.key === t) return;
                  tP.key = t;
                  let { left: a, right: l } = tw(),
                    r = (0, i.rgbOf)("--color-core"),
                    o = (0, i.rgbOf)("--color-sea").map(
                      (e, t) => (e + r[t]) / 2,
                    ),
                    n = (t, n) => {
                      ((t.width = Q.width), (t.height = Q.height));
                      let i = t.getContext("2d"),
                        h = i.createImageData(Q.width, Q.height),
                        s = n ? o : r,
                        c = n ? 0.38 : 0.29;
                      for (let t = 0; t < Q.height; t++) {
                        let r = (t + 0.5) * 3,
                          o = n
                            ? a.hit.x + (r - e) * a.bend
                            : a.from.x + (r - a.from.y) * a.slope,
                          i = n
                            ? l.hit.x + (r - e) * l.bend
                            : l.from.x + (r - l.from.y) * l.slope,
                          f = n
                            ? Math.exp(-Math.max(0, r - e) / ((ef - e) * 0.8))
                            : (1 - 0.18 * d(r / e, 0, 1));
                        for (let e = 0; e < Q.width; e++) {
                          let a = (((e + 0.5) * 3 - o) / (i - o) - 0.5) / 0.68,
                            l = (t * Q.width + e) * 4;
                          if (Math.abs(a) >= 1) continue;
                          let r = Math.pow(Math.cos((a * Math.PI) / 2), 2.2);
                          ((h.data[l] = s[0]),
                            (h.data[l + 1] = s[1]),
                            (h.data[l + 2] = s[2]),
                            (h.data[l + 3] = d(
                              c * r * f * 255 + Math.random() - 0.5,
                              0,
                              255,
                            )));
                        }
                      }
                      i.putImageData(h, 0, 0);
                    };
                  (n(tP.air, !1), n(tP.water, !0));
                })(),
                H.setTransform(
                  0.3333333333333333,
                  0,
                  0,
                  0.3333333333333333,
                  0,
                  0,
                ),
                (H.globalCompositeOperation = "source-over"),
                H.clearRect(0, 0, ec, ef),
                [
                  [e, tP.air],
                  [t, tP.water],
                ])) {
                  let e = H.createPattern(l, "no-repeat");
                  e &&
                    (e.setTransform(new DOMMatrix().scale(3)),
                    (H.fillStyle = e),
                    H.fill(a, "evenodd"));
                }
                H.globalCompositeOperation = "destination-out";
                let r = Math.min(window.devicePixelRatio || 1, 2);
                for (let e of ev) {
                  let t = a + (l - a) * e.shade,
                    o = Math.cos(e.angle) / 3,
                    n = Math.sin(e.angle) / 3;
                  for (let a = 1; a <= 28; a++)
                    ((H.globalAlpha = 0.15 * (1 - a / 31)),
                      H.setTransform(
                        o,
                        n,
                        -n,
                        o,
                        (e.x - 8 * Math.sin(t) * a) / 3,
                        (e.y + 8 * Math.cos(t) * a) / 3,
                      ),
                      H.drawImage(
                        e.ghost,
                        -e.w / 2 - e.pad,
                        -e.h / 2 - e.pad,
                        e.art.width / r,
                        e.art.height / r,
                      ));
                }
                (H.setTransform(
                  0.3333333333333333,
                  0,
                  0,
                  0.3333333333333333,
                  0,
                  0,
                ),
                  (H.globalAlpha = 1),
                  (H.globalCompositeOperation = "source-over"),
                  Z.clearRect(0, 0, K.width, K.height),
                  (Z.filter = "blur(3.33px)"),
                  Z.drawImage(Q, 0, 0),
                  (Z.filter = "none"));
              })(l, a),
              (A.globalCompositeOperation = "lighter"),
              (A.globalAlpha = eM),
              A.drawImage(K, 0, 0, ec, ef),
              (A.globalAlpha = 1)),
            et)) {
              let t = ef * e.v,
                a =
                  (e.u * ec +
                    eZ * (t < eg ? 6 : 2.5) +
                    12 * Math.sin(0.4 * eZ + e.seed)) %
                  ec,
                l = tk(a, t) * eM;
              if (l <= 0.05) continue;
              let r = 0.5 + 0.5 * Math.sin(1.7 * eZ + 3 * e.seed);
              ((A.fillStyle = `rgba(${t < eg ? N : J}, ${(l * r * 0.55).toFixed(3)})`),
                A.beginPath(),
                A.arc(a, t, e.size, 0, 2 * Math.PI),
                A.fill());
            }
            (eh &&
              (eh.setTransform(new DOMMatrix().scale(1 / ed)),
              (A.globalCompositeOperation = "overlay"),
              (A.globalAlpha = 0.13 * ey),
              (A.fillStyle = eh),
              A.fill(a, "evenodd"),
              (A.globalAlpha = 1),
              (A.globalCompositeOperation = "lighter")),
              A.save(),
              A.clip(F),
              (A.strokeStyle = `rgba(${J}, 0.3)`),
              (A.lineWidth = 3),
              A.stroke(M),
              (A.strokeStyle = `rgba(${N}, 0.55)`),
              (A.lineWidth = 1.1),
              A.stroke(M),
              (A.lineCap = "round"));
            let v = [new Path2D(), new Path2D(), new Path2D(), new Path2D()],
              w = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
            A.fillStyle = `rgba(${N}, 0.4)`;
            let { xs: T, ys: k, starts: P } = O.frame;
            for (let e = 0; e < P.length - 1; e++) {
              let t = P[e],
                a = P[e + 1];
              for (let e = t; e < a; e++) {
                let l = e + 1 < a ? e + 1 : t,
                  r = T[e],
                  o = k[e] - 0.5,
                  n = T[l],
                  i = k[l] - 0.5,
                  h = n - r;
                if (h <= 0.3) continue;
                let s = d((-(((i - o) / h) * 16) - 1.2) / 5, 0, 1);
                if (s > 0) {
                  let e = v[Math.min(3, Math.floor(4 * s))];
                  (e.moveTo(r, o), e.lineTo(n, i));
                }
                let c = d(Math.round(r / x - 0.5), 0, B.length - 1),
                  f = B[c] ?? 0;
                if (f > 0.04) {
                  let e = w[Math.min(3, Math.floor(4 * f))];
                  (e.moveTo(r, o), e.lineTo(n, i));
                  for (let e = 0; e < 2; e++) {
                    let t =
                        43758.5453 *
                        Math.sin(12.9898 * c + 78.233 * e + Math.round(r)),
                      a = t - Math.floor(t);
                    if (a > f) continue;
                    let l = 7.31 * t - Math.floor(7.31 * t);
                    A.fillRect(
                      r + (a - 0.5) * 14 + 1.5 * Math.sin(0.8 * eZ + e + c),
                      o + 2 + 12 * l * f,
                      1.3,
                      1.3,
                    );
                  }
                }
              }
            }
            (v.forEach((e, t) => {
              ((A.strokeStyle = `rgba(${N}, ${(((t + 0.5) / 4) * 0.9).toFixed(3)})`),
                (A.lineWidth = 1.6),
                A.stroke(e));
            }),
              w.forEach((e, t) => {
                let a = (t + 0.5) / 4;
                ((A.strokeStyle = `rgba(${N}, ${(0.5 * a).toFixed(3)})`),
                  (A.lineWidth = 1.8 + 3 * a),
                  A.stroke(e));
              }),
              A.restore());
            let S = new Path2D(),
              C = new Path2D();
            for (let e of eN) {
              let t = e.r < 1.6 ? S : C;
              (t.moveTo(e.x, e.y),
                t.lineTo(e.x - 0.8 * e.vx, e.y - 0.8 * e.vy));
            }
            let { spray: z } = O.frame;
            for (let e = 0; e < z.length; e += 4) {
              let t = e % 8 ? S : C,
                a = z[e],
                l = z[e + 1],
                r = (z[e + 2] / 60) * 0.8,
                o = (z[e + 3] / 60) * 0.8,
                n = Math.min(1, 6 / (Math.hypot(r, o) || 1));
              (t.moveTo(a, l), t.lineTo(a - r * n, l - o * n + 0.01));
            }
            ((A.strokeStyle = `rgba(${N}, 0.6)`),
              (A.lineWidth = 1.6),
              A.stroke(S),
              (A.lineWidth = 2.8),
              A.stroke(C),
              (A.globalCompositeOperation = "source-over"));
            let { speed: E, balance: R } = O.frame;
            ((ty = eZ < 4 ? E : ty + (E - ty) * (E < ty ? 0.02 : 0.003)),
              I.stir(
                d((E - 1.4 * ty - 0.15) / 1.4, 0, 1),
                d(0.6 * tM + eN.length / 140, 0, 1),
                R,
              ));
          })(),
            (t = e - tO),
            (tO = e),
            eZ < 2.5 ||
              t > 250 ||
              e0 <= 0.66 ||
              ((e1.frames += 1),
              (e1.time += t),
              e1.frames < 90 ||
                (e1.time / e1.frames > 24 &&
                  ((e0 = Math.max(0.65, e0 - 0.175)), (tP.key = ""), e8()),
                (e1.frames = 0),
                (e1.time = 0))));
        }
        eQ = requestAnimationFrame(tz);
      },
      tE = (e) => {
        let t = $.getBoundingClientRect();
        return { x: e.clientX - t.left, y: e.clientY - t.top };
      },
      tR = (e, t) =>
        [...ev].reverse().find((a) => {
          let l = e - a.x,
            r = t - a.y,
            o = Math.cos(-a.angle),
            n = Math.sin(-a.angle);
          return (
            Math.abs(l * o - r * n) < a.w / 2 + 8 &&
            Math.abs(l * n + r * o) < a.h / 2 + 8
          );
        }),
      tq = (e) => {
        let { x: t, y: a } = tE(e);

        let l = tR(t, a);
        if (!l) {
          a > e2(t) - 20 && O.nudge(t, a, 48, 0, 700);
          return;
        }
        ($.setPointerCapture(e.pointerId),
          (e_ = {
            digit: l,
            dx: t - l.x,
            dy: a - l.y,
            px: t,
            py: a,
            vx: 0,
            vy: 0,
          }),
          (l.wet = 0),
          ($.style.cursor = "grabbing"));
      },
      tD = (e) => {
        let { x: t, y: a } = tE(e),
          l = eU.x < -900;
        ((eU.vx = l ? 0 : t - eU.x),
          (eU.vy = l ? 0 : a - eU.y),
          (eU.x = t),
          (eU.y = a),
          e_ || ($.style.cursor = tR(t, a) ? "grab" : "default"));
      },
      tL = () => {
        e_ &&
          ((e_.digit.vx = d(e_.digit.vx, -30, 30)),
          (e_.digit.vy = d(e_.digit.vy, -30, 30)),
          (e_.digit.spin = d(0.003 * e_.digit.vx, -0.06, 0.06)),
          (e_.digit.wet = 0),
          (e_ = null),
          ($.style.cursor = "grab"));
      },
      tB = () => (window.screen.orientation?.angle ?? 0) % 180 == 0,
      tF = (e) => {
        let t = tB() ? (e.gamma ?? 0) : 0,
          a = 3 > Math.abs(t) ? 0 : t - 3 * Math.sign(t);
        G += (d((a * Math.PI) / 180, -0.6, 0.6) - G) * 0.15;
      },
      tW = (e) => {
        let t = e.acceleration;
        if (!t || !tB()) return;
        let a = t.x ?? 0,
          l = t.y ?? 0;
        ((D.x += ((tA(a, 0.4) / 9.81) * 0.8 - D.x) * 0.3),
          (D.y += ((-tA(l, 0.4) / 9.81) * 0.8 - D.y) * 0.3));
        let r = e.interval > 1 ? e.interval / 1e3 : e.interval || 1 / 60;
        ((L.x += tA(a, 1) * d(r, 0.005, 0.05) * 40),
          (L.y -= tA(l, 1) * d(r, 0.005, 0.05) * 40));
      };
    e8();
    const keyboardWave = (event) => {
      if (["ArrowLeft", "ArrowRight", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        if (!paused)
          O.nudge(
            ec *
              (event.key === "ArrowLeft"
                ? 0.3
                : event.key === "ArrowRight"
                  ? 0.75
                  : 0.55),
            em,
            100,
            event.key === "ArrowLeft" ? -800 : 800,
            1400,
          );
      }
    };
    $.addEventListener("keydown", keyboardWave);
    let tj = new ResizeObserver(e8);
    (tj.observe($),
      $.addEventListener("pointerdown", tq),
      window.addEventListener("pointermove", tD),
      window.addEventListener("pointerup", tL),
      window.addEventListener("deviceorientation", tF),
      window.addEventListener("devicemotion", tW),
      $.addEventListener(
        "touchstart",
        () => {
          for (let [e, t, a] of [
            [DeviceOrientationEvent, "deviceorientation", tF],
            [DeviceMotionEvent, "devicemotion", tW],
          ])
            e.requestPermission &&
              e
                .requestPermission()
                .then((e) => "granted" === e && window.addEventListener(t, a))
                .catch(() => {});
        },
        { once: !0 },
      ));
    let tG = () => I.pause(document.hidden);
    return (
      document.addEventListener("visibilitychange", tG),
      document.fonts.ready.then(() => {
        (e6(), (eH = performance.now()), (eQ = requestAnimationFrame(tz)));
      }),
      () => {
        (cancelAnimationFrame(eQ),
          tj.disconnect(),
          $.removeEventListener("keydown", keyboardWave),
          $.removeEventListener("pointerdown", tq),
          window.removeEventListener("pointermove", tD),
          window.removeEventListener("pointerup", tL),
          window.removeEventListener("deviceorientation", tF),
          window.removeEventListener("devicemotion", tW),
          document.removeEventListener("visibilitychange", tG),
          O.close(),
          I.close(),
          (f.current = null));
      }
    );
  })();
  return {
    destroy: cleanup,
    setPaused(value) {
      paused = value;
    },
  };
}
