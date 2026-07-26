import React, { useState, useEffect } from "react";

/* ── FONT ─────────────────────────────────────────────────────────────── */
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;}
    input[type=number]{-moz-appearance:textfield;}
    ::-webkit-scrollbar{width:0;background:transparent;}
  `}</style>
);

/* ── ICONS ────────────────────────────────────────────────────────────── */
const Ic = {
  Progress:({s=20,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Meal:    ({s=20,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 .6.4 1 1 1h3v7"/></svg>,
  Train:   ({s=20,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/></svg>,
  Cart:    ({s=20,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>,
  Check:   ({s=14,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  X:       ({s=14,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Down:    ({s=14,c="currentColor",open=false})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{transform:open?"rotate(180deg)":"none",transition:"transform .2s"}}><polyline points="6 9 12 15 18 9"/></svg>,
  Target:  ({s=16,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  Flame:   ({s=16,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>,
  Star:    ({s=14,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke={c} strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Edit:    ({s=12,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Weight:  ({s=18,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="3"/><path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.46A2 2 0 0 0 17.48 8Z"/></svg>,
  // ── Meal icons ──────────────────────────────────────────────────────────
  Lightning:({s=22,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Sun:      ({s=22,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" fill={c} stroke="none"/><line x1="12" y1="1" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/></svg>,
  Apple:    ({s=22,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 21 8 21c1.25 0 2.5-1.06 4-1.06z"/><path d="M10 2c1 .5 2 2 2 5"/></svg>,
  Nut:      ({s=22,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7z"/><path d="m8.64 14-2.05-2.04"/><path d="M15.34 15l-2.82-2.82"/></svg>,
  Utensils: ({s=22,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 .6.4 1 1 1h3v7"/></svg>,
  Moon:     ({s=22,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  Coffee:   ({s=22,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>,
  // ── Training icons ───────────────────────────────────────────────────────
  Dumbbell: ({s=22,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="10" width="4" height="4" rx="1"/><rect x="18" y="10" width="4" height="4" rx="1"/><rect x="5" y="8" width="3" height="8" rx="1"/><rect x="16" y="8" width="3" height="8" rx="1"/><line x1="8" y1="12" x2="16" y2="12"/></svg>,
  Walker:   ({s=22,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="4" r="1.5" fill={c} stroke="none"/><path d="M8.5 21 10 15l-2-3 3-4 2 3h4"/><path d="M15 21l-1-6"/><path d="M7 11l2-1 3 2 2-4"/></svg>,
  Rest:     ({s=22,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9h5l-3 3h3"/><path d="M13 5h8l-6 6h6"/><path d="M8 16h7l-5 5h5"/></svg>,
  // ── Orientation icons ────────────────────────────────────────────────────
  Clock2:   ({s=18,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Banana:   ({s=18,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 13c3.5-2 8-3 11 2 2.5 3.5.5 7.5-2 8.5-3 1-4-1-4-2"/><path d="M4 13C2 10 2 5.5 4 4c3-2 5.5 0 7 1"/></svg>,
  Egg:      ({s=18,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c6.23-.05 7.87-5.57 7.5-10-.36-4.34-3.95-9.96-7.5-10-3.55.04-7.14 5.66-7.5 10-.37 4.43 1.27 9.95 7.5 10z"/></svg>,
  Droplet:  ({s=18,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>,
  Shoe:     ({s=18,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 9.5L19 12H22V15L13.75 17.5H11L8 17H3V14L4.5 11.5L6 9.5H17Z"/><path d="M9 9.5V14"/><path d="M12 9.5V15.5"/></svg>,
  TrendUp2: ({s=18,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  Zzz:      ({s=18,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 8h8L4 16h8"/><path d="M14 3h8l-8 8h8"/></svg>,
  // ── Shopping category icons ───────────────────────────────────────────────
  EggCat:   ({s=16,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c6.23-.05 7.87-5.57 7.5-10-.36-4.34-3.95-9.96-7.5-10-3.55.04-7.14 5.66-7.5 10-.37 4.43 1.27 9.95 7.5 10z"/></svg>,
  Broccoli: ({s=16,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22v-7"/><path d="M9 22h6"/><circle cx="12" cy="9" r="4"/><circle cx="7" cy="7" r="3"/><circle cx="17" cy="7" r="3"/></svg>,
  FruitCat: ({s=16,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 21 8 21c1.25 0 2.5-1.06 4-1.06z"/><path d="M10 2c1 .5 2 2 2 5"/></svg>,
  Wheat:    ({s=16,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22 16 8"/><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94z"/><path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94z"/><path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94z"/></svg>,
  OilBottle:({s=16,c="currentColor"})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2h4"/><path d="M14 2v3.857A7 7 0 0 1 19 12v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8a7 7 0 0 1 5-6.143V2"/><path d="M9 14h6"/></svg>,
};

// ── Icon renderers ─────────────────────────────────────────────────────────
function MealIcon({id,size=22,color}){
  const map={lightning:<Ic.Lightning s={size} c={color}/>,sun:<Ic.Sun s={size} c={color}/>,coffee:<Ic.Coffee s={size} c={color}/>,apple:<Ic.Apple s={size} c={color}/>,nut:<Ic.Nut s={size} c={color}/>,utensils:<Ic.Utensils s={size} c={color}/>,moon:<Ic.Moon s={size} c={color}/>};
  return map[id]||null;
}
function TrainIcon({type,size=20,color}){
  if(type==="circuito") return <Ic.Dumbbell s={size} c={color}/>;
  if(type==="hiit")     return <Ic.Walker s={size} c={color}/>;
  return <Ic.Rest s={size} c={color}/>;
}
const catIcons={
  "Proteínas":       Ic.EggCat,
  "Legumes e verduras": Ic.Broccoli,
  "Frutas":          Ic.FruitCat,
  "Carboidratos — só almoço": Ic.Wheat,
  "Básicos e temperos": Ic.OilBottle,
  "💧 Hidratação saborizada": Ic.Droplet,
};

/* ── TOKENS ───────────────────────────────────────────────────────────── */
const C = {
  bg:"#F3F7F3", surface:"#FFFFFF", border:"#DDE8DD", borderMed:"#B8D4B8",
  primary:"#1A5C38", sage:"#4A9B6A", mint:"#C8E6C9", mintDark:"#A5D6A7",
  gold:"#C8920A", goldLight:"#FEF3C7", goldMid:"#FCD34D",
  text:"#1A1F1A", muted:"#4A5E4D", faint:"#8AA68D",
  red:"#B71C1C", redLight:"#FFEBEE", redMid:"#EF9A9A",
  blue:"#1565C0", blueLight:"#E3F2FD",
  purple:"#6A1B9A", purpleLight:"#F3E5F5",
  amber:"#E65100", amberLight:"#FFF3E0",
  slate:"#546E7A", slateLight:"#ECEFF1",
};
const F = "'Montserrat',system-ui,sans-serif";

/* ── CONSTANTS ────────────────────────────────────────────────────────── */
const START  = new Date("2026-07-26");
const END    = new Date("2026-12-31");
const TOTAL_WEEKS = 22;

function getCurrentWeek(){
  const diff=Math.floor((new Date()-START)/(7*864e5));
  return Math.min(Math.max(diff+1,1),TOTAL_WEEKS);
}
function getPhaseNum(w){ return w<=5?1:w<=11?2:w<=17?3:4; }

const phases=[
  {id:1,name:"Adaptação",  weeks:"1–5",  dates:"26 jul – 29 ago",color:C.primary,bg:C.mint,    desc:"Rotina alimentar, déficit inicial, detox do organismo"},
  {id:2,name:"Aceleração", weeks:"6–11", dates:"30 ago – 10 out",color:C.blue,   bg:C.blueLight,desc:"Intensificar déficit, diversificar proteínas, queima acelerada"},
  {id:3,name:"Consolidação",weeks:"12–17",dates:"11 out – 21 nov",color:C.purple, bg:C.purpleLight,desc:"Ampliar repertório, prevenir platô, manter déficit"},
  {id:4,name:"Reta Final", weeks:"18–22",dates:"22 nov – 31 dez",color:C.red,    bg:C.redLight, desc:"Sprint final — proteína lean, mínimo carbo, queima total"},
];

const monthlyGoals=[
  {key:"ago",month:"Agosto",   end:"31/ago", targetLoss:3.5,  targetKg:null},
  {key:"set",month:"Setembro", end:"30/set", targetLoss:7.5,  targetKg:null},
  {key:"out",month:"Outubro",  end:"31/out", targetLoss:12.0, targetKg:null},
  {key:"nov",month:"Novembro", end:"30/nov", targetLoss:16.0, targetKg:null},
  {key:"dez",month:"Dezembro", end:"31/dez", targetLoss:20.0, targetKg:null},
];

/* ── MEAL DATA ────────────────────────────────────────────────────────── */
const phaseMenus={
  1:{
    cafes:["3 ovos mexidos + pão integral + café","2 ovos + iogurte + aveia + canela","Vitamina: banana + aveia + leite desnatado","3 ovos cozidos + queijo branco + café","3 ovos mexidos com tomate e couve","Panqueca fit: ovo + aveia + banana + café","2 ovos + pão integral + queijo + café"],
    almocos:[{p:"Frango grelhado 180g",c:"Batata-doce 2 col."},{p:"Atum em água 200g",c:"Arroz integral 2 col."},{p:"Carne moída patinho 180g",c:"Mandioca cozida 2 col."},{p:"Lombo suíno grelhado 180g",c:"Arroz integral + feijão"},{p:"Frango assado 180g (sem pele)",c:"Batata-doce 2 col."},{p:"Tilápia grelhada 160g",c:"Arroz integral 2 col."},{p:"Frango desfiado — livre",c:"Sua escolha"}],
    jantares:[
      "Omelete 3 ovos + espinafre refogado (1 xícara/90g) + tomate (1 médio fatiado)",
      "Frango desfiado 150g + abobrinha no vapor (1 un. média/150g) + cenoura ralada (½ un./50g)",
      "Omelete 3 ovos + queijo branco magro (2 fatias/40g) + pepino (½ un. fatiado)",
      "Tilápia grelhada 150g + brócolis no vapor (4 col. sopa/120g) + limão",
      "Sopa de legumes: frango 100g + abobrinha (1 un.) + cenoura (½ un.) + chuchu (½ un.) + caldo",
      "Omelete 3 ovos + queijo branco (2 fatias) + salada: alface (4 folhas) + rúcula + tomate (1 médio)",
      "Sopa reset: frango desfiado 100g + abobrinha (1 un.) + cenoura (½ un.) + caldo de legumes",
    ],
  },
  2:{
    cafes:["3 ovos + iogurte grego + frutas vermelhas","Omelete 2 ovos + cottage + tomate cereja","Vitamina: iogurte + banana + aveia + cacau em pó","3 ovos cozidos + queijo minas + café","2 ovos mexidos + peru fatiado + café","Panqueca aveia + banana + ovo + canela","2 ovos + pão integral + cottage + café"],
    almocos:[{p:"Frango grelhado c/ limão e ervas 180g",c:"Quinoa 3 col."},{p:"Camarão grelhado c/ alho 200g",c:"Arroz integral 2 col."},{p:"Lombo suíno grelhado 180g",c:"Lentilha + batata-doce 2 col."},{p:"Salmão assado 160g",c:"Batata-doce 2 col."},{p:"Frango ao maracujá 180g",c:"Arroz integral 2 col."},{p:"Tilápia c/ ervas 160g",c:"Quinoa 2 col."},{p:"Sua proteína favorita — livre",c:"Sua escolha"}],
    jantares:[
      "Salmão 150g grelhado + salada: alface (4 folhas) + rúcula + tomate (1 médio) + pepino (½ un.)",
      "Omelete 3 ovos + cogumelos (4 col. sopa/80g) + espinafre refogado (1 xícara/90g)",
      "Camarão 150g refogado no alho + abobrinha (1 un./150g) + vagem (½ xícara cozida/80g)",
      "Peru grelhado 150g + brócolis no vapor (4 col. sopa/120g) + cenoura ralada (½ un./50g)",
      "Sopa proteica: frango 100g + abobrinha (1 un.) + cenoura (½ un.) + gengibre raspado",
      "Omelete 3 ovos + queijo minas (2 fatias/40g) + tomate (1 médio) + pepino (½ un.)",
      "Sopa reset: camarão 100g + abobrinha (1 un.) + chuchu (1 un.) + cenoura (½ un.)",
    ],
  },
  3:{
    cafes:["Smoothie bowl: iogurte + granola fit + fruta","Tapioca proteica 30g + 3 ovos mexidos","3 ovos + abacate ¼ + torrada integral + café","Cottage 200g + frutas + aveia + canela","3 ovos mexidos + espinafre + cogumelos","Mingau proteico: ovo + leite + banana + canela","2 ovos + pão integral + queijo + café"],
    almocos:[{p:"Cação grelhado 180g",c:"Grão-de-bico 1 concha"},{p:"Frango c/ curry 180g",c:"Arroz integral + quinoa"},{p:"Carne magra na panela 180g",c:"Batata-baroa 2 col."},{p:"Bacalhau desfiado 160g",c:"Batata-doce 2 col."},{p:"Frango recheado c/ ricota 180g",c:"Mandioca cozida 2 col."},{p:"Atum fresco grelhado 180g",c:"Arroz integral 2 col."},{p:"Refeição livre — 1× semana",c:"Com presença e consciência"}],
    jantares:[
      "Cação 150g grelhado + abobrinha (1 un./150g) + chuchu (1 un./130g) no vapor",
      "Omelete 3 ovos + ricota (2 col. sopa/50g) + espinafre (1 xícara/90g) + ervas frescas",
      "Frango c/ cúrcuma 150g + brócolis (4 col. sopa/120g) + couve-flor (4 col. sopa/100g) no vapor",
      "Sopa de legumes: cenoura (½ un.) + abobrinha (1 un.) + chuchu (½ un.) + cebola + alho + sal",
      "Peixe cozido 150g + couve refogada no azeite (4 folhas grandes) + limão",
      "Omelete 3 ovos + queijo branco (2 fatias/40g) + tomate (1 médio) + alface (4 folhas)",
      "Sopa detox: frango 100g desfiado + abobrinha (1 un.) + cúrcuma (½ col. chá) + cebola + alho",
    ],
  },
  4:{
    cafes:["3 claras + 1 gema mexida + café preto","Iogurte grego proteico + frutas vermelhas + canela","Vitamina: leite desnatado + aveia + banana (½)","3 ovos cozidos + café preto (sem leite)","2 claras + 1 ovo mexido + legumes","Panqueca proteica: 2 claras + aveia + banana","3 ovos + café com leite desnatado"],
    almocos:[{p:"Peito de frango 200g (grelhado seco)",c:"Arroz integral ½ xíc."},{p:"Peixe branco 200g (cação/tilápia)",c:"Batata-doce 1 col."},{p:"Frango moído 180g + brócolis",c:"Quinoa 2 col."},{p:"Atum 200g (no limão e ervas)",c:"Mandioca 1 col."},{p:"Peru cozido 180g",c:"Batata-doce 1 col."},{p:"Tilápia 200g c/ ervas e limão",c:"Arroz integral ½ xíc."},{p:"Proteína lean à sua escolha",c:"Porção mínima — reta final"}],
    jantares:[
      "Frango grelhado seco 150g + salada: alface (4 folhas) + rúcula + tomate (1 médio) + pepino (½ un.) + limão",
      "4 claras mexidas + espinafre refogado (1 xícara/90g) + tomate cereja (6 unidades)",
      "Peixe branco 150g + brócolis no vapor (4 col. sopa/120g) + abobrinha (1 un./150g)",
      "Sopa lean: frango 100g desfiado + abobrinha (1 un.) + chuchu (1 un.) + caldo de legumes",
      "Omelete 2 claras + 1 ovo + tomate (1 médio) + vagem cozida (½ xícara/80g)",
      "Camarão grelhado 150g + brócolis no vapor (4 col. sopa/120g) + limão + fio de azeite",
      "Caldo reset: frango 100g desfiado + abobrinha (1 un.) + cenoura (½ un.) — última semana, foco total",
    ],
  },
};

const days=[
  {id:"seg",label:"SEG",training:"circuito",idx:0},
  {id:"ter",label:"TER",training:"hiit",    idx:1},
  {id:"qua",label:"QUA",training:"circuito",idx:2},
  {id:"qui",label:"QUI",training:"hiit",    idx:3},
  {id:"sex",label:"SEX",training:"hiit",    idx:4},
  {id:"sab",label:"SÁB",training:"circuito",idx:5},
  {id:"dom",label:"DOM",training:"descanso",idx:6},
];

const lanchesM=[
  ["1 maçã média (150g)","3 castanhas-do-pará (máx. 3 unidades)"],
  ["1 laranja média (180g)","1 ovo cozido"],
  ["1 pera média (150g)","1 iogurte natural s/ açúcar (1 pote 170g)"],
  ["2 fatias mamão formosa (150g)","1 col. sopa amendoim torrado s/ sal"],
  ["1 banana pequena (80g)","3 castanhas-do-pará (máx. 3 unidades)"],
  ["1 fruta à escolha (150g)","1 ovo cozido"],
  ["1 fruta à escolha (150g)","3 castanhas-do-pará (máx. 3 unidades)"],
];
const lanchesT=[
  ["1 iogurte natural (pote 170g) + ½ col. chá canela em pó"],
  ["1 fatia pão integral + 1 col. chá pasta de amendoim s/ açúcar"],
  ["Vitamina: 200ml leite desnatado + ½ banana + 2 col. sopa aveia em flocos"],
  ["1 iogurte natural (pote 170g) + 2 col. sopa aveia + ½ col. chá canela"],
  ["1 col. sopa amendoim torrado s/ sal + 1 fruta pequena (150g)"],
  ["1 iogurte grego proteico (pote 100g) + ½ col. chá canela em pó"],
  ["1 iogurte natural (pote 170g) + ½ col. chá canela em pó"],
];

function getMeals(phase, dayId){
  const d=days.find(x=>x.id===dayId);
  const pm=phaseMenus[phase];
  const i=d.idx;
  const isRest=d.training==="descanso";
  const isHIIT=d.training==="hiit";
  const al=pm.almocos[i];
  const m=[];
  if(!isRest) m.push({id:"pt",time:"6h45",label:isHIIT?"Pré-caminhada":"Pré-treino",icon:"lightning",kcal:isHIIT?80:90,items:isHIIT?["½ banana","Café preto s/ açúcar"]:["1 banana pequena","Café preto s/ açúcar"],warn:[]});
  m.push({id:"cf",time:isRest?"8h00":"8h15",label:isRest?"Café da manhã":"Pós-treino · Café",icon:isRest?"coffee":"sun",kcal:isRest?270:285,items:[pm.cafes[i]],warn:[]});
  m.push({id:"lm",time:"10h30",label:"Lanche manhã",icon:"apple",kcal:110,items:lanchesM[i],warn:[]});
  m.push({id:"al",time:"13h00",label:isRest?"Almoço livre ✓":"Almoço",icon:"utensils",kcal:isRest?500:460,items:isRest?["1× por semana — aproveite com presença","Sem repetir o prato · Sem sobremesa"]:[al.p,al.c,"½ prato salada verde · azeite + limão"],warn:[]});
  m.push({id:"lt",time:"16h00",label:"Lanche tarde",icon:"nut",kcal:115,items:lanchesT[i],warn:[]});
  m.push({id:"jt",time:"19h00",label:isRest?"Jantar de reset":"Jantar — sem carbo",icon:"moon",kcal:isRest?220:255,items:[pm.jantares[i],"Salada verde: alface (4 folhas) + rúcula ou agrião (1 punhado) + limão + 1 fio azeite"],warn:isRest?["SEM carbo — reset semanal"]:["SEM pão · SEM arroz · SEM tapioca"]});
  return m;
}

/* ── TRAINING DATA ────────────────────────────────────────────────────── */
const trainingDays=[
  {day:"Segunda",type:"circuito",color:C.primary,bg:C.mint,h:"7h–8h",focus:"Força + resistência",ex:["Agachamento na areia 3×15","Flexão 3×12","Prancha 3×45s","Burpee 3×10","Afundo 3×12 cada perna","Alongamento 5min"]},
  {day:"Terça",  type:"hiit",    color:C.blue,   bg:C.blueLight,h:"7h–8h",focus:"Cardio · queima de gordura",ex:["Aquecimento caminhada 5min","Sprint 30s + caminhada 90s × 8","Caminhada ritmada na areia 15min","Sprint 30s + caminhada 90s × 6","Desaquecimento 5min"]},
  {day:"Quarta", type:"circuito",color:C.primary,bg:C.mint,h:"7h–8h",focus:"Força + core",ex:["Agachamento sumô 3×15","Abdominais 3×20","Mountain climber 3×30s","Prancha lateral 3×30s cada","Polichinelo 3×1min","Alongamento 5min"]},
  {day:"Quinta", type:"hiit",    color:C.blue,   bg:C.blueLight,h:"7h–8h",focus:"Cardio · queima de gordura",ex:["Aquecimento 5min","Sprint 30s + caminhada 90s × 10","Caminhada ritmada 20min","Subida de duna × 4","Desaquecimento 5min"]},
  {day:"Sexta",  type:"hiit",    color:C.blue,   bg:C.blueLight,h:"7h–8h",focus:"Cardio + mobilidade",ex:["Aquecimento 5min","Sprint 30s + caminhada 90s × 8","Caminhada longa na beira-mar 20min","Exercícios de mobilidade 10min","Desaquecimento 5min"]},
  {day:"Sábado", type:"circuito",color:C.primary,bg:C.mint,h:"7h–8h",focus:"Força total",ex:["Agachamento + salto 3×10","Flexão de joelho 3×15","Prancha 3×1min","Corrida leve na areia 10min","Abdominal bicicleta 3×20","Alongamento completo 10min"]},
  {day:"Domingo",type:"descanso",color:C.slate,  bg:C.slateLight,h:"—",focus:"Recuperação total",ex:["Sem treino — deixe o corpo recuperar","Hidrate-se bem o dia todo","Durma cedo","Prepare mentalmente a semana","Almoço livre — curta com presença"]},
];

/* ── SHOPPING DATA ────────────────────────────────────────────────────── */
const shopping=[
  {cat:"Proteínas",color:C.primary,items:[
    {name:"Ovos",detail:"bandeja com 30 unidades",unitLabel:"bandeja",unitPrice:"22",qtdBuy:"1"},
    {name:"Frango peito ou sobrecoxa s/ pele",detail:"preço por kg",unitLabel:"kg",unitPrice:"18",qtdBuy:"1.2"},
    {name:"Lombo suíno filé",detail:"preço por kg",unitLabel:"kg",unitPrice:"22",qtdBuy:"0.4"},
    {name:"Carne moída patinho",detail:"pacote 500g",unitLabel:"pct 500g",unitPrice:"18",qtdBuy:"1"},
    {name:"Atum em água",detail:"preço por lata",unitLabel:"lata",unitPrice:"5",qtdBuy:"4"},
    {name:"Iogurte natural integral s/ açúcar",detail:"preço por pote 170g",unitLabel:"pote",unitPrice:"6",qtdBuy:"4"},
    {name:"Queijo branco magro",detail:"pacote 250g",unitLabel:"pct 250g",unitPrice:"12",qtdBuy:"1"},
    {name:"Tilápia ou merluza congelada",detail:"pacote 500g",unitLabel:"pct 500g",unitPrice:"16",qtdBuy:"1"},
  ]},
  {cat:"Legumes e verduras",color:"#2E7D32",items:[
    {name:"Espinafre",detail:"preço por maço",unitLabel:"maço",unitPrice:"5",qtdBuy:"1"},
    {name:"Couve",detail:"preço por maço",unitLabel:"maço",unitPrice:"4",qtdBuy:"1"},
    {name:"Alface",detail:"preço por pé",unitLabel:"pé",unitPrice:"4",qtdBuy:"1"},
    {name:"Rúcula",detail:"preço por maço",unitLabel:"maço",unitPrice:"4",qtdBuy:"1"},
    {name:"Tomate",detail:"preço por kg",unitLabel:"kg",unitPrice:"8",qtdBuy:"1"},
    {name:"Pepino",detail:"preço por unidade",unitLabel:"un.",unitPrice:"2",qtdBuy:"3"},
    {name:"Cenoura",detail:"preço por kg",unitLabel:"kg",unitPrice:"6",qtdBuy:"1"},
    {name:"Abobrinha",detail:"preço por unidade",unitLabel:"un.",unitPrice:"2",qtdBuy:"4"},
    {name:"Chuchu",detail:"preço por unidade",unitLabel:"un.",unitPrice:"2",qtdBuy:"4"},
    {name:"Brócolis",detail:"preço por cabeça",unitLabel:"cabeça",unitPrice:"7",qtdBuy:"1"},
    {name:"Cebola",detail:"preço por kg",unitLabel:"kg",unitPrice:"6",qtdBuy:"1"},
    {name:"Alho",detail:"preço por cabeça",unitLabel:"cabeça",unitPrice:"3",qtdBuy:"1"},
    {name:"Vagem",detail:"preço por 200g",unitLabel:"200g",unitPrice:"4",qtdBuy:"1"},
  ]},
  {cat:"Frutas",color:C.gold,items:[
    {name:"Banana",detail:"preço por cacho pequeno",unitLabel:"cacho",unitPrice:"8",qtdBuy:"1"},
    {name:"Maçã",detail:"preço por kg (≈6 unidades)",unitLabel:"kg",unitPrice:"12",qtdBuy:"1"},
    {name:"Laranja",detail:"preço por kg",unitLabel:"kg",unitPrice:"6",qtdBuy:"1"},
    {name:"Pera",detail:"preço por unidade",unitLabel:"un.",unitPrice:"3",qtdBuy:"4"},
    {name:"Mamão formosa (pequeno)",detail:"preço por unidade",unitLabel:"un.",unitPrice:"7",qtdBuy:"1"},
  ]},
  {cat:"Carboidratos — só almoço",color:C.purple,items:[
    {name:"Arroz integral",detail:"preço por kg",unitLabel:"kg",unitPrice:"8",qtdBuy:"1"},
    {name:"Feijão carioca",detail:"pacote 500g",unitLabel:"pct 500g",unitPrice:"6",qtdBuy:"1"},
    {name:"Lentilha",detail:"pacote 500g",unitLabel:"pct 500g",unitPrice:"7",qtdBuy:"1"},
    {name:"Batata-doce",detail:"preço por kg",unitLabel:"kg",unitPrice:"8",qtdBuy:"1"},
    {name:"Mandioca congelada",detail:"pacote 500g",unitLabel:"pct 500g",unitPrice:"7",qtdBuy:"1"},
    {name:"Pão 100% integral",detail:"preço por pacote",unitLabel:"pacote",unitPrice:"10",qtdBuy:"1"},
    {name:"Aveia em flocos finos",detail:"pacote 500g",unitLabel:"pct 500g",unitPrice:"8",qtdBuy:"1"},
  ]},
  {cat:"Básicos e temperos",color:C.blue,items:[
    {name:"Azeite extra virgem",detail:"frasco 250ml",unitLabel:"frasco",unitPrice:"18",qtdBuy:"1"},
    {name:"Canela em pó",detail:"preço por vidro",unitLabel:"vidro",unitPrice:"6",qtdBuy:"1"},
    {name:"Pasta de amendoim s/ açúcar",detail:"pote 450g",unitLabel:"pote",unitPrice:"18",qtdBuy:"1"},
    {name:"Amendoim torrado s/ sal",detail:"pacote 200g",unitLabel:"pct 200g",unitPrice:"7",qtdBuy:"1"},
    {name:"Castanha-do-pará",detail:"100g — máx. 3 un./dia",unitLabel:"100g",unitPrice:"10",qtdBuy:"1"},
    {name:"Leite desnatado",detail:"preço por litro",unitLabel:"litro",unitPrice:"5",qtdBuy:"1"},
    {name:"Café em pó",detail:"pacote 250g",unitLabel:"pct 250g",unitPrice:"12",qtdBuy:"1"},
    {name:"Mel puro (1 col. chá/dia — só manhã)",detail:"pote pequeno",unitLabel:"pote",unitPrice:"12",qtdBuy:"1"},
    {name:"Granola s/ açúcar (máx. 3 col. sopa/dia)",detail:"pacote 300g",unitLabel:"pct 300g",unitPrice:"14",qtdBuy:"1"},
    {name:"Barra de proteína >15g prot / <5g açúcar",detail:"preço por unidade — emergência",unitLabel:"un.",unitPrice:"10",qtdBuy:"2"},
    {name:"Eritritol (adoçante natural)",detail:"pacote 300g",unitLabel:"pct 300g",unitPrice:"18",qtdBuy:"1"},
  ]},
  {cat:"💧 Hidratação saborizada",color:"#0284C7",items:[
    {name:"Limão siciliano",detail:"preço por unidade",unitLabel:"un.",unitPrice:"2",qtdBuy:"6"},
    {name:"Hortelã fresca",detail:"preço por maço",unitLabel:"maço",unitPrice:"4",qtdBuy:"1"},
    {name:"Gengibre fresco",detail:"pedaço 100g",unitLabel:"100g",unitPrice:"5",qtdBuy:"1"},
    {name:"Chá de hibisco",detail:"preço por caixa (saquinhos)",unitLabel:"caixa",unitPrice:"8",qtdBuy:"1"},
    {name:"Chá verde",detail:"preço por caixa (saquinhos)",unitLabel:"caixa",unitPrice:"7",qtdBuy:"1"},
  ]},
];

function initPrices(){const o={};shopping.forEach((c,ci)=>c.items.forEach((it,ii)=>{o[`${ci}-${ii}`]=it.unitPrice;}));return o;}
function initQtds(){const o={};shopping.forEach((c,ci)=>c.items.forEach((it,ii)=>{o[`${ci}-${ii}`]=it.qtdBuy;}));return o;}

const drinkSchedule={
  treino:[
    {time:"5h30", v:"1 copo de água (300ml)", n:"ao acordar, em jejum — antes de qualquer coisa"},
    {time:"6h45", v:"1 copo de água (300ml)", n:"antes do pré-treino"},
    {time:"7h–8h", v:"750ml de água", n:"durante o treino — leve a garrafa sempre"},
    {time:"9h",   v:"Chá verde gelado (300ml)", n:"sem açúcar — acelera metabolismo"},
    {time:"10h",  v:"Água com limão + hortelã (300ml)", n:"0 cal — prepara para o lanche"},
    {time:"12h30",v:"1 copo de água (300ml)", n:"15 min antes do almoço"},
    {time:"15h",  v:"Água com gengibre + limão (300ml)", n:"anti-inflamatório — tarde"},
    {time:"17h",  v:"Chá de hibisco gelado (300ml)", n:"antioxidante — antes do jantar"},
    {time:"18h30",v:"1 copo de água (300ml)", n:"15 min antes do jantar"},
    {time:"20h",  v:"Chá de hibisco ou chá verde (300ml)", n:"noite — sem cafeína se tiver dificuldade pra dormir"},
  ],
  descanso:[
    {time:"6h",   v:"1 copo de água (300ml)", n:"ao acordar, em jejum — antes de qualquer coisa"},
    {time:"8h",   v:"1 copo de água (300ml)", n:"junto com o café da manhã"},
    {time:"10h",  v:"Chá verde gelado (300ml)", n:"sem açúcar"},
    {time:"12h",  v:"1 copo de água (300ml)", n:"15 min antes do almoço livre"},
    {time:"14h",  v:"Água com limão + hortelã (300ml)", n:"tarde — 0 cal"},
    {time:"16h",  v:"Chá de gengibre + limão (300ml)", n:"anti-inflamatório"},
    {time:"18h30",v:"1 copo de água (300ml)", n:"antes do jantar de reset"},
    {time:"20h",  v:"Chá de hibisco gelado (300ml)", n:"antioxidante — relaxa para dormir"},
  ],
};

/* ── PROGRESS BAR ─────────────────────────────────────────────────────── */
function TopBar(){
  const now=new Date();
  const wGone=Math.max(0,Math.floor((now-START)/(7*864e5)));
  const pct=Math.min((wGone/TOTAL_WEEKS)*100,100);
  const wLeft=Math.max(0,TOTAL_WEEKS-wGone);
  const phase=getPhaseNum(getCurrentWeek());
  const ph=phases[phase-1];
  return(
    <div style={{background:C.surface,borderBottom:`1px solid ${C.border}`,padding:"10px 16px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          <div style={{width:8,height:8,borderRadius:"50%",background:ph.color}}/>
          <span style={{fontSize:10,fontWeight:700,color:ph.color,fontFamily:F,letterSpacing:.5}}>{ph.name.toUpperCase()}</span>
          <span style={{fontSize:10,color:C.faint,fontFamily:F}}>semanas {ph.weeks}</span>
        </div>
        <span style={{fontSize:11,fontWeight:800,color:C.primary,fontFamily:F}}>{wLeft} sem. restantes</span>
      </div>
      <div style={{height:6,background:C.border,borderRadius:6,overflow:"hidden",position:"relative"}}>
        <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${C.primary},${C.sage})`,borderRadius:6,transition:"width .5s"}}/>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:3}}>
        <span style={{fontSize:8,color:C.faint,fontFamily:F}}>26 jul 2026 · Meta −20 kg</span>
        <span style={{fontSize:8,color:C.faint,fontFamily:F}}>31 dez 2026</span>
      </div>
    </div>
  );
}

function DrinksCard({training}){
  const schedule = training==="descanso" ? drinkSchedule.descanso : drinkSchedule.treino;
  const totalMl = schedule.reduce((s,d)=>{
    const m=d.v.match(/(\d+)ml/); return s+(m?parseInt(m[1]):0);
  },0);
  return(
    <div style={{background:C.surface,border:`1px solid #BAE6FD`,borderLeft:`3px solid #0284C7`,borderRadius:12,padding:14,boxShadow:"0 1px 3px rgba(0,0,0,0.04)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          <Ic.Droplet s={14} c="#0284C7"/>
          <span style={{fontSize:11,fontWeight:800,color:"#0284C7",fontFamily:F}}>Hidratação do dia</span>
        </div>
        <span style={{fontSize:10,fontWeight:700,color:"#0284C7",fontFamily:F}}>Meta: {totalMl}ml+</span>
      </div>
      {schedule.map((d,i)=>(
        <div key={i} style={{display:"flex",gap:10,padding:"5px 0",borderBottom:i<schedule.length-1?`1px solid ${C.border}`:"none",alignItems:"flex-start"}}>
          <span style={{fontSize:10,fontWeight:700,color:"#0284C7",fontFamily:F,minWidth:42,flexShrink:0}}>{d.time}</span>
          <div>
            <div style={{fontSize:11,fontWeight:600,color:C.text,fontFamily:F}}>{d.v}</div>
            {d.n&&<div style={{fontSize:10,color:C.faint,fontFamily:F,marginTop:1}}>{d.n}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── TAB PROGRESSO ────────────────────────────────────────────────────── */
function TabProgresso(){
  const [startW,setStartW]=useState("75");
  const [editSW,setEditSW]=useState(false);
  const [weights,setWeights]=useState({ago:"",set:"",out:"",nov:"",dez:""});
  const [editingKey,setEditingKey]=useState(null);
  const sw=parseFloat(startW)||75;
  const latestEntry=["dez","nov","out","set","ago"].find(k=>weights[k]!=="");
  const currentW=latestEntry?parseFloat(weights[latestEntry]):null;
  const totalLost=currentW?Math.max(0,sw-currentW):0;
  const remaining=Math.max(0,20-totalLost);
  const pct=Math.min((totalLost/20)*100,100);
  const wTarget=sw-20;

  return(
    <div style={{padding:"14px 14px",paddingBottom:40}}>
      {/* Hero card */}
      <div style={{background:`linear-gradient(135deg,${C.primary},${C.sage})`,borderRadius:16,padding:"20px 18px",marginBottom:14,color:"#fff",boxShadow:"0 4px 20px rgba(26,92,56,0.25)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
          <div>
            <div style={{fontSize:10,fontWeight:600,fontFamily:F,letterSpacing:2,opacity:.7,textTransform:"uppercase"}}>Missão</div>
            <div style={{fontSize:24,fontWeight:900,fontFamily:F,letterSpacing:-1,lineHeight:1.1,marginTop:2}}>−20 kg</div>
            <div style={{fontSize:11,fontFamily:F,opacity:.8,marginTop:2}}>até 31 de dezembro de 2026</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:10,fontWeight:600,fontFamily:F,opacity:.7,textTransform:"uppercase"}}>Eliminados</div>
            <div style={{fontSize:28,fontWeight:900,fontFamily:F,lineHeight:1}}>{totalLost.toFixed(1)}</div>
            <div style={{fontSize:10,fontFamily:F,opacity:.8}}>kg</div>
          </div>
        </div>
        <div style={{height:8,background:"rgba(255,255,255,0.25)",borderRadius:8,overflow:"hidden",marginBottom:8}}>
          <div style={{height:"100%",width:`${pct}%`,background:"#fff",borderRadius:8,transition:"width .5s"}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          <span style={{fontSize:10,fontFamily:F,opacity:.8}}>{pct.toFixed(0)}% concluído</span>
          <span style={{fontSize:10,fontFamily:F,opacity:.8}}>faltam {remaining.toFixed(1)} kg</span>
        </div>
      </div>

      {/* Peso inicial */}
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"14px 16px",marginBottom:14,boxShadow:"0 1px 4px rgba(0,0,0,0.05)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontSize:11,fontWeight:700,color:C.muted,fontFamily:F}}>Peso inicial · Meta</div>
            <div style={{display:"flex",gap:16,marginTop:4}}>
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:22,fontWeight:900,color:C.text,fontFamily:F}}>{sw.toFixed(1)}</div>
                <div style={{fontSize:9,color:C.faint,fontFamily:F}}>kg atual</div>
              </div>
              <div style={{display:"flex",alignItems:"center",color:C.faint}}>→</div>
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:22,fontWeight:900,color:C.primary,fontFamily:F}}>{wTarget.toFixed(1)}</div>
                <div style={{fontSize:9,color:C.faint,fontFamily:F}}>kg meta</div>
              </div>
            </div>
          </div>
          <button onClick={()=>setEditSW(true)} style={{background:C.mint,border:`1px solid ${C.borderMed}`,borderRadius:8,padding:"6px 12px",cursor:"pointer",display:"flex",alignItems:"center",gap:5}}>
            <Ic.Edit s={12} c={C.primary}/><span style={{fontSize:11,fontWeight:700,color:C.primary,fontFamily:F}}>Editar</span>
          </button>
        </div>
        {editSW&&(
          <div style={{marginTop:10,display:"flex",gap:8,alignItems:"center"}}>
            <span style={{fontSize:12,color:C.muted,fontFamily:F}}>Peso inicial:</span>
            <input type="number" value={startW} onChange={e=>setStartW(e.target.value)}
              style={{border:`1px solid ${C.primary}`,borderRadius:8,padding:"6px 10px",fontSize:14,fontWeight:700,fontFamily:F,color:C.text,width:80,outline:"none"}}/>
            <span style={{fontSize:12,color:C.muted,fontFamily:F}}>kg</span>
            <button onClick={()=>setEditSW(false)} style={{background:C.primary,border:"none",borderRadius:8,padding:"6px 12px",color:"#fff",fontSize:11,fontWeight:700,fontFamily:F,cursor:"pointer"}}>OK</button>
          </div>
        )}
      </div>

      {/* Marcos mensais */}
      <div style={{fontSize:10,fontWeight:700,color:C.faint,fontFamily:F,letterSpacing:2,textTransform:"uppercase",marginBottom:8}}>Marcos mensais</div>
      <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:20}}>
        {monthlyGoals.map((mg,i)=>{
          const targetW=(sw-mg.targetLoss).toFixed(1);
          const actual=weights[mg.key];
          const actualNum=actual?parseFloat(actual):null;
          const lost=actualNum?Math.max(0,sw-actualNum):null;
          const onTrack=lost!==null?lost>=mg.targetLoss:null;
          const isEditing=editingKey===mg.key;
          const phaseForMonth=[1,2,3,3,4][i];
          const ph=phases[phaseForMonth-1];
          return(
            <div key={mg.key} style={{background:C.surface,border:`1px solid ${onTrack===true?ph.color:onTrack===false?C.red:C.border}`,borderLeft:`4px solid ${ph.color}`,borderRadius:14,padding:"14px 16px",boxShadow:"0 1px 4px rgba(0,0,0,0.05)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
                    <span style={{fontSize:10,fontWeight:800,color:ph.color,fontFamily:F,letterSpacing:.5}}>{ph.name.toUpperCase()}</span>
                    <span style={{fontSize:10,color:C.faint,fontFamily:F}}>até {mg.end}</span>
                  </div>
                  <div style={{fontSize:16,fontWeight:800,color:C.text,fontFamily:F}}>{mg.month}</div>
                  <div style={{fontSize:11,color:C.muted,fontFamily:F,marginTop:2}}>
                    Meta: −{mg.targetLoss} kg cumulativo · chegar em {targetW} kg
                  </div>
                </div>
                <div style={{textAlign:"right"}}>
                  {onTrack===true&&<div style={{display:"flex",alignItems:"center",gap:4,color:C.primary}}><Ic.Check s={14} c={C.primary}/><span style={{fontSize:11,fontWeight:700,fontFamily:F}}>Batida!</span></div>}
                  {onTrack===false&&<div style={{display:"flex",alignItems:"center",gap:4,color:C.red}}><Ic.X s={14} c={C.red}/><span style={{fontSize:11,fontWeight:700,fontFamily:F}}>Abaixo</span></div>}
                  {actual&&<div style={{fontSize:20,fontWeight:900,color:onTrack?C.primary:C.red,fontFamily:F}}>{actualNum.toFixed(1)}<span style={{fontSize:10}}> kg</span></div>}
                  {actual&&<div style={{fontSize:10,color:C.faint,fontFamily:F}}>−{lost.toFixed(1)} kg</div>}
                </div>
              </div>
              <div style={{marginTop:10}}>
                {isEditing?(
                  <div style={{display:"flex",gap:8,alignItems:"center"}}>
                    <span style={{fontSize:12,color:C.muted,fontFamily:F}}>Meu peso:</span>
                    <input type="number" step="0.1" autoFocus defaultValue={actual}
                      onBlur={e=>{setWeights(p=>({...p,[mg.key]:e.target.value}));setEditingKey(null);}}
                      onKeyDown={e=>{if(e.key==="Enter"){setWeights(p=>({...p,[mg.key]:e.target.value}));setEditingKey(null);}}}
                      style={{border:`1px solid ${ph.color}`,borderRadius:8,padding:"5px 10px",fontSize:14,fontWeight:700,fontFamily:F,color:C.text,width:90,outline:"none"}}/>
                    <span style={{fontSize:12,color:C.muted,fontFamily:F}}>kg</span>
                  </div>
                ):(
                  <button onClick={()=>setEditingKey(mg.key)} style={{background:actual?C.mint:"#F8F9FA",border:`1px solid ${actual?C.borderMed:C.border}`,borderRadius:8,padding:"7px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:6,width:"100%"}}>
                    <Ic.Weight s={14} c={actual?C.primary:C.faint}/>
                    <span style={{fontSize:11,fontWeight:600,color:actual?C.primary:C.faint,fontFamily:F}}>
                      {actual?`Peso registrado: ${parseFloat(actual).toFixed(1)} kg — atualizar`:"Registrar meu peso no fim do mês"}
                    </span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legenda fases */}
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:14,boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
        <div style={{fontSize:10,fontWeight:700,color:C.faint,fontFamily:F,letterSpacing:2,textTransform:"uppercase",marginBottom:10}}>Fases do programa</div>
        {phases.map(ph=>(
          <div key={ph.id} style={{display:"flex",gap:10,padding:"7px 0",borderBottom:ph.id<4?`1px solid ${C.border}`:"none",alignItems:"flex-start"}}>
            <div style={{width:32,height:32,borderRadius:8,background:ph.bg,border:`1px solid ${ph.color}30`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <span style={{fontSize:11,fontWeight:900,color:ph.color,fontFamily:F}}>{ph.id}</span>
            </div>
            <div>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                <span style={{fontSize:12,fontWeight:800,color:ph.color,fontFamily:F}}>{ph.name}</span>
                <span style={{fontSize:10,color:C.faint,fontFamily:F}}>{ph.dates}</span>
              </div>
              <div style={{fontSize:11,color:C.muted,fontFamily:F,marginTop:1}}>{ph.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── TAB CARDÁPIO ─────────────────────────────────────────────────────── */
function TabCardapio({checked,setChecked}){
  const curPhase=getPhaseNum(getCurrentWeek());
  const [phase,setPhase]=useState(curPhase);
  const [activeDay,setActiveDay]=useState("seg");
  const ph=phases[phase-1];
  const d=days.find(x=>x.id===activeDay);
  const tc=d.training==="circuito"?C.primary:d.training==="hiit"?C.blue:C.slate;
  const dayMeals=getMeals(phase,activeDay);
  const totalKcal=dayMeals.reduce((s,m)=>s+m.kcal,0);
  const doneKcal=dayMeals.filter(m=>checked[`${phase}-${activeDay}-${m.id}`]).reduce((s,m)=>s+m.kcal,0);
  const donePct=Math.round((dayMeals.filter(m=>checked[`${phase}-${activeDay}-${m.id}`]).length/dayMeals.length)*100);
  const isRest=d.training==="descanso";
  const tl=isRest
    ?[{t:"8h",l:"Café",c:tc},{t:"10h30",l:"Lanche",c:tc},{t:"13h",l:"Almoço",c:tc},{t:"16h",l:"Lanche",c:tc},{t:"19h",l:"Jantar",c:C.red}]
    :[{t:"6h45",l:"Pré",c:tc},{t:"7h–8h",l:"Treino",c:C.gold},{t:"8h15",l:"Café",c:tc},{t:"10h30",l:"Lanche",c:tc},{t:"13h",l:"Almoço",c:tc},{t:"16h",l:"Lanche",c:tc},{t:"19h",l:"Jantar",c:C.red}];
  return(
    <div>
      {/* Phase selector */}
      <div style={{padding:"12px 14px 0"}}>
        <div style={{display:"flex",gap:6,overflowX:"auto",scrollbarWidth:"none"}}>
          {phases.map(p=>{
            const ac=p.id===phase;
            return(
              <button key={p.id} onClick={()=>setPhase(p.id)} style={{flex:"0 0 auto",padding:"6px 12px",borderRadius:10,cursor:"pointer",border:ac?`1.5px solid ${p.color}`:`1.5px solid ${C.border}`,background:ac?p.bg:C.surface,transition:"all .15s"}}>
                <div style={{fontSize:9,fontWeight:800,color:ac?p.color:C.faint,fontFamily:F,letterSpacing:.5}}>FASE {p.id}</div>
                <div style={{fontSize:10,fontWeight:700,color:ac?p.color:C.muted,fontFamily:F,marginTop:1}}>{p.name}</div>
                {p.id===curPhase&&<div style={{width:4,height:4,borderRadius:"50%",background:p.color,margin:"3px auto 0"}}/>}
              </button>
            );
          })}
        </div>
        <div style={{fontSize:10,color:ph.color,fontFamily:F,fontWeight:600,marginTop:6,padding:"4px 8px",background:ph.bg,borderRadius:8,display:"inline-block"}}>
          {ph.desc}
        </div>
      </div>

      {/* Day tabs */}
      <div style={{display:"flex",gap:5,padding:"10px 14px 0",overflowX:"auto",scrollbarWidth:"none"}}>
        {days.map(dy=>{
          const ac=dy.id===activeDay;
          const dc=dy.training==="circuito"?C.primary:dy.training==="hiit"?C.blue:C.slate;
          return(
            <button key={dy.id} onClick={()=>setActiveDay(dy.id)} style={{flex:"0 0 auto",padding:"6px 10px",borderRadius:8,cursor:"pointer",border:ac?`2px solid ${dc}`:`2px solid ${C.border}`,background:ac?dc+"18":C.surface,color:ac?dc:C.faint,fontSize:10,fontWeight:800,fontFamily:F,letterSpacing:.5,transition:"all .15s",textAlign:"center"}}>
              <div style={{display:"flex",justifyContent:"center"}}><TrainIcon type={dy.training} size={16} color={ac?dc:C.faint}/></div>
              <div style={{marginTop:2}}>{dy.label}</div>
            </button>
          );
        })}
      </div>

      {/* Day summary */}
      <div style={{padding:"10px 14px 0"}}>
        <div style={{background:tc+"10",border:`1px solid ${tc}25`,borderRadius:14,padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontSize:12,fontWeight:800,color:tc,fontFamily:F}}>
              {d.training==="circuito"?"Circuito na praia":d.training==="hiit"?"Caminhada HIIT":"Descanso total"}{!isRest&&" · 7h–8h"}
            </div>
            <div style={{fontSize:11,color:C.muted,fontFamily:F,marginTop:2}}>
              {isRest?"Sem treino — recuperação":`~${totalKcal} kcal · ${donePct}% concluído`}
            </div>
          </div>
          {!isRest&&<div style={{textAlign:"right"}}>
            <div style={{fontSize:9,color:C.faint,fontFamily:F}}>consumido</div>
            <div style={{fontSize:20,fontWeight:900,color:tc,fontFamily:F}}>{doneKcal}</div>
            <div style={{fontSize:9,color:C.faint,fontFamily:F}}>kcal</div>
          </div>}
        </div>
        <div style={{height:4,background:C.border,borderRadius:4,overflow:"hidden",marginTop:6}}>
          <div style={{height:"100%",width:`${donePct}%`,background:tc,borderRadius:4,transition:"width .3s"}}/>
        </div>
      </div>

      {/* Meals */}
      <div style={{padding:"10px 14px",display:"flex",flexDirection:"column",gap:8}}>
        {dayMeals.map(meal=>{
          const key=`${phase}-${activeDay}-${meal.id}`;
          const isDone=checked[key];
          const isNight=meal.id==="jt";
          return(
            <div key={meal.id} onClick={()=>setChecked(p=>({...p,[key]:!p[key]}))} style={{background:isDone?"#F9FAF9":C.surface,border:isDone?`1px solid ${C.border}`:isNight?`1px solid ${C.red}25`:`1px solid ${C.border}`,borderLeft:`3px solid ${isDone?C.border:isNight?C.red:tc}`,borderRadius:12,padding:"11px 12px 11px 14px",cursor:"pointer",opacity:isDone?.55:1,transition:"all .15s",boxShadow:isDone?"none":"0 1px 3px rgba(0,0,0,0.04)"}}>
              <div style={{display:"flex",gap:10}}>
                <div style={{width:32,height:32,borderRadius:8,background:isDone?"#F1F5F1":isNight?C.redLight:tc+"15",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <MealIcon id={meal.icon} size={18} color={isDone?C.faint:isNight?C.red:tc}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                    <div>
                      <div style={{fontSize:12,fontWeight:700,color:isDone?C.faint:isNight?C.red:C.text,fontFamily:F}}>{meal.label}</div>
                      <div style={{fontSize:10,color:C.faint,fontFamily:F}}>{meal.time}</div>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontSize:12,fontWeight:700,color:isDone?C.faint:C.muted,fontFamily:F}}>~{meal.kcal}</div>
                        <div style={{fontSize:8,color:C.faint,fontFamily:F}}>kcal</div>
                      </div>
                      <div style={{width:20,height:20,borderRadius:"50%",border:isDone?`2px solid ${tc}`:`2px solid ${C.border}`,background:isDone?tc:"transparent",display:"flex",alignItems:"center",justifyContent:"center"}}>
                        {isDone&&<Ic.Check s={10} c="#fff"/>}
                      </div>
                    </div>
                  </div>
                  {meal.items.map((it,ii)=><div key={ii} style={{fontSize:12,color:isDone?C.faint:C.muted,display:"flex",gap:5,lineHeight:1.5,fontFamily:F}}><span style={{color:C.border}}>·</span>{it}</div>)}
                  {meal.warn.map((w,ii)=><div key={ii} style={{fontSize:11,color:C.red,fontWeight:700,display:"flex",gap:5,marginTop:3,fontFamily:F}}><Ic.X s={11} c={C.red}/>{w}</div>)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Timeline */}
      <div style={{padding:"0 14px 16px"}}>
        <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:14}}>
          <div style={{fontSize:9,color:C.faint,fontFamily:F,letterSpacing:2,textTransform:"uppercase",marginBottom:10}}>Horários do dia</div>
          <div style={{display:"flex",alignItems:"center"}}>
            {tl.map((item,i,arr)=>(
              <div key={i} style={{display:"flex",alignItems:"center",flex:i<arr.length-1?1:0}}>
                <div style={{textAlign:"center",minWidth:34}}>
                  <div style={{width:7,height:7,borderRadius:"50%",background:item.c,margin:"0 auto 3px"}}/>
                  <div style={{fontSize:8,color:item.c,fontWeight:700,fontFamily:F,lineHeight:1.3}}>{item.t}</div>
                  <div style={{fontSize:8,color:C.faint,fontFamily:F,lineHeight:1.3}}>{item.l}</div>
                </div>
                {i<arr.length-1&&<div style={{flex:1,height:1,background:C.border,margin:"0 2px",marginBottom:14}}/>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bebidas do dia */}
      <div style={{padding:"0 14px 16px"}}>
        <DrinksCard training={d.training}/>
      </div>
    </div>
  );
}

/* ── TAB TREINO ───────────────────────────────────────────────────────── */
function TabTreino(){
  const [open,setOpen]=useState(null);
  return(
    <div style={{padding:"14px 14px",paddingBottom:40}}>
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        {[{l:"Circuito",s:"Seg·Qua·Sáb",c:C.primary,bg:C.mint,t:"circuito"},{l:"HIIT",s:"Ter·Qui·Sex",c:C.blue,bg:C.blueLight,t:"hiit"},{l:"Descanso",s:"Domingo",c:C.slate,bg:C.slateLight,t:"descanso"}].map((x,i)=>(
          <div key={i} style={{flex:1,background:x.bg,border:`1px solid ${x.c}25`,borderRadius:14,padding:"12px 8px",textAlign:"center"}}>
            <div style={{display:"flex",justifyContent:"center",marginBottom:2}}><TrainIcon type={x.t} size={24} color={x.c}/></div>
            <div style={{fontSize:12,fontWeight:800,color:x.c,fontFamily:F,marginTop:4}}>{x.l}</div>
            <div style={{fontSize:10,color:C.muted,fontFamily:F,marginTop:1}}>{x.s}</div>
          </div>
        ))}
      </div>

      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:14,marginBottom:14,boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
        <div style={{fontSize:11,fontWeight:800,color:C.text,fontFamily:F,marginBottom:10}}>Orientações gerais</div>
        {[
          {I:<Ic.Clock2 s={18} c={C.gold}/>,t:"Treino: 7h às 8h (1 hora exata) — todo dia menos domingo"},
          {I:<Ic.Banana s={18} c={C.primary}/>,t:"Pré-treino 6h45: ½ banana (HIIT) ou banana inteira (Circuito) + café"},
          {I:<Ic.Egg s={18} c={C.gold}/>,t:"Pós-treino imediato: 3 ovos — janela anabólica de 30 minutos"},
          {I:<Ic.Droplet s={18} c={C.blue}/>,t:"Levar 750ml de água para cada sessão de treino"},
          {I:<Ic.Shoe s={18} c={C.sage}/>,t:"Treinar descalça na areia sempre que possível — +30% esforço muscular"},
          {I:<Ic.TrendUp2 s={18} c={C.primary}/>,t:"Progredir a cada 2 semanas: +1 série ou +2 repetições obrigatório"},
          {I:<Ic.Zzz s={18} c={C.slate}/>,t:"Domingo é recuperação total — o músculo cresce no descanso"},
        ].map((r,i,arr)=>(
          <div key={i} style={{display:"flex",gap:12,padding:"7px 0",borderBottom:i<arr.length-1?`1px solid ${C.border}`:"none",alignItems:"center"}}>
            <div style={{width:30,height:30,borderRadius:8,background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{r.I}</div>
            <span style={{fontSize:12,color:C.muted,fontFamily:F,lineHeight:1.5,flex:1}}>{r.t}</span>
          </div>
        ))}
      </div>

      <div style={{fontSize:9,color:C.faint,fontFamily:F,letterSpacing:2,textTransform:"uppercase",marginBottom:8}}>Programação diária</div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {trainingDays.map((td,i)=>{
          const isOpen=open===i;
          return(
            <div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderLeft:`3px solid ${td.color}`,borderRadius:14,overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
              <div onClick={()=>setOpen(isOpen?null:i)} style={{padding:"13px 14px",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{display:"flex",gap:10,alignItems:"center"}}>
                  <div style={{width:38,height:38,borderRadius:10,background:td.bg,border:`1px solid ${td.color}25`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>
                    <TrainIcon type={td.type} size={20} color={td.color}/>
                  </div>
                  <div>
                    <div style={{fontSize:12,fontWeight:800,color:C.text,fontFamily:F}}>{td.day}</div>
                    <div style={{fontSize:11,color:td.color,fontFamily:F}}>{td.focus}</div>
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:11,color:C.muted,fontFamily:F}}>{td.h}</span>
                  <Ic.Down s={14} c={C.faint} open={isOpen}/>
                </div>
              </div>
              {isOpen&&(
                <div style={{padding:"0 14px 14px",borderTop:`1px solid ${C.border}`}}>
                  <div style={{fontSize:9,color:C.faint,fontFamily:F,letterSpacing:1,textTransform:"uppercase",margin:"10px 0 6px"}}>Exercícios</div>
                  {td.ex.map((ex,j)=>(
                    <div key={j} style={{display:"flex",gap:8,padding:"5px 0",borderBottom:j<td.ex.length-1?`1px solid ${C.border}`:"none"}}>
                      <span style={{fontSize:11,color:td.color,fontWeight:800,minWidth:18,textAlign:"right",fontFamily:F}}>{td.type!=="descanso"?`${j+1}.`:"·"}</span>
                      <span style={{fontSize:12,color:C.muted,fontFamily:F}}>{ex}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── TAB COMPRAS ──────────────────────────────────────────────────────── */
function TabCompras({cartChecked,setCartChecked}){
  const [prices,setPrices]=useState(initPrices);
  const [qtds,  setQtds]  =useState(initQtds);
  const [editKey,setEditKey]=useState(null);
  const [history,setHistory]=useState([]);
  const [weekName,setWeekName]=useState("");
  const [editWN,setEditWN]=useState(false);

  // Calcula total de um item: unitPrice × qtdBuy
  function itemTotal(ci,ii){
    const p=parseFloat((prices[`${ci}-${ii}`]||"0").replace(",","."));
    const q=parseFloat((qtds[`${ci}-${ii}`]||"0").replace(",","."));
    return isNaN(p*q)?0:p*q;
  }
  const totalReal=shopping.reduce((s,_,ci)=>s+shopping[ci].items.reduce((ss,__,ii)=>ss+itemTotal(ci,ii),0),0);
  const doneReal =shopping.reduce((s,_,ci)=>s+shopping[ci].items.reduce((ss,__,ii)=>cartChecked[`${ci}-${ii}`]?ss+itemTotal(ci,ii):ss,0),0);
  const totalItems=shopping.reduce((s,c)=>s+c.items.length,0);
  const doneCount =shopping.reduce((s,c,ci)=>s+c.items.filter((_,ii)=>cartChecked[`${ci}-${ii}`]).length,0);
  const catTotals =shopping.map((cat,ci)=>({...cat,total:cat.items.reduce((s,_,ii)=>s+itemTotal(ci,ii),0)}));
  const pct=totalItems>0?Math.round((doneCount/totalItems)*100):0;

  function closeWeek(){
    const label=weekName.trim()||`Semana ${history.length+1}`;
    setHistory(h=>[...h,{label,total:totalReal.toFixed(2),date:new Date().toLocaleDateString("pt-BR")}]);
    setCartChecked({});setPrices(initPrices());setQtds(initQtds());setWeekName("");setEditWN(false);
  }

  const inp={background:"#F0FDF4",border:`1px solid #A7F3D0`,borderRadius:7,padding:"3px 6px",fontSize:12,color:C.text,fontWeight:700,fontFamily:F,outline:"none"};

  return(
    <div style={{padding:"14px 14px",paddingBottom:40}}>
      {/* Header card */}
      <div style={{background:`linear-gradient(135deg,${C.primary},${C.sage})`,borderRadius:16,padding:"18px 16px",marginBottom:12,color:"#fff",boxShadow:"0 4px 16px rgba(26,92,56,0.2)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
          <div>
            <div style={{fontSize:10,fontWeight:600,fontFamily:F,letterSpacing:2,opacity:.7,textTransform:"uppercase"}}>Lista semanal</div>
            <div style={{fontSize:13,fontWeight:700,fontFamily:F,marginTop:3}}>{doneCount} de {totalItems} itens comprados</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:9,opacity:.7,fontFamily:F}}>total calculado</div>
            <div style={{fontSize:26,fontWeight:900,fontFamily:F,lineHeight:1}}>R${totalReal.toFixed(2).replace(".",",")}</div>
          </div>
        </div>
        <div style={{height:6,background:"rgba(255,255,255,0.25)",borderRadius:6,overflow:"hidden",marginBottom:5}}>
          <div style={{height:"100%",width:`${pct}%`,background:"#fff",borderRadius:6,transition:"width .3s"}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          <span style={{fontSize:10,opacity:.8,fontFamily:F}}>Comprado: R${doneReal.toFixed(2).replace(".",",")}</span>
          <span style={{fontSize:10,fontWeight:800,fontFamily:F}}>{pct}%</span>
        </div>
      </div>

      {/* Breakdown por categoria */}
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:14,marginBottom:12,boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
        <div style={{fontSize:10,fontWeight:700,color:C.faint,fontFamily:F,letterSpacing:2,textTransform:"uppercase",marginBottom:8}}>Gasto por categoria</div>
        {catTotals.map((cat,i)=>(
          <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"5px 0",borderBottom:i<catTotals.length-1?`1px solid ${C.border}`:"none"}}>
            <span style={{fontSize:11,color:C.muted,fontFamily:F}}>{cat.cat}</span>
            <span style={{fontSize:12,fontWeight:700,color:cat.color,fontFamily:F}}>R${cat.total.toFixed(2).replace(".",",")}</span>
          </div>
        ))}
        <div style={{display:"flex",justifyContent:"space-between",padding:"8px 0 0",borderTop:`1px solid ${C.border}`,marginTop:4}}>
          <span style={{fontSize:12,fontWeight:800,color:C.text,fontFamily:F}}>Total</span>
          <span style={{fontSize:14,fontWeight:900,color:C.primary,fontFamily:F}}>R${totalReal.toFixed(2).replace(".",",")}</span>
        </div>
      </div>

      {/* Fechar semana */}
      <div style={{background:C.blueLight,border:`1px solid ${C.blue}30`,borderRadius:14,padding:12,marginBottom:14,display:"flex",gap:10,alignItems:"center"}}>
        <div style={{flex:1}}>
          {editWN?(
            <input autoFocus value={weekName} onChange={e=>setWeekName(e.target.value)} onBlur={()=>setEditWN(false)} placeholder="Nome da semana (ex: Semana 1 — ago)" style={{...inp,background:"#fff",border:`1px solid ${C.blue}`,fontSize:11,padding:"5px 8px",width:"100%"}}/>
          ):(
            <div onClick={()=>setEditWN(true)} style={{cursor:"pointer"}}>
              <div style={{fontSize:11,fontWeight:700,color:C.blue,fontFamily:F}}>{weekName||"Clique para nomear esta semana"}</div>
              <div style={{fontSize:10,color:C.faint,fontFamily:F}}>Salva o gasto e reinicia a lista</div>
            </div>
          )}
        </div>
        <button onClick={closeWeek} style={{background:C.blue,border:"none",borderRadius:10,padding:"8px 14px",color:"#fff",fontWeight:800,fontSize:11,fontFamily:F,cursor:"pointer",flexShrink:0,display:"flex",alignItems:"center",gap:5}}>
          <Ic.Check s={12} c="#fff"/>Fechar semana
        </button>
      </div>

      {/* Lista editável com preço unitário × qtd */}
      {shopping.map((cat,ci)=>(
        <div key={ci} style={{marginBottom:12}}>
          <div style={{fontSize:12,fontWeight:800,color:cat.color,fontFamily:F,marginBottom:6,display:"flex",alignItems:"center",gap:6}}>
            {catIcons[cat.cat]?<div style={{width:22,height:22,borderRadius:6,background:cat.color+"15",display:"flex",alignItems:"center",justifyContent:"center"}}>{React.createElement(catIcons[cat.cat],{s:13,c:cat.color})}</div>:null}
            {cat.cat}
          </div>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
            {cat.items.map((item,ii)=>{
              const key=`${ci}-${ii}`;
              const isDone=cartChecked[key];
              const isEP=editKey===`p-${key}`;
              const isEQ=editKey===`q-${key}`;
              const iTotal=itemTotal(ci,ii);
              return(
                <div key={ii} style={{borderBottom:ii<cat.items.length-1?`1px solid ${C.border}`:"none",background:isDone?"#F8FAF8":C.surface,transition:"background .15s"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,padding:"10px 12px"}}>
                    {/* Checkbox */}
                    <div onClick={()=>setCartChecked(p=>({...p,[key]:!p[key]}))} style={{width:20,height:20,borderRadius:6,flexShrink:0,border:isDone?`2px solid ${cat.color}`:`2px solid ${C.borderMed}`,background:isDone?cat.color:"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                      {isDone&&<Ic.Check s={11} c="#fff"/>}
                    </div>
                    {/* Nome + detalhe */}
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:12,color:isDone?C.faint:C.text,textDecoration:isDone?"line-through":"none",fontWeight:600,fontFamily:F,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{item.name}</div>
                      <div style={{fontSize:10,color:C.faint,fontFamily:F}}>{item.detail}</div>
                    </div>
                    {/* Total do item */}
                    <div style={{textAlign:"right",flexShrink:0}}>
                      <div style={{fontSize:13,fontWeight:900,color:isDone?C.faint:cat.color,fontFamily:F}}>R${iTotal.toFixed(2).replace(".",",")}</div>
                      <div style={{fontSize:8,color:C.faint,fontFamily:F}}>total</div>
                    </div>
                  </div>
                  {/* Linha editável: preço unitário e quantidade */}
                  <div style={{display:"flex",gap:6,padding:"0 12px 10px 40px"}}>
                    {/* Preço unitário */}
                    <div style={{flex:1}}>
                      <div style={{fontSize:9,color:C.faint,fontFamily:F,marginBottom:2}}>Preço/{item.unitLabel}</div>
                      {isEP?(
                        <div style={{display:"flex",alignItems:"center",gap:3}}>
                          <span style={{fontSize:11,color:C.muted,fontFamily:F}}>R$</span>
                          <input autoFocus type="number" step="0.01" min="0" value={prices[key]||""} onChange={e=>setPrices(p=>({...p,[key]:e.target.value}))} onBlur={()=>setEditKey(null)} style={{...inp,width:70,textAlign:"right"}}/>
                        </div>
                      ):(
                        <div onClick={()=>setEditKey(`p-${key}`)} style={{display:"inline-flex",alignItems:"center",gap:4,background:C.mint,border:`1px solid ${C.borderMed}`,borderRadius:6,padding:"3px 8px",cursor:"pointer"}}>
                          <span style={{fontSize:11,fontWeight:700,color:C.primary,fontFamily:F}}>R${(prices[key]||"0").replace(".",",")}</span>
                          <Ic.Edit s={10} c={C.primary}/>
                        </div>
                      )}
                    </div>
                    {/* Quantidade */}
                    <div style={{flex:1}}>
                      <div style={{fontSize:9,color:C.faint,fontFamily:F,marginBottom:2}}>Qtd ({item.unitLabel})</div>
                      {isEQ?(
                        <input autoFocus type="number" step="0.1" min="0" value={qtds[key]||""} onChange={e=>setQtds(p=>({...p,[key]:e.target.value}))} onBlur={()=>setEditKey(null)} style={{...inp,width:70}}/>
                      ):(
                        <div onClick={()=>setEditKey(`q-${key}`)} style={{display:"inline-flex",alignItems:"center",gap:4,background:C.blueLight,border:`1px solid ${C.blue}30`,borderRadius:6,padding:"3px 8px",cursor:"pointer"}}>
                          <span style={{fontSize:11,fontWeight:700,color:C.blue,fontFamily:F}}>{qtds[key]||item.qtdBuy} {item.unitLabel}</span>
                          <Ic.Edit s={10} c={C.blue}/>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Histórico */}
      {history.length>0&&(
        <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:14,marginBottom:12,boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
          <div style={{fontSize:10,fontWeight:700,color:C.faint,fontFamily:F,letterSpacing:2,textTransform:"uppercase",marginBottom:10}}>Histórico de gastos</div>
          {history.map((h,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:i<history.length-1?`1px solid ${C.border}`:"none"}}>
              <div>
                <div style={{fontSize:12,fontWeight:600,color:C.text,fontFamily:F}}>{h.label}</div>
                <div style={{fontSize:10,color:C.faint,fontFamily:F}}>{h.date}</div>
              </div>
              <div style={{fontSize:15,fontWeight:900,color:C.primary,fontFamily:F}}>R${String(h.total).replace(".",",")}</div>
            </div>
          ))}
          <div style={{marginTop:10,paddingTop:10,borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between"}}>
            <span style={{fontSize:12,fontWeight:800,color:C.text,fontFamily:F}}>Média semanal</span>
            <span style={{fontSize:13,fontWeight:900,color:C.blue,fontFamily:F}}>R${(history.reduce((s,h)=>s+parseFloat(h.total),0)/history.length).toFixed(2).replace(".",",")}</span>
          </div>
        </div>
      )}

      {/* Doce com consciência */}
      <div style={{background:"#FEF3C7",border:"1px solid #FDE68A",borderRadius:14,padding:14,marginBottom:10}}>
        <div style={{fontSize:11,fontWeight:800,color:C.gold,fontFamily:F,marginBottom:8}}>🍯 Doce com consciência</div>
        {[
          {t:"Mel: máx. 1 col. chá/dia · SOMENTE de manhã no café · nunca à noite",w:false},
          {t:"Eritritol: adoçante natural sem impacto glicêmico — pode usar à vontade",w:false},
          {t:"Granola: máx. 3 col. sopa com iogurte · escolha sem açúcar adicionado",w:false},
          {t:"Dor de cabeça por ausência de açúcar: passa em 7–10 dias de adaptação",w:false},
          {t:"Barra de proteína: só emergência (viagem, correria) — não substitui refeição",w:false},
          {t:"Barra de cereal: EVITAR — muito açúcar para quem tem resistência à insulina",w:true},
        ].map((r,i)=>(
          <div key={i} style={{fontSize:11,color:r.w?C.red:"#78350F",fontWeight:r.w?700:400,fontFamily:F,lineHeight:1.7,display:"flex",gap:6}}>
            <span style={{color:r.w?C.red:C.gold}}>→</span><span>{r.t}</span>
          </div>
        ))}
      </div>
      {/* Dicas compra */}
      <div style={{background:C.goldLight,border:`1px solid ${C.gold}30`,borderRadius:14,padding:14}}>
        <div style={{fontSize:11,fontWeight:800,color:C.gold,fontFamily:F,marginBottom:6}}>💡 Dicas de compra</div>
        {["Compre na feira — 30% mais barato que supermercado","Iogurte: 0g de açúcar adicionado no rótulo","Pão integral: 1º ingrediente deve ser 'farinha integral'","Frango, peixe e lombo: congele no mesmo dia da compra","Castanha-do-pará: máximo 3 unidades por dia"].map((t,i)=>(
          <div key={i} style={{fontSize:11,color:"#78350F",fontFamily:F,lineHeight:1.6,display:"flex",gap:6}}><span>→</span><span>{t}</span></div>
        ))}
      </div>
    </div>
  );
}

/* ── MAIN ─────────────────────────────────────────────────────────────── */
export default function Dashboard(){
  useEffect(()=>{
    const link=document.createElement("link");
    link.href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap";
    link.rel="stylesheet";
    document.head.appendChild(link);
  },[]);

  const [tab,setTab]=useState("progresso");
  const [mealChecked,setMealChecked]=useState({});
  const [cartChecked,setCartChecked]=useState({});

  const tabs=[
    {id:"progresso",label:"Progresso",Icon:Ic.Progress},
    {id:"cardapio", label:"Cardápio", Icon:Ic.Meal},
    {id:"treino",   label:"Treino",   Icon:Ic.Train},
    {id:"compras",  label:"Compras",  Icon:Ic.Cart},
  ];

  const week=getCurrentWeek();
  const ph=phases[getPhaseNum(week)-1];

  return(
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:F,color:C.text,paddingBottom:60}}>
      <FontLoader/>

      {/* Header */}
      <div style={{background:C.surface,borderBottom:`1px solid ${C.border}`,padding:"16px 16px 12px",boxShadow:"0 1px 6px rgba(0,0,0,0.04)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:9,fontWeight:700,color:C.faint,fontFamily:F,letterSpacing:3,textTransform:"uppercase",marginBottom:3}}>Plano de saúde · Cacau</div>
            <h1 style={{fontSize:22,fontWeight:900,color:C.text,fontFamily:F,letterSpacing:-0.8,lineHeight:1}}>Minha Rotina</h1>
          </div>
          <div style={{textAlign:"right",background:ph.bg,border:`1px solid ${ph.color}25`,borderRadius:10,padding:"7px 11px"}}>
            <div style={{fontSize:16,fontWeight:900,color:ph.color,fontFamily:F,lineHeight:1}}>−20 kg</div>
            <div style={{fontSize:9,color:ph.color,fontFamily:F,opacity:.8}}>até dez/31</div>
          </div>
        </div>
      </div>

      <TopBar/>

      {/* Tabs */}
      <div style={{background:C.surface,borderBottom:`1px solid ${C.border}`,display:"flex"}}>
        {tabs.map(t=>{
          const ac=tab===t.id;
          return(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,padding:"10px 0",border:"none",background:"transparent",borderBottom:ac?`2.5px solid ${C.primary}`:"2.5px solid transparent",color:ac?C.primary:C.faint,cursor:"pointer",transition:"all .15s",marginBottom:-1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
              <t.Icon s={17} c={ac?C.primary:C.faint}/>
              <span style={{fontSize:9,fontWeight:ac?800:600,fontFamily:F,letterSpacing:.3}}>{t.label}</span>
            </button>
          );
        })}
      </div>

      {tab==="progresso"&&<TabProgresso/>}
      {tab==="cardapio" &&<TabCardapio checked={mealChecked} setChecked={setMealChecked}/>}
      {tab==="treino"   &&<TabTreino/>}
      {tab==="compras"  &&<TabCompras cartChecked={cartChecked} setCartChecked={setCartChecked}/>}
    </div>
  );
}
