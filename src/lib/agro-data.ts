// Data behind the /agro charts. Every number comes from the AgroIndex MCP (internally "AgroPredict"),
// pulled on 2026-12-02 (SIPSA daily bulletin to 2026-11-27, weekly bulletin
// week of 2026-11-09). Wholesale prices, COP per kg unless `unit` says
// otherwise. Left out on purpose: series that look mis-recorded (apio,
// acelga, calabaza, calabacín: per-unit prices filed as per-kg; piernas de
// pollo: −52% year on year) and duplicated series (papa superior = papa
// pastusa, plátano maduro = plátano verde).

export type IconName =
  | "aguacate" | "tomate" | "papa" | "cebolla" | "limon" | "brocoli" | "mango"
  | "platano" | "zanahoria" | "vaina" | "lechuga" | "fruta" | "uva" | "melon"
  | "pollo" | "huevo" | "pescado" | "res" | "cerdo" | "yuca" | "mazorca" | "hierba";

export const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
export const MONTHS_LONG = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

/* ------------------------------------------------------------------ season */

export type Season = {
  product: string;
  icon: IconName;
  market: string;
  /** Monthly seasonal index, % above (+) or below (−) trend, Jan..Dec. */
  index: number[];
  /** 0–1: how much of the price movement month-of-year explains. */
  strength: number;
  years: number;
  windows: string[];
};

export const SEASONS: Season[] = [
  {
    product: "Mango Tommy", icon: "mango", market: "Corabastos",
    index: [-45.8, -16.9, 7.4, -4.9, -13.8, -16.9, 42.8, 83.4, 109.4, 50.1, -22.4, -52.5],
    strength: 0.8, years: 9,
    windows: ["Sube 147% de junio a septiembre (10 de 10 años).", "Cae 78% de septiembre a diciembre (9 de 9 años)."],
  },
  {
    product: "Aguacate", icon: "aguacate", market: "Central Mayorista de Antioquia",
    index: [7.4, 12.8, 23.2, 31.7, 3.3, -20.2, -38.2, -24.0, -5.3, 18.6, 11.6, 4.8],
    strength: 0.69, years: 9,
    windows: ["Sube 101% de julio a octubre (10 de 10 años).", "Cae 52% de abril a julio (9 de 9 años)."],
  },
  {
    product: "Limón Tahití", icon: "limon", market: "Corabastos",
    index: [-19.9, -18.0, 38.5, 63.0, -3.9, -41.9, -39.8, -2.5, 61.5, 48.5, 13.7, -24.5],
    strength: 0.62, years: 9,
    windows: ["Sube 181% de junio a septiembre (10 de 10 años).", "Cae 63% de abril a julio (9 de 9 años)."],
  },
  {
    product: "Brócoli", icon: "brocoli", market: "Corabastos",
    index: [17.2, 6.0, 24.7, -8.8, 42.3, 42.3, 10.9, -13.8, -19.6, -29.8, -25.6, -13.0],
    strength: 0.36, years: 7,
    windows: ["Sube 86% de noviembre a mayo (7 de 7 años).", "Cae 50% de junio a octubre (9 de 9 años)."],
  },
  {
    product: "Zanahoria", icon: "zanahoria", market: "Corabastos",
    index: [1.3, -7.9, -14.1, 7.7, 24.9, 24.5, 22.9, 2.5, 0.9, -14.1, -19.9, -15.0],
    strength: 0.28, years: 9,
    windows: ["Sube 68% de noviembre a mayo (8 de 9 años).", "Cae 40% de junio a noviembre (10 de 10 años)."],
  },
  {
    product: "Tomate chonto", icon: "tomate", market: "Corabastos",
    index: [22.4, 16.5, 3.0, 26.1, -5.2, -10.7, -4.3, 0.8, -8.1, -15.2, -12.4, -3.2],
    strength: 0.2, years: 7,
    windows: ["Sube 64% de octubre a enero (7 de 8 años).", "Cae 20% de mayo a octubre (6 de 8 años)."],
  },
  {
    product: "Papa pastusa", icon: "papa", market: "Corabastos",
    index: [-1.0, 7.4, 11.2, 25.2, 15.5, -6.6, -13.7, -10.0, -9.6, -10.1, -2.8, 2.0],
    strength: 0.16, years: 7,
    windows: ["Sube 47% de septiembre a marzo (7 de 7 años).", "Cae 31% de abril a octubre (5 de 7 años)."],
  },
  {
    product: "Pechuga de pollo", icon: "pollo", market: "Central Mayorista de Antioquia",
    index: [-3.6, -2.7, 1.6, -1.4, -0.2, 4.3, 1.4, -0.4, 2.7, 3.1, -1.5, -3.1],
    strength: 0.15, years: 7,
    windows: ["Sube 15% de enero a junio (7 de 8 años)."],
  },
  {
    product: "Huevo rojo A", icon: "huevo", market: "Corabastos",
    index: [-2.0, -2.5, -0.5, 3.3, 5.5, 0.5, -3.2, -3.3, -2.0, -0.1, 1.4, 3.5],
    strength: 0.13, years: 7,
    windows: ["Sube 16% de enero a mayo (7 de 7 años).", "Cae 7% de mayo a agosto (6 de 8 años)."],
  },
  {
    product: "Habichuela", icon: "vaina", market: "Corabastos",
    index: [20.9, -10.9, 7.6, -10.3, 6.3, 2.0, -1.4, 0.3, 4.1, 2.3, -3.8, -12.5],
    strength: 0.11, years: 9,
    windows: ["Sube 28% de diciembre a enero (9 de 9 años).", "Cae 26% de enero a febrero (8 de 9 años)."],
  },
  {
    product: "Plátano hartón verde", icon: "platano", market: "Corabastos",
    index: [-5.0, -2.6, 13.7, 6.8, -1.8, -6.7, -4.7, -5.8, 6.0, 4.9, -2.0, -0.7],
    strength: 0.09, years: 9,
    windows: ["Sube 16% de julio a octubre (9 de 10 años).", "Cae 13% de abril a julio (8 de 9 años)."],
  },
  {
    product: "Cebolla cabezona blanca", icon: "cebolla", market: "Corabastos",
    index: [-4.0, -2.2, -24.0, -11.6, -1.7, 8.7, 35.3, 16.5, 5.9, -3.9, -7.6, 0.1],
    strength: 0.02, years: 9,
    windows: ["Sube 52% de mayo a julio (8 de 9 años).", "Cae 28% de septiembre a marzo (7 de 9 años)."],
  },
];

/* ------------------------------------------------------------------ movers */

export type Mover = {
  name: string;
  icon: IconName;
  price: number;
  unit?: "u";
  ch4: number;
  ch13: number | null;
  ch52: number | null;
};

export type MoverGroup = {
  id: string;
  label: string;
  icon: IconName;
  market: string;
  insight: string;
  up: Mover[];
  down: Mover[];
};

export const MOVERS_AS_OF = "semana del 9 nov 2026";

export const MOVER_GROUPS: MoverGroup[] = [
  {
    id: "verduras", label: "Verduras", icon: "brocoli", market: "Corabastos, Bogotá",
    insight: "El brócoli sube 58% en la época del año en que suele estar más barato. La habichuela cae 61%: en cada uno de los últimos 9 años subió en enero.",
    up: [
      { name: "Brócoli", icon: "brocoli", price: 5229, ch4: 57.8, ch13: 59.5, ch52: 130.9 },
      { name: "Lechuga crespa verde", icon: "lechuga", price: 4549, ch4: 53.1, ch13: 13.7, ch52: 38.5 },
      { name: "Pepino de rellenar", icon: "vaina", price: 4805, ch4: 50.6, ch13: 122.3, ch52: 104.7 },
      { name: "Lechuga Batavia", icon: "lechuga", price: 2871, ch4: 49.8, ch13: 31.2, ch52: 111.0 },
      { name: "Arveja verde pastusa", icon: "vaina", price: 7046, ch4: 49.0, ch13: 14.9, ch52: 58.6 },
      { name: "Ahuyama", icon: "melon", price: 4585, ch4: 40.7, ch13: 106.8, ch52: 136.3 },
    ],
    down: [
      { name: "Habichuela", icon: "vaina", price: 2608, ch4: -61.4, ch13: -18.0, ch52: 29.6 },
      { name: "Repollo morado", icon: "lechuga", price: 1157, ch4: -35.4, ch13: -48.6, ch52: 6.1 },
      { name: "Repollo verde", icon: "lechuga", price: 817, ch4: -32.9, ch13: -68.1, ch52: -39.2 },
      { name: "Cebolla cabezona blanca", icon: "cebolla", price: 1538, ch4: -27.1, ch13: -41.9, ch52: 8.7 },
      { name: "Remolacha", icon: "cebolla", price: 1071, ch4: -16.4, ch13: -44.6, ch52: 10.0 },
      { name: "Fríjol verde cargamanto", icon: "vaina", price: 5846, ch4: -13.8, ch13: -0.2, ch52: 46.0 },
    ],
  },
  {
    id: "frutas", label: "Frutas", icon: "mango", market: "Corabastos, Bogotá",
    insight: "El mango Tommy cae 56% en cuatro semanas: es su temporada. En los últimos 9 años bajó de septiembre a diciembre todos los años.",
    up: [
      { name: "Guayaba pera", icon: "fruta", price: 4033, ch4: 54.8, ch13: 50.7, ch52: 34.2 },
      { name: "Melón Cantalup", icon: "melon", price: 3840, ch4: 54.8, ch13: 10.9, ch52: 8.1 },
      { name: "Papaya Paulina", icon: "melon", price: 2370, ch4: 39.7, ch13: -51.5, ch52: 7.2 },
      { name: "Limón Tahití", icon: "limon", price: 2706, ch4: 26.0, ch13: -10.9, ch52: 45.5 },
      { name: "Ciruela roja", icon: "fruta", price: 2288, ch4: 22.6, ch13: 8.5, ch52: 41.2 },
      { name: "Aguacate Choquette", icon: "aguacate", price: 6465, ch4: 13.3, ch13: null, ch52: 7.2 },
    ],
    down: [
      { name: "Mango Tommy", icon: "mango", price: 3290, ch4: -55.7, ch13: -64.7, ch52: 52.8 },
      { name: "Mango común", icon: "mango", price: 2465, ch4: -36.0, ch13: null, ch52: 30.6 },
      { name: "Curuba", icon: "fruta", price: 3068, ch4: -32.1, ch13: -33.4, ch52: -3.7 },
      { name: "Tomate de árbol", icon: "tomate", price: 2525, ch4: -29.2, ch13: -43.2, ch52: -11.3 },
      { name: "Patilla", icon: "melon", price: 1771, ch4: -28.2, ch13: -31.9, ch52: 4.7 },
      { name: "Uva red globe", icon: "uva", price: 9161, ch4: -24.2, ch13: -29.6, ch52: -26.7 },
    ],
  },
  {
    id: "tuberculos", label: "Tubérculos", icon: "papa", market: "Corabastos, Bogotá",
    insight: "La papa criolla rebota más de 30% en un mes. La papa pastusa está quieta este mes, pero cuesta 2,4 veces lo de hace un año.",
    up: [
      { name: "Papa criolla sucia", icon: "papa", price: 4219, ch4: 51.5, ch13: -29.1, ch52: 49.8 },
      { name: "Papa criolla limpia", icon: "papa", price: 6000, ch4: 33.2, ch13: -21.7, ch52: 36.2 },
      { name: "Plátano hartón verde", icon: "platano", price: 3143, ch4: 12.5, ch13: 34.1, ch52: -7.6 },
      { name: "Plátano llanero", icon: "platano", price: 3776, ch4: 4.2, ch13: 33.5, ch52: -5.2 },
      { name: "Yuca llanera", icon: "yuca", price: 2556, ch4: 3.1, ch13: -4.9, ch52: -31.7 },
      { name: "Papa pastusa", icon: "papa", price: 2929, ch4: 1.6, ch13: 36.2, ch52: 144.5 },
    ],
    down: [
      { name: "Papa única", icon: "papa", price: 2179, ch4: -11.6, ch13: 23.3, ch52: 191.7 },
      { name: "Arracacha amarilla", icon: "yuca", price: 3372, ch4: -8.1, ch13: -27.4, ch52: 53.4 },
      { name: "Papa capira", icon: "papa", price: 2583, ch4: -5.8, ch13: 36.2, ch52: null },
      { name: "Papa sabanera", icon: "papa", price: 4004, ch4: -3.9, ch13: 0.3, ch52: 19.8 },
      { name: "Plátano guineo", icon: "platano", price: 2238, ch4: -1.3, ch13: -2.4, ch52: 1.8 },
    ],
  },
  {
    id: "carnes", label: "Carnes", icon: "res", market: "Central Mayorista de Antioquia, Medellín",
    insight: "Res y pollo suben; el cerdo baja en casi todos sus cortes. El lomo fino de res sube 16% en cuatro semanas y 33% en un año.",
    up: [
      { name: "Lomo fino de res", icon: "res", price: 81125, ch4: 15.5, ch13: 8.4, ch52: 32.6 },
      { name: "Alas de pollo", icon: "pollo", price: 14825, ch4: 13.2, ch13: 26.7, ch52: 14.6 },
      { name: "Chatas de res", icon: "res", price: 60500, ch4: 13.1, ch13: 9.0, ch52: 10.7 },
      { name: "Falda de res", icon: "res", price: 38500, ch4: 8.5, ch13: 11.2, ch52: 19.4 },
      { name: "Pechuga de pollo", icon: "pollo", price: 19550, ch4: 8.2, ch13: 5.7, ch52: -1.0 },
      { name: "Muslos de pollo", icon: "pollo", price: 15075, ch4: 7.9, ch13: 27.2, ch52: 17.3 },
    ],
    down: [
      { name: "Espinazo de cerdo", icon: "cerdo", price: 7100, ch4: -24.1, ch13: -16.2, ch52: -15.7 },
      { name: "Lomo de cerdo", icon: "cerdo", price: 21000, ch4: -11.4, ch13: -7.6, ch52: -10.1 },
      { name: "Tocino papada", icon: "cerdo", price: 15125, ch4: -7.9, ch13: -6.9, ch52: 2.5 },
      { name: "Brazo de cerdo", icon: "cerdo", price: 16250, ch4: -6.2, ch13: -6.3, ch52: -5.8 },
      { name: "Pernil de cerdo", icon: "cerdo", price: 18475, ch4: -5.0, ch13: -9.6, ch52: -10.9 },
      { name: "Costilla de cerdo", icon: "cerdo", price: 21000, ch4: -4.3, ch13: -4.6, ch52: -7.2 },
    ],
  },
  {
    id: "mar", label: "Pescados y huevos", icon: "pescado", market: "Corabastos, Bogotá",
    insight: "El huevo rojo B sube 58% en tres meses. El pescado se mueve poco: el calamar entero es la excepción, con −30%.",
    up: [
      { name: "Huevo rojo B", icon: "huevo", price: 493, unit: "u", ch4: 10.5, ch13: 58.0, ch52: 61.1 },
      { name: "Huevo rojo A", icon: "huevo", price: 503, unit: "u", ch4: 5.5, ch13: 42.5, ch52: 51.1 },
      { name: "Huevo rojo extra", icon: "huevo", price: 553, unit: "u", ch4: 4.7, ch13: 16.4, ch52: 21.8 },
      { name: "Basa, filete", icon: "pescado", price: 14625, ch4: 4.5, ch13: 5.4, ch52: 5.7 },
      { name: "Trucha mariposa", icon: "pescado", price: 24750, ch4: 2.1, ch13: 1.0, ch52: -4.8 },
      { name: "Camarón tigre", icon: "pescado", price: 38250, ch4: 1.7, ch13: 4.1, ch52: 1.6 },
    ],
    down: [
      { name: "Calamar entero", icon: "pescado", price: 16000, ch4: -30.4, ch13: -18.7, ch52: -34.3 },
      { name: "Basa entera", icon: "pescado", price: 10500, ch4: -22.9, ch13: -2.3, ch52: -10.0 },
      { name: "Tilapia, filete", icon: "pescado", price: 16500, ch4: -12.0, ch13: -1.5, ch52: -10.0 },
      { name: "Almejas con concha", icon: "pescado", price: 8250, ch4: -10.8, ch13: 6.5, ch52: -31.3 },
      { name: "Tilapia roja entera", icon: "pescado", price: 15333, ch4: -8.0, ch13: -10.6, ch52: -8.0 },
      { name: "Salmón, filete", icon: "pescado", price: 59000, ch4: -1.7, ch13: -1.1, ch52: -7.8 },
    ],
  },
];

/* ------------------------------------------------------------- market gaps */

export type Spread = {
  id: string;
  product: string;
  icon: IconName;
  insight: string;
  /** [market, price], cheapest first. */
  markets: [string, number][];
};

export const SPREADS: Spread[] = [
  {
    id: "hass", product: "Aguacate hass", icon: "aguacate",
    insight: "Bogotá paga 96% más que Medellín. Los cinco mercados más baratos del país están en Antioquia, donde se cultiva.",
    markets: [
      ["San Vicente Ferrer", 4150], ["Rionegro", 4483], ["Medellín", 4685], ["La Ceja", 4800],
      ["Sonsón", 5150], ["Chiquinquirá", 6650], ["Tunja", 6750], ["Bucaramanga", 7643],
      ["Duitama", 8000], ["San Gil", 8463], ["Tibasosa", 9000], ["Bogotá", 9188],
    ],
  },
  {
    id: "limon", product: "Limón Tahití", icon: "limon",
    insight: "De 1.438 pesos en Santa Bárbara a 4.773 en Chiquinquirá: 3,3 veces más por el mismo kilo, la misma semana.",
    markets: [
      ["Santa Bárbara", 1438], ["Armenia", 1467], ["Socorro", 1733], ["San Gil", 1800], ["Cartago", 1833],
      ["Manizales", 1900], ["Tuluá", 1900], ["Cali · Cavasa", 1958], ["Pasto", 1964], ["Bucaramanga", 2067],
      ["Palmira", 2125], ["Cali · Santa Elena", 2250], ["Pereira · La 41", 2350], ["Medellín", 2370],
      ["Medellín · Minorista", 2448], ["Pereira · Mercasa", 2556], ["Ibagué", 2603], ["Villavicencio", 2617],
      ["Rionegro", 2690], ["Florencia", 2693], ["Bogotá", 2706], ["Tunja", 2708], ["Tibasosa", 2727],
      ["Pamplona", 2778], ["Neiva", 3000], ["Duitama", 3030], ["Cúcuta", 3258], ["Barranquilla", 3269],
      ["Cartagena", 3470], ["Yopal", 4318], ["Chiquinquirá", 4773],
    ],
  },
  {
    id: "pollo", product: "Pechuga de pollo", icon: "pollo",
    insight: "En Medellín, 11.175 pesos en la plaza Minorista y 19.550 en la Central Mayorista: 75% de diferencia dentro de la misma ciudad.",
    markets: [
      ["Arauca", 10500], ["Medellín · Minorista", 11175], ["Valledupar", 11950], ["Bucaramanga", 12975],
      ["Barranquilla · Granabastos", 13100], ["Barranquilla · Barranquillita", 13433], ["Santa Marta", 13675],
      ["Cartagena", 13800], ["Ibagué", 13867], ["Bogotá · Las Flores", 14250], ["Montería", 14275],
      ["Villavicencio", 14500], ["Cúcuta", 14800], ["Neiva", 14867], ["Sincelejo", 14875], ["Cali · Alameda", 15467],
      ["Buenaventura", 15667], ["Bogotá · Guadalupe", 16125], ["Florencia", 16167], ["Cali · Santa Elena", 16200],
      ["Popayán", 16267], ["Bogotá · María Paz", 16367], ["Manizales", 17200], ["Palmira", 17200], ["Armenia", 18000],
      ["Bogotá · Paloquemao", 18850], ["Tuluá", 19300], ["Medellín", 19550], ["Bogotá · Ble", 19750], ["Pasto", 24000],
    ],
  },
  {
    id: "tomate", product: "Tomate chonto", icon: "tomate",
    insight: "Ibagué tiene el más barato del país; Buenaventura paga 75% más. Bogotá queda en la mitad barata.",
    markets: [
      ["Ibagué", 2993], ["Neiva", 3062], ["Pamplona", 3125], ["Tunja", 3144], ["Cúcuta", 3264], ["Villavicencio", 3313],
      ["Duitama", 3333], ["Chiquinquirá", 3371], ["Tibasosa", 3409], ["Bogotá", 3447], ["Manizales", 3477],
      ["Santa Marta", 3532], ["Florencia", 3567], ["Palmira", 3625], ["Armenia", 3667], ["Barranquilla", 3691],
      ["Valledupar", 3733], ["Cali · Santa Elena", 3800], ["Arauca", 3807], ["Pereira", 3833], ["Sincelejo", 4033],
      ["Cali · Cavasa", 4121], ["Cartagena", 4150], ["Santa Bárbara", 4150], ["Cartago", 4267], ["Tuluá", 4467],
      ["Buenaventura", 5250],
    ],
  },
  {
    id: "papa", product: "Papa pastusa", icon: "papa",
    insight: "La papa es de los productos más parejos del país: 49% entre el mercado más barato y el más caro.",
    markets: [
      ["Pereira · Mercasa", 2267], ["Cali", 2925], ["Bogotá", 2929], ["Pereira · La 41", 2958], ["Arauca", 2965],
      ["Popayán", 2988], ["Bucaramanga", 2993], ["San Gil", 2996], ["Cartago", 3107], ["Florencia", 3133],
      ["Socorro", 3133], ["Armenia", 3135], ["Buenaventura", 3155], ["Manizales", 3280], ["Yopal", 3385],
    ],
  },
];

/* --------------------------------------------------------------- forecasts */

export type ForecastPoint = {
  label: string;
  date: string;
  point: number;
  lo80: number;
  hi80: number;
  lo95: number;
  hi95: number;
  /** Held-out error ÷ error of "price stays the same" (< 1 beats it). */
  relMae: number;
};

export type ForecastSeries = {
  id: string;
  label: string;
  product: string;
  market: string;
  frequency: "diario" | "semanal";
  asOf: string;
  summary: number;
  beats: number;
  history: [string, number][];
  forecast: ForecastPoint[];
};

export const FORECASTS: ForecastSeries[] = [
  {
    id: "med", label: "Aguacate · Medellín", product: "Aguacate", market: "Central Mayorista de Antioquia, Medellín",
    frequency: "diario", asOf: "2026-11-27", summary: 0.71, beats: 6,
    history: [
      ["2026-01-05", 9383], ["2026-01-12", 9544], ["2026-01-19", 9315], ["2026-01-26", 9510],
      ["2026-02-02", 10885], ["2026-02-09", 10785], ["2026-02-16", 10423], ["2026-02-23", 9565],
      ["2026-03-02", 9695], ["2026-03-09", 10220], ["2026-03-16", 9628], ["2026-03-23", 10132],
      ["2026-03-30", 10317], ["2026-04-06", 10660], ["2026-04-13", 10443], ["2026-04-20", 10395],
      ["2026-04-27", 10725], ["2026-05-04", 10790], ["2026-05-11", 10760], ["2026-05-18", 10116],
      ["2026-05-25", 9338], ["2026-06-01", 9010], ["2026-06-08", 9106], ["2026-06-15", 8697],
      ["2026-06-22", 7640], ["2026-06-29", 7212], ["2026-07-06", 7075], ["2026-07-13", 7025],
      ["2026-07-20", 7019], ["2026-07-27", 7163], ["2026-08-03", 6925], ["2026-08-10", 7555],
      ["2026-08-17", 7650], ["2026-08-24", 7703], ["2026-08-31", 7585], ["2026-09-07", 7810],
      ["2026-09-14", 7875], ["2026-09-21", 7945], ["2026-09-28", 7973], ["2026-10-05", 8493],
      ["2026-10-12", 8469], ["2026-10-19", 8825], ["2026-10-26", 9375], ["2026-11-02", 10344],
      ["2026-11-09", 11805], ["2026-11-16", 11762], ["2026-11-27", 11675],
    ],
    forecast: [
      { label: "7 días", date: "2026-12-04", point: 11609, lo80: 10492, hi80: 12714, lo95: 9068, hi95: 13363, relMae: 0.96 },
      { label: "14 días", date: "2026-12-11", point: 11435, lo80: 9801, hi80: 13230, lo95: 7728, hi95: 14097, relMae: 0.84 },
      { label: "30 días", date: "2026-12-27", point: 11011, lo80: 8246, hi80: 14053, lo95: 5852, hi95: 14841, relMae: 0.7 },
      { label: "60 días", date: "2027-01-26", point: 10646, lo80: 7363, hi80: 15817, lo95: 5516, hi95: 17519, relMae: 0.63 },
      { label: "90 días", date: "2027-02-25", point: 10515, lo80: 7195, hi80: 15389, lo95: 5971, hi95: 17078, relMae: 0.54 },
      { label: "180 días", date: "2027-05-26", point: 9858, lo80: 6892, hi80: 14966, lo95: 5677, hi95: 16354, relMae: 0.56 },
    ],
  },
  {
    id: "bog", label: "Aguacate · Bogotá", product: "Aguacate", market: "Corabastos, Bogotá",
    frequency: "diario", asOf: "2026-11-27", summary: 0.81, beats: 6,
    history: [
      ["2026-01-05", 12875], ["2026-01-12", 12500], ["2026-01-19", 9613], ["2026-01-26", 10200],
      ["2026-02-02", 10750], ["2026-02-09", 11113], ["2026-02-16", 10513], ["2026-02-23", 9675],
      ["2026-03-02", 9925], ["2026-03-09", 11392], ["2026-03-16", 9683], ["2026-03-23", 9953],
      ["2026-03-30", 10452], ["2026-04-06", 11475], ["2026-04-13", 10788], ["2026-04-20", 10600],
      ["2026-04-27", 11583], ["2026-05-04", 12538], ["2026-05-11", 12788], ["2026-05-18", 13021],
      ["2026-05-25", 12175], ["2026-06-01", 12117], ["2026-06-08", 12308], ["2026-06-15", 11688],
      ["2026-06-22", 11600], ["2026-06-29", 10547], ["2026-07-06", 9738], ["2026-07-13", 10323],
      ["2026-07-20", 9901], ["2026-07-27", 8963], ["2026-08-03", 9537], ["2026-08-10", 8893],
      ["2026-08-17", 9250], ["2026-08-24", 9593], ["2026-08-31", 9235], ["2026-09-07", 9654],
      ["2026-09-14", 9525], ["2026-09-21", 10117], ["2026-09-28", 10829], ["2026-10-05", 10813],
      ["2026-10-12", 10391], ["2026-10-19", 10438], ["2026-10-26", 10163], ["2026-11-02", 10657],
      ["2026-11-09", 12125], ["2026-11-16", 11063], ["2026-11-27", 11500],
    ],
    forecast: [
      { label: "7 días", date: "2026-12-04", point: 11596, lo80: 10812, hi80: 12462, lo95: 9555, hi95: 13106, relMae: 0.92 },
      { label: "14 días", date: "2026-12-11", point: 11775, lo80: 10668, hi80: 12998, lo95: 8499, hi95: 13814, relMae: 0.92 },
      { label: "30 días", date: "2026-12-27", point: 11713, lo80: 9871, hi80: 14252, lo95: 7318, hi95: 14683, relMae: 0.84 },
      { label: "60 días", date: "2027-01-26", point: 11649, lo80: 9217, hi80: 15773, lo95: 7166, hi95: 17003, relMae: 0.7 },
      { label: "90 días", date: "2027-02-25", point: 11727, lo80: 8502, hi80: 16706, lo95: 7918, hi95: 18841, relMae: 0.64 },
      { label: "180 días", date: "2027-05-26", point: 11878, lo80: 9260, hi80: 18097, lo95: 8694, hi95: 19620, relMae: 0.82 },
    ],
  },
  {
    id: "hass", label: "Hass · Bogotá", product: "Aguacate hass", market: "Corabastos, Bogotá",
    frequency: "semanal", asOf: "2026-11-09", summary: 0.99, beats: 4,
    history: [
      ["2026-01-05", 8188], ["2026-01-12", 6573], ["2026-01-19", 6146], ["2026-01-26", 6806],
      ["2026-02-02", 7420], ["2026-02-09", 6771], ["2026-02-16", 6167], ["2026-02-23", 6906],
      ["2026-03-02", 7510], ["2026-03-09", 6583], ["2026-03-16", 6677], ["2026-03-23", 7594],
      ["2026-03-30", 7848], ["2026-04-06", 7688], ["2026-04-13", 7729], ["2026-04-20", 7663],
      ["2026-04-27", 8521], ["2026-05-04", 8646], ["2026-05-11", 8563], ["2026-05-18", 8254],
      ["2026-05-25", 7889], ["2026-06-01", 9372], ["2026-06-08", 8823], ["2026-06-15", 8528],
      ["2026-06-22", 8547], ["2026-06-29", 8625], ["2026-07-06", 8931], ["2026-07-13", 9160],
      ["2026-07-20", 9302], ["2026-07-27", 9100], ["2026-08-03", 9486], ["2026-08-10", 9688],
      ["2026-08-17", 10448], ["2026-08-24", 11240], ["2026-08-31", 10545], ["2026-09-07", 10500],
      ["2026-09-14", 10524], ["2026-09-21", 10729], ["2026-09-28", 11177], ["2026-10-05", 10948],
      ["2026-10-12", 10135], ["2026-10-19", 9344], ["2026-10-26", 9365], ["2026-11-02", 9660],
      ["2026-11-09", 9188],
    ],
    forecast: [
      { label: "1 sem", date: "2026-11-16", point: 9021, lo80: 8554, hi80: 9678, lo95: 7753, hi95: 10686, relMae: 0.92 },
      { label: "2 sem", date: "2026-11-23", point: 9031, lo80: 8401, hi80: 9944, lo95: 7272, hi95: 11012, relMae: 0.94 },
      { label: "4 sem", date: "2026-12-07", point: 8976, lo80: 8112, hi80: 9901, lo95: 7593, hi95: 11906, relMae: 0.94 },
      { label: "8 sem", date: "2027-01-04", point: 8898, lo80: 7634, hi80: 10607, lo95: 6978, hi95: 13378, relMae: 0.97 },
      { label: "13 sem", date: "2027-02-08", point: 8856, lo80: 8703, hi80: 11157, lo95: 8509, hi95: 13870, relMae: 1.15 },
      { label: "26 sem", date: "2027-05-10", point: 9531, lo80: 9302, hi80: 12147, lo95: 8951, hi95: 15036, relMae: 1.04 },
    ],
  },
];

/* ----------------------------------------------------------------- signals */

export type Signal = {
  title: string;
  icon: IconName;
  market: string;
  asOf: string;
  price: number;
  verdict: string;
  confidence: string;
  expected: number;
  /** Today's price vs the last 3 years, 0–100. */
  percentile: number;
  trend: string;
  evidence: { kind: string; text: string; change: number; weak?: boolean }[];
  caveat: string;
};

export const SIGNALS: Signal[] = [
  {
    title: "Aguacate", icon: "aguacate", market: "Central Mayorista de Antioquia, Medellín", asOf: "27 nov 2026",
    price: 11675, verdict: "Esperar", confidence: "media", expected: -5.2, percentile: 94, trend: "subiendo",
    evidence: [
      { kind: "Modelo, 1 mes", text: "11.011 (80%: 8.246–14.053) · error 0,70× ingenuo", change: -5.7 },
      { kind: "Modelo, 3 meses", text: "10.515 · error 0,54× ingenuo", change: -9.9 },
      { kind: "Temporada, 1 mes", text: "subió en 4 de 9 años", change: -0.7 },
      { kind: "Temporada, 3 meses", text: "subió en 5 de 9 años", change: 10.9 },
    ],
    caveat: "Modelo y temporada no coinciden, por eso la confianza es media. La respuesta lo dice.",
  },
  {
    title: "Aguacate hass", icon: "aguacate", market: "Corabastos, Bogotá", asOf: "9 nov 2026",
    price: 9188, verdict: "Esperar", confidence: "media", expected: -7.2, percentile: 81, trend: "bajando",
    evidence: [
      { kind: "Modelo, 1 mes", text: "8.976 (80%: 8.112–9.901) · error 0,94× ingenuo", change: -2.3 },
      { kind: "Modelo, 3 meses", text: "8.856 · no le gana al ingenuo: pesa poco", change: -3.6, weak: true },
      { kind: "Temporada, 1 mes", text: "subió en 1 de 7 años", change: -7.0 },
      { kind: "Temporada, 3 meses", text: "subió en 1 de 7 años", change: -13.2 },
    ],
    caveat: "Aquí la evidencia apunta en la misma dirección, pero el modelo semanal de hass apenas iguala a suponer que el precio no cambia.",
  },
];

/* ----------------------------------------------------------------- recipes */

export type Recipe = {
  id: string;
  name: string;
  icon: IconName;
  serves: string;
  total: number;
  insight: string;
  lines: { name: string; icon: IconName; qty: string; cost: number; market?: string }[];
  /** Monthly cost, Dec 2024 → Nov 2026. */
  history: number[];
  projection?: { label: string; months: number; cost: number; change: number }[];
};

export const RECIPE_MONTHS = [
  "2024-12", "2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08", "2025-09",
  "2025-10", "2025-11", "2025-12", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07",
  "2026-08", "2026-09", "2026-10", "2026-11",
];

export const RECIPES: Recipe[] = [
  {
    id: "guacamole", name: "Guacamole", icon: "aguacate", serves: "una tanda", total: 11511,
    insight: "La misma receta osciló 79% en dos años. El aguacate es el 80% del costo, y es lo único con pronóstico: −1,8% en un mes y −2,9% en tres.",
    lines: [
      { name: "Aguacate hass", icon: "aguacate", qty: "1 kg", cost: 9188 },
      { name: "Tomate chonto", icon: "tomate", qty: "400 g", cost: 1379 },
      { name: "Limón Tahití", icon: "limon", qty: "150 g", cost: 399 },
      { name: "Cebolla cabezona", icon: "cebolla", qty: "200 g", cost: 383 },
      { name: "Cilantro", icon: "hierba", qty: "50 g", cost: 162 },
    ],
    history: [9804, 9956, 9453, 9468, 10284, 10801, 11013, 9689, 8903, 8004, 7671, 7973, 8429, 8916, 9237, 9811, 10705, 10653, 11138, 11522, 12870, 13731, 12399, 11742],
    projection: [
      { label: "en 1 mes", months: 1, cost: 11299, change: -1.8 },
      { label: "en 3 meses", months: 3, cost: 11179, change: -2.9 },
    ],
  },
  {
    id: "ajiaco", name: "Ajiaco", icon: "papa", serves: "una olla", total: 33609,
    insight: "La pechuga es el 56% del costo. Sus tres papas juntas pesan menos que el pollo.",
    lines: [
      { name: "Pechuga de pollo", icon: "pollo", qty: "1 kg", cost: 18850, market: "Paloquemao" },
      { name: "Papa criolla", icon: "papa", qty: "1 kg", cost: 6000 },
      { name: "Papa sabanera", icon: "papa", qty: "1 kg", cost: 4004 },
      { name: "Papa pastusa", icon: "papa", qty: "1 kg", cost: 2929 },
      { name: "Mazorca", icon: "mazorca", qty: "1 kg", cost: 1538 },
      { name: "Cebolla larga", icon: "cebolla", qty: "200 g", cost: 288 },
    ],
    history: [28962, 27336, 28650, 31050, 32163, 30243, 28300, 28329, 28318, 28948, 30436, 31162, 28121, 28538, 28928, 30354, 31954, 31541, 32756, 33428, 35464, 36548, 33286, 34302],
  },
  {
    id: "sancocho", name: "Sancocho", icon: "res", serves: "una olla", total: 52135,
    insight: "La costilla de res es el 79% del costo. La olla cuesta 20% más que en diciembre de 2024.",
    lines: [
      { name: "Costilla de res", icon: "res", qty: "1,5 kg", cost: 41250, market: "Paloquemao" },
      { name: "Plátano verde", icon: "platano", qty: "1 kg", cost: 3250 },
      { name: "Papa pastusa", icon: "papa", qty: "1 kg", cost: 2929 },
      { name: "Yuca", icon: "yuca", qty: "1 kg", cost: 2556 },
      { name: "Mazorca", icon: "mazorca", qty: "1 kg", cost: 1538 },
      { name: "Cilantro", icon: "hierba", qty: "100 g", cost: 324 },
      { name: "Cebolla larga", icon: "cebolla", qty: "200 g", cost: 288 },
    ],
    history: [43800, 40253, 41203, 41401, 42223, 40357, 41236, 41872, 42329, 44976, 46736, 49892, 50148, 49110, 52656, 54408, 51016, 49571, 50348, 50150, 54160, 54521, 52698, 52345],
  },
];

/* ------------------------------------------------------------------ ticker */

export const TICKER: { name: string; icon: IconName; ch4: number; where: string }[] = [
  { name: "Brócoli", icon: "brocoli", ch4: 57.8, where: "Bogotá" },
  { name: "Mango Tommy", icon: "mango", ch4: -55.7, where: "Bogotá" },
  { name: "Lomo fino de res", icon: "res", ch4: 15.5, where: "Medellín" },
  { name: "Habichuela", icon: "vaina", ch4: -61.4, where: "Bogotá" },
  { name: "Papa criolla", icon: "papa", ch4: 51.5, where: "Bogotá" },
  { name: "Espinazo de cerdo", icon: "cerdo", ch4: -24.1, where: "Medellín" },
  { name: "Guayaba pera", icon: "fruta", ch4: 54.8, where: "Bogotá" },
  { name: "Calamar entero", icon: "pescado", ch4: -30.4, where: "Bogotá" },
  { name: "Limón Tahití", icon: "limon", ch4: 26.0, where: "Bogotá" },
  { name: "Cebolla cabezona", icon: "cebolla", ch4: -27.1, where: "Bogotá" },
  { name: "Huevo rojo B", icon: "huevo", ch4: 10.5, where: "Bogotá" },
  { name: "Tomate de árbol", icon: "tomate", ch4: -29.2, where: "Bogotá" },
  { name: "Pechuga de pollo", icon: "pollo", ch4: 8.2, where: "Medellín" },
  { name: "Repollo verde", icon: "lechuga", ch4: -32.9, where: "Bogotá" },
];
