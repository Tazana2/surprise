const art = (s: string) => s.slice(1);
const ROSA = art(String.raw`
_.--._
.' .-.  '.
/  / (@)\  \
\  \ '-'/  /
'._'--'_.'
__  ||  __
\_'.||.'_/
||`);
const MARGARITA = art(String.raw`
_ _
_(_Y_)_
(_>(@)<_)
(_^_)
\|/
|`);
const GIRASOL = art(String.raw`
\ \ | / /
'- .;;;;;. -'
-== ;%#%#%; ==-
.- ';;;;;' -.
/ / | \ \
\|/`);
const SILVESTRE = art(String.raw`
*    @    *
\  \|/  /
o \  |  / o
\ \ | / /
'-\|/-'
|`);
const RAMITO = art(String.raw`
{@}  @}-  (@)
\(@) | (@)/
\_\_|_/_/
\ | /
>-=*=-<
 /|\ `);
const CORAZON = art(String.raw`
.:::.   .:::.
:::::::.:::::::
':::::::::::::'
':::::::::'
':::::'
':'`);
const ENREDADERA = art(String.raw`
@}~~--,__,--~,_
|  ,&      \    '~,_(@)
(\_/  *     &,      '~,&
\__,&             * '~{@
/  )
(@)~'
&\
*`);

// [dibujo, clase, x (% desde el borde), y (%), tamaño px, lado]
type Pieza = [string, string, number, number, number, "left" | "right"];
const PIEZAS: Pieza[] = [
  [ENREDADERA, "vid", 0, 0, 15, "left"], [ENREDADERA, "vid espejo", 0, 0, 15, "right"],
  [ROSA, "rosa flota", 3, 24, 15, "left"], [ROSA, "rosa flota lejos", 17, 10, 10, "left"],
  [GIRASOL, "sol flota", 2, 72, 15, "left"], [RAMITO, "rosa flota", 14, 84, 13, "left"],
  [MARGARITA, "lila gira", 9, 52, 12, "left"], [SILVESTRE, "salvia flota lejos", 25, 90, 10, "left"],
  [CORAZON, "rosa flota lejos", 16, 38, 8, "left"],
  [RAMITO, "lila flota", 2, 20, 14, "right"], [GIRASOL, "sol flota lejos", 19, 8, 9, "right"],
  [ROSA, "rosa flota", 3, 76, 17, "right"], [MARGARITA, "sol gira", 16, 86, 12, "right"],
  [SILVESTRE, "salvia flota", 6, 50, 12, "right"], [CORAZON, "lila flota lejos", 14, 32, 9, "right"],
  [MARGARITA, "rosa gira lejos", 30, 3, 8, "right"], [ROSA, "lila flota lejos", 24, 88, 9, "right"]
];

export function plantarJardin() {
  const jardin = document.getElementById("jardin")!;
  PIEZAS.forEach(([dibujo, clase, x, y, tam, lado], i) => {
    const caja = document.createElement("div"), pre = document.createElement("pre");
    caja.className = "planta " + clase;
    caja.style.cssText = `${lado}:${x}%;top:${y}%;--s:${tam}px;--d:${(i % 7) * .35}s;--t:${7 + (i % 5)}s`;
    pre.textContent = dibujo;
    caja.append(pre);
    jardin.append(caja);
  });
}
