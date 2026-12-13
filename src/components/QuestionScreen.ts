import gsap from "gsap";
import { $, espera, irA, quieto } from "../animations/transitions";
import { estallido } from "../animations/particles";

export function iniciarPregunta(alTerminar: () => void) {
const juego = $("juego"), si = $("si"), no = $("no");
let ocupado = false;
let ultimoSalto = 0;

function huir(ev?: MouseEvent | TouchEvent | Event) {
  ev?.preventDefault();
  if (ocupado || performance.now()-ultimoSalto < 160) return;
  ultimoSalto = performance.now();
  const W = juego.clientWidth, H = juego.clientHeight, w = no.offsetWidth, h = no.offsetHeight;
  const s = si.getBoundingClientRect(), m = 40;
  let x = 12, y = 12;                              // posición de reserva
  for (let i=0; i<60; i++) {
    const a = 12+Math.random()*(W-w-24), b = 12+Math.random()*(H-h-24);
    const tapaSi = a < s.right+m && a+w > s.left-m && b < s.bottom+m && b+h > s.top-m;
    const cerca = ev && Math.hypot(a+w/2-(ev as MouseEvent).clientX, b+h/2-(ev as MouseEvent).clientY) < 140;
    if (!tapaSi && !cerca) { x = a; y = b; break; }
  }
  no.style.left = x+"px"; no.style.top = y+"px";
}
for (const tipo of ["pointerenter","pointerdown","click"]) no.addEventListener(tipo, huir);
no.addEventListener("touchstart", huir, {passive:false});
juego.addEventListener("pointermove", e => {      // huye antes de que llegue el cursor
  const r = no.getBoundingClientRect();
  if (e.pointerType==="mouse" && Math.hypot(e.clientX-r.x-r.width/2, e.clientY-r.y-r.height/2) < 95) huir(e);
});
addEventListener("resize", () => no.style.left = no.style.top = "");

si.onclick = async () => {
  if (ocupado) return;
  ocupado = true;
  no.style.pointerEvents = "none";
  gsap.to(no, { opacity: 0, duration: .3, onComplete: () => { no.hidden = true; } });
  $("reaccion").textContent = "Knew it (˶ᵔ ᵕ ᵔ˶)♡";
  estallido(si, 34, ["♥", "♥", "✦", "❀"]);
  await espera(1900);
  gsap.to($("reaccion"), { opacity: 0, duration: quieto ? .2 : .5 });
  await irA(juego, $("regalo"));
  await espera(900);
  alTerminar();
};
}
