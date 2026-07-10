"use client";
import { useEffect, useRef } from "react";

// Falling glyph rain, drawn on a full-viewport canvas behind the UI.
// Reads --neon from CSS so it follows the light/dark theme automatically.
const GLYPHS = "アカサタナハマヤラワ0123456789ABCDEF$#%&*+-<>/\\|=".split("");

export default function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const fontSize = 13;
    let cols = 0;
    let drops: number[] = [];
    let raf = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cols = Math.floor(canvas.width / fontSize);
      drops = new Array(cols).fill(0).map(() => Math.random() * -50);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const style = getComputedStyle(document.body);
      const neon = style.getPropertyValue("--neon").trim() || "#39ff6a";
      const dark = document.documentElement.getAttribute("data-theme") === "dark";

      ctx.fillStyle = dark ? "rgba(3,9,4,0.045)" : "rgba(238,244,238,0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = fontSize + "px var(--font-pixel), monospace";
      for (let i = 0; i < drops.length; i++) {
        const text = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const isHead = Math.random() > 0.92;
        ctx.fillStyle = isHead ? "#eafff2" : neon;
        ctx.globalAlpha = dark ? (isHead ? 0.9 : 0.65) : (isHead ? 0.32 : 0.2);
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        ctx.globalAlpha = 1;
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} className="fixed inset-0 z-0 pointer-events-none opacity-70" aria-hidden />;
}
