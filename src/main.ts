import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "./styles/global.css";
import "./styles/flowers.css";
import "./styles/animations.css";
import { plantarJardin } from "./decorations/asciiFlowers";
import { iniciarPetalos } from "./decorations/fallingPetals";
import { iniciarMariposas } from "./decorations/butterflies";
import { iniciarPregunta } from "./components/QuestionScreen";
import { iniciarRegalo } from "./components/GiftScreen";
import { entrar } from "./animations/transitions";

plantarJardin();
iniciarPetalos();
iniciarMariposas();
iniciarPregunta(iniciarRegalo());
entrar(document.getElementById("juego")!);
