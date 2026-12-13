// @ts-nocheck — motor ASCII 3D original (JavaScript), conservado sin reescribir
import { MENSAJE } from "../config/message";
import { quieto } from "../animations/transitions";

for (const [id, texto] of Object.entries(MENSAJE)) document.getElementById(id).textContent = texto;

const TAU = Math.PI * 2;

/* Azar con semilla: el ramo es idéntico cada vez que se abre */
let semilla = 7;
const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;

/* ── Vectores ── */
const suma = (a,b,k=1) => [a[0]+b[0]*k, a[1]+b[1]*k, a[2]+b[2]*k];
const cruz = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const unit = a => { const l = Math.hypot(...a) || 1; return [a[0]/l, a[1]/l, a[2]/l]; };

/* ── Materiales: color y "textura" de caracteres (de sombra a luz) ── */
const MAT = [], NIVELES = 9;
const mat = (color, rampa) => MAT.push({color, rampa}) - 1;
const LIRIO   = mat([218,104,152], ".,:;=+*#%"),
      LIRIO_C = mat([196,52,116], ".:;+=*#%@"),
      ANTERA  = mat([190,98,36],  ":+*o0#@@@"),
      CLAVEL  = mat([200,50,90],   ".:;({}&%@"),
      CLAVEL2 = mat([226,98,126], ".:;){(&%#"),
      GIRASOL = mat([214,148,8],  ".,:;+*#%@"),
      SEMILLA = mat([128,76,42],   ":;*%&#@@@"),
      GERBERA = mat([232,104,66],  ".,-~=+*#%"),
      GERBERA2= mat([174,84,178],  ".,-~=+*#%"),
      CENTRO  = mat([186,126,24], ".:+*oO0@@"),
      GIPSO   = mat([146,124,188], ".·+**o*@@"),
      TALLO   = mat([84,132,82],   ".,:;|/|#%"),
      HOJA    = mat([78,144,100],  ".,:;/+*%#"),
      PAPEL   = mat([190,150,126], "..,,::;=+"),
      LAZO    = mat([204,66,114],  ":;=+*#%@@");

/* ── Nube de puntos del ramo ── */
const P = [];
// p: posición · n: normal · m: material · t: momento de aparición (0..1)
function punto(p, n, m, t, luz=1) { P.push({p, n:unit(n), m, t, luz}); }

/* Superficie paramétrica f(u,v) con normales calculadas numéricamente */
function superficie(f, nu, nv, m, t0, dt, sombra) {
  for (let i=0; i<=nu; i++) for (let j=0; j<=nv; j++) {
    const u=i/nu, v=j/nv, p=f(u,v);
    const n = cruz(suma(f(u+.01,v),p,-1), suma(f(u,v+.01),p,-1));
    punto(p, n, typeof m==="function" ? m(u,v) : m, t0+u*dt, sombra ? sombra(u,v) : 1);
  }
}

/* Curva de Bézier gruesa: tallos, ramas y cintas */
function rama(a, b, c, grosor, m, t0, dt, pasos=60, lados=4) {
  for (let i=0; i<=pasos; i++) {
    const s=i/pasos, q=1-s;
    const p=[0,1,2].map(k => q*q*a[k] + 2*q*s*b[k] + s*s*c[k]);
    for (let j=0; j<lados; j++) {
      const g=j/lados*TAU, n=[Math.cos(g), .2, Math.sin(g)];
      punto(suma(p,n,grosor), n, m, t0+s*dt);
    }
  }
}

/* Base local de una flor orientada según "eje" */
function marco(centro, eje) {
  const d=unit(eje);
  const a=unit(cruz(d, Math.abs(d[1])>.95 ? [1,0,0] : [0,1,0]));
  const b=cruz(d,a);
  return {
    d,
    // r: radio, g: ángulo, h: altura sobre el eje, l: desplazamiento lateral
    en(r,g,h,l=0) {
      const c=Math.cos(g), s=Math.sin(g);
      return [0,1,2].map(k => centro[k] + a[k]*(r*c-l*s) + b[k]*(r*s+l*c) + d[k]*h);
    }
  };
}

/* Corona de pétalos alrededor del eje */
function corona(F, o) {
  for (let i=0; i<o.n; i++) {
    const g = i/o.n*TAU + (o.giro||0) + (azar()-.5)*.12;
    const largo = o.largo*(.9+azar()*.2);
    superficie((u,v) => {
      const s=v*2-1;
      const w=o.ancho*Math.pow(Math.max(0,Math.sin(Math.PI*(.08+u*.91))), o.punta||.6);
      const h=o.alza*u - o.caida*u*u + o.pliegue*s*s*w + (o.base||0);
      return F.en(o.r0+u*largo, g, h, s*w);
    }, o.nu, o.nv, o.m, o.t, .14,
    // Sombra: oscuro en la base y en el nervio central
    (u,v) => (.6+.5*u) * (Math.abs(v-.5)<.08 ? .65 : 1));
  }
}

/* ── Las cinco flores ── */
const FLORES = {
  lirio(F, t) {
    for (let k=0; k<2; k++) corona(F, {n:3, giro:k*Math.PI/3, r0:.04, largo:.74, ancho:k?.13:.19,
      alza:.62, caida:.46, pliegue:.55, punta:.9, base:k*.02, nu:30, nv:11, t,
      // Corazón rosa intenso y motas características
      m:(u,v) => (u<.3 || (u<.62 && azar()<.12)) ? LIRIO_C : LIRIO});
    for (let i=0; i<6; i++) {          // estambres
      const g=i*TAU/6+.4, fin=F.en(.2,g,.55);
      rama(F.en(0,g,0), F.en(.05,g,.4), fin, .008, GIPSO, t+.1, .08, 24, 2);
      for (let j=0; j<14; j++) punto(suma(fin,[azar()-.5,azar()-.5,azar()-.5],.065), F.d, ANTERA, t+.2);
    }
  },
  clavel(F, t) {
    // Capas de volantes: borde dentado y ondulado
    for (let c=0; c<6; c++) {
      const R=.43-c*.055, fase=azar()*TAU;
      superficie((u,v) => {
        const g=v*TAU, onda=Math.sin(g*11+fase), diente=Math.sin(g*29+fase);
        return F.en(R*u*(1+.09*onda+.04*diente), g,
          c*.045 + .2*u*u + .085*u*Math.sin(g*8+fase*2) + .025*u*diente);
      }, 9, 110-c*9, c%2 ? CLAVEL2 : CLAVEL, t+(5-c)*.02, .1,
      (u,v) => .45 + .65*u + .18*Math.sin(v*TAU*16+c));
    }
  },
  girasol(F, t) {
    for (let k=0; k<2; k++) corona(F, {n:19, giro:k*.165, r0:.24, largo:.4-k*.05, ancho:.075,
      alza:.14+k*.12, caida:.17, pliegue:.7, punta:.8, base:-k*.01, nu:18, nv:6, m:GIRASOL, t:t+k*.03});
    // Disco de semillas en espiral áurea
    for (let i=0; i<950; i++) {
      const r=.285*Math.sqrt(i/950), g=i*2.39996;
      const p=F.en(r, g, .12*(1-(r/.285)**2)+.035);
      punto(p, suma(F.d, suma(F.en(r,g,0),F.en(0,g,0),-1), 1.6), SEMILLA, t+r*.4,
        i%5===0 ? 1.35 : r>.23 ? 1.1 : .6);
    }
  },
  gerbera(F, t, i) {
    const m = i%2 ? GERBERA2 : GERBERA;
    corona(F, {n:30, r0:.11, largo:.42, ancho:.036, alza:.13, caida:.12, pliegue:.3, nu:20, nv:3, m, t});
    corona(F, {n:22, giro:.1, r0:.09, largo:.28, ancho:.03, alza:.18, caida:.09, pliegue:.3, base:.035, nu:14, nv:3, m, t:t+.03});
    for (let j=0; j<380; j++) {
      const r=.135*Math.sqrt(j/380), g=j*2.39996;
      punto(F.en(r,g,.09-r*r*2), F.d, r>.09 ? CENTRO : r>.045 ? SEMILLA : CENTRO, t+.15, r>.09 ? 1.1 : .8);
    }
  }
};

/* ── Composición ── */
const NUDO=[0,-1.15,0], CUPULA=[0,.15,0];
const polar = (az,el,r) => [r*Math.sin(el)*Math.sin(az), r*Math.cos(el), r*Math.sin(el)*Math.cos(az)];

// [flor, azimut°, inclinación°, distancia]
const RAMO = [
  ["lirio",15,8,1.6],
  ["girasol",0,55,1.45], ["girasol",135,48,1.4], ["girasol",245,52,1.42],
  ["gerbera",62,62,1.5], ["gerbera",305,58,1.48], ["gerbera",185,68,1.45], ["gerbera",70,20,1.4],
  ["clavel",325,88,1.28], ["clavel",35,92,1.3], ["clavel",105,82,1.32], ["clavel",215,35,1.45], ["clavel",290,22,1.38],
  ["lirio",160,82,1.4], ["lirio",265,85,1.4]
];
RAMO.forEach(([tipo,az,el,dist], i) => {
  const dir=polar(az*TAU/360, el*TAU/360, 1);
  const c=suma(CUPULA,dir,dist);
  const eje=suma(dir,[0,.25,0]);
  rama([0,-1.15,0], suma(CUPULA,dir,.25), suma(c,unit(eje),-.03), .024, TALLO, .05, .3);
  FLORES[tipo](marco(c,eje), .32+i*.025, i);
});

/* Gipsofilias: ramitas finas que se bifurcan y rellenan huecos */
for (let i=0; i<75; i++) {
  const dir=polar(i*2.39996, Math.acos(1-(i+.5)/75*1.05), 1);
  const nodo=suma(CUPULA, dir, 1.2+azar()*.4);
  rama(NUDO, suma(CUPULA,dir,.3), nodo, .004, TALLO, .15, .35, 34, 1);
  for (let j=0; j<6; j++) {
    const fin=suma(nodo, suma(dir,[azar()*2-1,azar()*2-1,azar()*2-1],1.4), .14+azar()*.08);
    rama(nodo, suma(nodo,dir,.08), fin, .002, TALLO, .5, .1, 8, 1);
    for (let k=0; k<9; k++) {
      const n=[azar()*2-1, azar()*2-1, azar()*2-1];
      punto(suma(fin,unit(n),.028), n, GIPSO, .7+azar()*.25, 1.25);
    }
  }
}

/* Hojas largas que asoman entre las flores */
for (let i=0; i<14; i++) {
  const F=marco(CUPULA, polar(i*TAU/14+.2, 1.25+azar()*.35, 1));
  superficie((u,v) => {
    const w=.17*Math.sin(Math.PI*u), s=v*2-1;
    return suma(F.en(s*w, 0, .6+u, 0), [0, .35*u-.45*u*u + s*s*w*.4, 0]);
  }, 34, 10, HOJA, .2, .25, (u,v) => Math.abs(v-.5)<.06 ? 1.4 : .8);
}

/* Tallos bajo el lazo */
for (let i=0; i<13; i++) {
  const g=i*2.39996, r=.12+azar()*.28;
  rama(NUDO, [Math.cos(g)*.08,-1.6,Math.sin(g)*.08], [Math.cos(g)*r,-2.15-azar()*.15,Math.sin(g)*r], .022, TALLO, 0, .15);
}

/* Papel de envolver: cono con borde ondulado y pliegues */
superficie((u,v) => {
  const g=v*TAU, alto=-.08+.24*Math.sin(g*5);
  const y=-1.55+u*(alto+1.55);
  const r=.17+Math.pow(u,.9)*.98+.055*u*Math.sin(g*14);
  return [r*Math.sin(g), y, r*Math.cos(g)];
}, 55, 230, PAPEL, .1, .3, (u,v) => u>.975 ? 1.8 : .75+.25*Math.sin(v*TAU*14));

/* Lazo: cinta, dos bucles y dos caídas al frente */
for (let k=-2; k<=2; k++) {
  const y=-1.15+k*.028;
  superficie((u)=>[.46*Math.sin(u*TAU), y, .46*Math.cos(u*TAU)], 130, 1, LAZO, .55, .1);
  for (const s of [-1,1]) {
    const o=[0,y,.5];
    rama(o, [s*.75,y+.42,.62], [s*.55,y-.02,.6], .014, LAZO, .65, .1, 70);
    rama([s*.55,y-.02,.6], [s*.4,y-.2,.6], o, .014, LAZO, .72, .08, 50);
    rama(o, [s*.15,y-.45,.75], [s*.42+k*.02,-1.95,.6], .014, LAZO, .75, .15, 70);
  }
}

/* ═══════════ Motor de render ASCII ═══════════ */
const lienzo=document.getElementById("lienzo"), ctx=lienzo.getContext("2d");
let cols, filas, cw, ch, zbuf, celda, atlas, dpr, escala;

/* Ajusta la rejilla al tamaño de pantalla y pre-dibuja cada carácter con su color */
function ajustar() {
  dpr=Math.min(devicePixelRatio||1, 2);
  const W=lienzo.clientWidth, H=lienzo.clientHeight;
  lienzo.width=W*dpr; lienzo.height=H*dpr;
  escala=Math.min(W/4.1, H/4.4);                   // píxeles por unidad 3D
  const fs=Math.max(5, Math.min(11, escala/21));   // tamaño de letra
  cw=Math.ceil(fs*.62*dpr); ch=Math.ceil(fs*.95*dpr);
  cols=Math.ceil(lienzo.width/cw); filas=Math.ceil(lienzo.height/ch);
  zbuf=new Float32Array(cols*filas); celda=new Int16Array(cols*filas);
  atlas=document.createElement("canvas");
  atlas.width=cw*NIVELES; atlas.height=ch*MAT.length;
  const a=atlas.getContext("2d");
  a.font=`bold ${fs*dpr*1.08}px "Courier New", Consolas, monospace`;
  a.textAlign="center"; a.textBaseline="middle";
  MAT.forEach((m,y) => {
    for (let x=0; x<NIVELES; x++) {
      const b=.66+.42*x/(NIVELES-1);
      a.fillStyle=`rgb(${m.color.map(c=>Math.min(255,c*b)|0)})`;
      a.fillText(m.rampa[x], x*cw+cw/2, y*ch+ch/2);
    }
  });
}
addEventListener("resize", ajustar);

/* Rotación, perspectiva, z-buffer e iluminación */
const LUZ=unit([-.5,.65,.6]), CAM=7;
function dibujar(giro, incl, avance) {
  zbuf.fill(0); celda.fill(-1);
  const cy=Math.cos(giro), sy=Math.sin(giro), cx=Math.cos(incl), sx=Math.sin(incl);
  const ox=lienzo.width/2, oy=lienzo.height/2, S=escala*dpr;
  for (const q of P) {
    if (q.t>avance) continue;
    const [px,py,pz]=q.p, [nx,ny,nz]=q.n;
    const x=px*cy+pz*sy, z1=pz*cy-px*sy;
    const y=py*cx-z1*sx, z=py*sx+z1*cx;
    const k=CAM/(CAM-z);
    const c=(ox+x*k*S)/cw|0, f=(oy-y*k*S)/ch|0;
    if (c<0||f<0||c>=cols||f>=filas) continue;
    const i=f*cols+c, inv=1/(CAM-z);
    if (inv<=zbuf[i]) continue;
    zbuf[i]=inv;
    // Normal rotada; iluminación a dos caras (los pétalos son láminas)
    const Nx=nx*cy+nz*sy, N1=nz*cy-nx*sy, Ny=ny*cx-N1*sx, Nz=ny*sx+N1*cx;
    const lado=Nz<0 ? -1 : 1;
    const difusa=Math.max(0, lado*(Nx*LUZ[0]+Ny*LUZ[1]+Nz*LUZ[2]));
    const b=(.34+.66*difusa)*q.luz*(.86+z*.14);    // z: atenuación por profundidad
    celda[i]=q.m*NIVELES + Math.max(0, Math.min(NIVELES-1, b*NIVELES|0));
  }
  ctx.clearRect(0,0,lienzo.width,lienzo.height);
  for (let i=0; i<celda.length; i++) {
    const v=celda[i];
    if (v<0) continue;
    ctx.drawImage(atlas, v%NIVELES*cw, (v/NIVELES|0)*ch, cw, ch, i%cols*cw, (i/cols|0)*ch, cw, ch);
  }
  // Etiqueta ASCII: un plano en 3D sujeto al frente del lazo
  if (avance > .7) {
    // Proyecta un punto 3D con la misma rotación y perspectiva del ramo
    const proyectar = (x0, y0, z0) => {
      const x = x0 * cy + z0 * sy, z1 = z0 * cy - x0 * sy;
      const y = y0 * cx - z1 * sx, z = y0 * sx + z1 * cx;
      const k = CAM / (CAM - z);
      return [ox + x * k * S, oy - y * k * S];
    };
    const paso = .1 / 100;                       // altura de línea: 0.1 unidades 3D
    const O = proyectar(0, -1.15, .55);          // punto donde cuelga
    const U = proyectar(paso, -1.15, .55);       // eje horizontal de la etiqueta
    const V = proyectar(0, -1.15 - paso, .55);   // eje vertical
    const detras = cy < 0;

    ctx.save();
    ctx.setTransform(U[0]-O[0], U[1]-O[1], V[0]-O[0], V[1]-O[1], O[0], O[1]);
    ctx.rotate(Math.sin(performance.now() / 700) * .08);   // balanceo
    // Por detrás, se pinta debajo de lo ya dibujado: el ramo la tapa
    ctx.globalCompositeOperation = detras ? "destination-over" : "source-over";
    ctx.font = 'bold 100px "Courier New", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    const lineas = ["|", "|", ".----------.", detras ? "|          |" : "| luv u <3 |", "'----------'"];
    const ancho = ctx.measureText(lineas[2]).width;
    const fondo = () => {
      ctx.fillStyle = "#fffaf0";
      ctx.fillRect(-ancho / 2, 200, ancho, 300);
    };

    if (!detras) fondo();
    ctx.fillStyle = "#9c2f5c";
    lineas.forEach((linea, i) => ctx.fillText(linea, 0, i * 100));
    if (detras) fondo();
    ctx.restore();
  }
}

/* ── Animación e interacción ── */
let ramoActivo=false;
let inicio=null, antes=0, giro=0, incl=.36, arrastre=null;
lienzo.onpointerdown = e => { arrastre=[e.clientX,e.clientY]; lienzo.setPointerCapture(e.pointerId); };
lienzo.onpointerup = lienzo.onpointercancel = () => arrastre=null;
lienzo.onpointermove = e => {
  if (!arrastre) return;
  giro+=(e.clientX-arrastre[0])*.008;
  incl=Math.max(-.1, Math.min(.9, incl+(e.clientY-arrastre[1])*.005));
  arrastre=[e.clientX,e.clientY];
};

function cuadro(ahora) {
  requestAnimationFrame(cuadro);
  if (!ramoActivo) return;
  if (ahora-antes<32) return;                        // ~30 fps
  const dt=Math.min(.1,(ahora-antes)/1000); antes=ahora;
  inicio ??= ahora;
  const avance=quieto ? 2 : (ahora-inicio)/6000;     // el ramo florece en ~6 s
  if (!arrastre && !quieto) giro+=dt*.22;
  dibujar(giro, incl, avance);
  if (avance>.85) document.querySelectorAll("#ramo p").forEach(p=>p.classList.add("visible"));
}
document.getElementById("repetir").onclick = () => {
  inicio=null; giro=0;
  document.querySelectorAll("#ramo p").forEach(p=>p.classList.remove("visible"));
};
ajustar();
requestAnimationFrame(cuadro);

/** Muestra el ramo y lo hace florecer desde cero */
export function revelarRamo() { ajustar(); inicio = null; giro = 0; ramoActivo = true; }
