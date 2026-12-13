import { $, espera, irA } from "../animations/transitions";
import { estallido } from "../animations/particles";
import { revelarRamo } from "./BouquetScreen";

/** Devuelve la función que habilita la pantalla cuando ya es visible */
export function iniciarRegalo() {
  const regalo = $("regalo"), abrir = $("abrir") as HTMLButtonElement;
  abrir.onclick = async () => {
    abrir.disabled = true;
    regalo.classList.add("abriendo");
    await espera(550);
    estallido(abrir, 24, ["✦", "✧", "♥", "·"]);
    estallido(abrir, 18, ["❀", "✿", "❁"]);
    await espera(1500);
    revelarRamo();
    await irA(regalo, $("ramo"));
    $("ramo").inert = false;
  };
  return () => { regalo.inert = false; abrir.focus({ preventScroll: true }); };
}
