import gsap from "gsap";
import { quieto } from "../animations/transitions";

/** Tres mariposas que cruzan el fondo de vez en cuando */
export function iniciarMariposas() {
  if (quieto) return;
  const jardin = document.getElementById("jardin")!;
  ["#b45f8f", "#8d74b8", "#bd8a2e"].forEach((color, i) => {
    const m = document.createElement("div");
    m.className = "mariposa";
    m.innerHTML = "<pre></pre>";
    m.firstElementChild!.textContent = String.raw`(\ " /)` + "\n" + String.raw`( \|/ )` + "\n" + String.raw`(_/ \_)`;
    m.style.color = color;
    jardin.append(m);
    const volar = () => {
      const izq = Math.random() < .5, y = () => innerHeight * (.08 + Math.random() * .8);
      gsap.timeline({ delay: 1 + i * 4 + Math.random() * 3, onComplete: volar })
        .fromTo(m, { x: izq ? -80 : innerWidth + 80, y: y() }, { x: innerWidth * .5, y: y(), duration: 7, ease: "sine.inOut" })
        .to(m, { x: izq ? innerWidth + 80 : -80, y: y(), duration: 7, ease: "sine.inOut" });
    };
    gsap.set(m, { x: -100 });
    volar();
  });
}
