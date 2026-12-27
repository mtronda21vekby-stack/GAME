import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import "./access.css";

// Geometry and colours from the BLACKCROWN Access Lab. This field receives
// a verdict from the login flow, never from a local password-strength test.
export const pullTime = 260;
export const flightTime = (index: number) => 700 + 16 * index;
export const shotSize = (length: number) => Math.min(24, Math.max(0, length));
const string = (depth: number) => `M 2 51 Q 160 ${51 + depth} 318 51`;
const ease = (p: number) => 1 - (1 - Math.min(1, Math.max(0, p))) ** 3;
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

export function recoil(depth: number, ms: number) {
  if (ms < pullTime) return mix(depth, 40, ease(ms / pullTime));
  if (ms < pullTime + 190) return mix(40, -11, ease((ms - pullTime) / 190));
  return mix(-11, 0, ease((ms - pullTime - 190) / 320));
}

// Sample the original quadratic, then curl it into a circle. Compensate
// for the fluid SVG width so the ring stays round at every phone size.
export function ringPath(depth: number, progress: number, width: number) {
  const p = progress * progress * (3 - 2 * progress);
  const rx = (31 * 320) / Math.max(1, width);
  let d = "";
  for (let i = 0; i <= 48; i++) {
    const u = i / 48;
    const a = Math.PI / 2 + u * 2 * Math.PI;
    const x = mix(2 + 316 * u, 160 + rx * Math.cos(a), p);
    const y = mix(51 + 2 * depth * u * (1 - u), 34 + 31 * Math.sin(a), p);
    d += `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d;
}

function still() {
  return (
    document.hidden ||
    document.documentElement.dataset.reducedMotion === "1" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export type AccessMotion = {
  reset: () => void;
  reject: (length: number) => void;
  accept: () => Promise<void>;
};

type Props = { busy: boolean; error: string; clearError: () => void };

export const AccessField = forwardRef<AccessMotion, Props>(function AccessField(
  { busy, error, clearError },
  ref,
) {
  const path = useRef<SVGPathElement>(null);
  const check = useRef<SVGSVGElement>(null);
  const depth = useRef(0);
  const frame = useRef(0);
  const [phase, setPhase] = useState<"idle" | "rejected" | "passed">("idle");
  const [dots, setDots] = useState(0);
  const finish = useRef<(() => void) | null>(null);

  function draw(value: number) {
    depth.current = value;
    path.current?.setAttribute("d", string(value));
  }

  function play(duration: number, render: (ms: number) => void) {
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const tick = () => {
      const elapsed = still() ? duration : Math.min(duration, performance.now() - start);
      render(elapsed);
      if (elapsed < duration) frame.current = requestAnimationFrame(tick);
    };
    tick();
  }

  useEffect(() => {
    // A suspended animation must never keep an accepted session waiting.
    const end = () => {
      cancelAnimationFrame(frame.current);
      finish.current?.();
    };
    const hide = () => {
      if (!document.hidden) return;
      end();
      setDots(0);
      draw(0);
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      end();
    };
  }, []);

  useImperativeHandle(ref, () => ({
    reset() {
      cancelAnimationFrame(frame.current);
      draw(0);
      setDots(0);
      setPhase("idle");
    },
    reject(length) {
      const from = depth.current;
      setPhase("rejected");
      setDots(still() ? 0 : shotSize(length));
      play(pullTime + 510, (ms) => draw(recoil(from, ms)));
    },
    accept() {
      if (still()) return Promise.resolve();
      const from = depth.current;
      const width = path.current?.ownerSVGElement?.clientWidth || 320;
      setDots(0);
      setPhase("passed");
      return new Promise<void>((resolve) => {
        const complete = () => {
          window.clearTimeout(timeout);
          finish.current = null;
          resolve();
        };
        // Draw the ring and check on one clock. Hold the finished frame
        // briefly even if rendering fell behind. Cap the wait if rAF stalls.
        let timeout = window.setTimeout(complete, 2200);
        let closed = false;
        finish.current = complete;
        play(745, (ms) => {
          if (!closed) {
            const p = Math.min(1, ms / 520);
            closed = p === 1;
            path.current?.setAttribute("d", ringPath(from, p, width) + (closed ? "Z" : ""));
          }
          if (ms >= 455 && check.current) {
            const stroke = ease((ms - 455) / 290);
            check.current.style.opacity = String(stroke);
            check.current.style.strokeDashoffset = String(1 - stroke);
          }
          if (ms === 745) {
            window.clearTimeout(timeout);
            timeout = window.setTimeout(complete, 175);
          }
        });
      });
    },
  }));

  return (
    <div className="bc-sling" data-phase={phase}>
      <label htmlFor="bc-login-password">Пароль администратора</label>
      <div className="bc-sling-field">
        <input
          id="bc-login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          autoCapitalize="none"
          autoCorrect="off"
          enterKeyHint="go"
          spellCheck={false}
          readOnly={busy}
          aria-invalid={phase === "rejected" || undefined}
          aria-describedby={error ? "bc-login-error" : undefined}
          onInput={(e) => {
            if (busy) return;
            if (error) clearError();
            setPhase("idle");
            setDots(0);
            const from = depth.current;
            const length = e.currentTarget.value.length;
            const target = length ? Math.min(29, 6 + length * 2) : 0;
            play(240, (ms) => {
              const pulse = target ? 4 * Math.sin((Math.PI * ms) / 240) : 0;
              draw(mix(from, target, ease(ms / 240)) + pulse);
            });
          }}
        />
        <svg className="bc-sling-svg" viewBox="0 0 320 80" preserveAspectRatio="none" aria-hidden="true">
          <path ref={path} className="bc-sling-string" d={string(0)} />
        </svg>
        <svg ref={check} className="bc-sling-check" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M5 16.5 12.5 24 27 8" pathLength="1" />
        </svg>
        {dots > 0 && (
          <span className="bc-sling-shots" aria-hidden="true">
            {Array.from({ length: dots }, (_, i) => (
              <i
                key={i}
                className="bc-sling-particle"
                style={
                  {
                    "--i": i,
                    "--sway": `${-63 - ((i * 19) % 53) - i * 2}px`,
                    "--lift": `${-112 - ((i * 67) % 103)}px`,
                    "--travel": `${flightTime(i)}ms`,
                    "--pull": `${pullTime}ms`,
                  } as React.CSSProperties
                }
                onAnimationEnd={(event) => {
                  if (i === dots - 1 && event.animationName === "bc-sling-fly") setDots(0);
                }}
              />
            ))}
          </span>
        )}
      </div>
      <div className="bc-sling-note">
        {error && (
          <p id="bc-login-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
});
