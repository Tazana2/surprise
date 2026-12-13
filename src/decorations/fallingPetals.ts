import { quieto } from "../animations/transitions";

/** Un solo canvas para pétalos que caen, corazones que suben y destellos */
export function iniciarPetalos() {
  const lienzo = document.getElementById("petalos") as HTMLCanvasElement;
  const ctx = lienzo.getContext("2d")!;
  if (quieto) return;
  let W = 0, H = 0, antes = 0;
  const ajustar = () => {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    lienzo.width = W * d; lienzo.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  addEventListener("resize", ajustar);
  ajustar();

  const total = W < 600 ? 34 : 60;
  const cosas = Array.from({ length: total }, (_, i) => {
    const tipo = i % 5 < 2 ? "petalo" : i % 5 === 2 ? "corazon" : "destello";
    return { tipo, x: Math.random(), y: Math.random(), z: .4 + Math.random() * .6, f: Math.random() * 7 };
  });

  const pintar = (t: number) => {
    requestAnimationFrame(pintar);
    const dt = Math.min(.05, (t - antes) / 1000);
    antes = t;
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center";
    for (const c of cosas) {
      if (c.tipo === "petalo") c.y += dt * .06 * c.z;
      if (c.tipo === "corazon") c.y -= dt * .03 * c.z;
      c.y = (c.y + 1.1) % 1.1;
      const x = c.x * W + Math.sin(t / 1400 + c.f) * 22 * c.z, y = (c.y - .05) * H;
      ctx.save();
      ctx.translate(x, y);
      if (c.tipo === "petalo") {
        ctx.rotate(Math.sin(t / 900 + c.f) + c.f);
        ctx.fillStyle = `rgba(236,140,170,${.6 * c.z})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, 8 * c.z, 4.5 * c.z, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const brilla = c.tipo === "destello";
        ctx.globalAlpha = brilla ? Math.max(0, Math.sin(t / 700 + c.f * 3)) * .9 : .4 * c.z;
        ctx.fillStyle = brilla ? (c.f > 3.5 ? "#c9962f" : "#e0709a") : "#d9628d";
        ctx.font = `${(brilla ? 16 : 20) * c.z}px serif`;
        ctx.fillText(brilla ? "✦" : "♥", 0, 0);
      }
      ctx.restore();
    }
  };
  requestAnimationFrame(pintar);
}
