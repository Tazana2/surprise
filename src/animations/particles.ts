import gsap from "gsap";
import { quieto } from "./transitions";

const COLORES = ["#d9628d", "#c99a3e", "#a78bc9", "#e98aa6"];

/** Estallido de signos desde el centro de un elemento (se eliminan al terminar) */
export function estallido(origen: Element, n: number, signos: string[]) {
  if (quieto) return;
  const r = origen.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const e = document.createElement("span");
    e.className = "chispa";
    e.textContent = signos[i % signos.length];
    e.style.cssText = `left:${r.x + r.width / 2}px;top:${r.y + r.height / 2}px;color:${COLORES[i % 4]};font-size:${14 + Math.random() * 20}px`;
    document.body.append(e);
    const g = Math.random() * Math.PI * 2, d = 70 + Math.random() * 170;
    gsap.fromTo(e, { xPercent: -50, yPercent: -50, scale: .2 },
      { x: Math.cos(g) * d, y: Math.sin(g) * d - 50, rotation: Math.random() * 180 - 90, scale: 1.2,
        opacity: 0, duration: 1.4 + Math.random() * .6, ease: "power2.out", onComplete: () => e.remove() });
  }
}
