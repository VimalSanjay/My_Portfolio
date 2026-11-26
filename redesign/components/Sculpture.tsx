"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useMotion } from "./Motion";
const Scene = dynamic(() => import("./ThreeScene"), { ssr: false });
export function Sculpture() {
  const root = useRef<HTMLDivElement>(null),
    [visible, setVisible] = useState(false),
    [supported, setSupported] = useState(false),
    { paused } = useMotion();
  useEffect(() => {
    const host = root.current;
    if (!host) return;
    let checked = false;
    const ob = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting && !checked) {
          checked = true;
          const canvas = document.createElement("canvas");
          const gl = canvas.getContext("webgl2", {
            failIfMajorPerformanceCaveat: true,
          });
          if (gl) {
            setSupported(true);
            gl.getExtension("WEBGL_lose_context")?.loseContext();
          }
        }
      },
      { rootMargin: "80px" },
    );
    ob.observe(host);
    return () => ob.disconnect();
  }, []);
  return (
    <div
      ref={root}
      className="sculpture"
      role="img"
      aria-label="Three interlocking blue, violet and teal rings"
    >
      {visible && supported && !paused ? (
        <Scene />
      ) : (
        <svg viewBox="0 0 420 280" aria-hidden="true">
          {["#2454ff", "#8254ef", "#00b5a5"].map((c, i) => (
            <ellipse
              key={c}
              cx="210"
              cy="140"
              rx="123"
              ry="56"
              transform={"rotate(" + (i * 60 - 25) + " 210 140)"}
              fill="none"
              stroke={c}
              strokeWidth="6"
            />
          ))}
        </svg>
      )}
    </div>
  );
}
