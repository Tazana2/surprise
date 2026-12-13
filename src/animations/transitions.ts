import gsap from "gsap";

// Animaciones siempre activas (cambia a true para una versión con movimiento reducido)
export const quieto: boolean = false;
export const $ = (id: string) => document.getElementById(id) as HTMLElement;
export const espera = (ms: number) => new Promise<void>(r => setTimeout(r, quieto ? Math.min(ms, 500) : ms));

export function entrar(pantalla: HTMLElement) {
  const els = pantalla.querySelectorAll(".entra");
  if (!els.length) return;
  gsap.fromTo(els, { opacity: 0, y: quieto ? 0 : 28, scale: quieto ? 1 : .92 },
    { opacity: 1, y: 0, scale: 1, duration: quieto ? .2 : .9, stagger: .12, ease: "back.out(1.4)", clearProps: "transform,opacity" });
}

/** Salida escalonada y fundido cruzado hacia la siguiente pantalla */
export async function irA(desde: HTMLElement, hacia: HTMLElement) {
  desde.inert = true;
  await gsap.to(desde.querySelectorAll(".entra"),
    { opacity: 0, y: quieto ? 0 : -24, scale: quieto ? 1 : .95, duration: quieto ? .2 : .5, stagger: .07 });
  document.body.dataset.pantalla = hacia.id;
  hacia.classList.add("activa");
  desde.classList.remove("activa");
  entrar(hacia);
  if (hacia.id === "ramo" && !quieto)
    gsap.fromTo(hacia, { clipPath: "circle(0% at 50% 55%)" },
      { clipPath: "circle(150% at 50% 55%)", duration: 1.8, ease: "power2.inOut", clearProps: "clipPath" });
}
