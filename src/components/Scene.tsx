import { filmUrl } from "@/data/films";
import styles from "./Scene.module.css";

/*
 * The poster. Everything in it has been the subject of a film, which is why
 * there are estate agents' boards stuck in it.
 *
 * Colours come from the --sky/--hill/--ink variables in globals.css, so the
 * whole picture relights when <html data-light> changes.
 */

const TRACK_Y = 330;

function House({ x, y, shade, lit }: { x: number; y: number; shade: 0 | 1; lit: number }) {
  const w = 66;
  const window = (wx: number, wy: number, on: boolean) => (
    <g>
      <rect x={wx} y={wy} width="15" height="19" className={on ? styles.windowLit : styles.window} />
      <path d={`M${wx} ${wy + 9.5}h15M${wx + 7.5} ${wy}v19`} className={styles.glazing} />
      <rect x={wx - 2} y={wy + 19} width="19" height="3" className={styles.sill} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* chimney stack on the party wall, with pots */}
      <path d="M50 -136h22v34h-22zM47 -139h28v5h-28z" className={styles.ink} />
      <path d="M50 -150h5v12h-5zM58 -153h5v15h-5zM66 -150h5v12h-5z" className={styles.ink} />
      <path d={`M-1 -82L4 -114H${w - 4}L${w + 1} -82Z`} className={styles.ink} />
      <path d="M6 -104h54M4 -94h58" className={styles.slates} />
      <rect x="0" y="-82" width={w} height="120" className={shade ? styles.brickDark : styles.brick} />
      {window(10, -72, (lit & 1) > 0)}
      {window(41, -72, (lit & 2) > 0)}
      {window(10, -32, (lit & 4) > 0)}
      <path d="M41 -34h16v34h-16z" className={styles.ink} />
      <path d="M43.500 -31.500h11v6h-11z" className={lit & 4 ? styles.windowLit : styles.window} />
      <rect x="39" y="0" width="20" height="3" className={styles.sill} />
    </g>
  );
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        className={styles.ink}
        d="M-4 0v-30c-18 4-34-6-33-20c-10-12-2-28 12-29c2-16 22-22 33-12c14-8 30 2 29 17c13 5 14 22 3 29c-2 13-18 19-36 14v31z"
      />
      <path className={styles.leaf} d="M-25 -66c4-9 13-13 22-10M2 -79c7-6 17-3 20 5M-22 -42c3-6 10-8 16-5M12 -46c6-6 14-5 18 1" />
    </g>
  );
}

function Board({
  x,
  y,
  status,
  price,
  href,
  label,
  flip = false,
}: {
  x: number;
  y: number;
  status: string;
  price: string;
  href: string;
  label: string;
  flip?: boolean;
}) {
  const bx = flip ? -118 : 4;
  return (
    <a href={href} target="_blank" rel="noopener" aria-label={label} className={styles.board}>
      <g transform={`translate(${x} ${y})`}>
        <g className={styles.boardInner}>
          <rect x={flip ? -124 : -10} y="-108" width="134" height="112" fill="transparent" />
          <rect x="-3" y="-100" width="6" height="104" className={styles.post} />
          <rect x={bx} y="-98" width="114" height="58" className={styles.plate} />
          <rect x={bx} y="-98" width="114" height="20" className={styles.plateHead} />
          <text x={bx + 57} y="-83.500" className={styles.status}>
            {status}
          </text>
          <text x={bx + 57} y="-52" className={styles.price}>
            {price}
          </text>
        </g>
      </g>
    </a>
  );
}

function Viaduct() {
  const from = 470;
  const pitch = 64;
  const arches = 10;
  const to = from + pitch * arches + 14;
  let d = `M${from} ${TRACK_Y - 2}H${to}V560H${from}Z`;
  let faces = "";
  for (let i = 0; i < arches; i++) {
    const x = from + 14 + i * pitch;
    d += `M${x} 560V384a25 25 0 0 1 50 0V560Z`;
    faces += `M${x - 5} 560V388c0-6 1.500-12 5-17V560Z`;
  }
  return (
    <g>
      <path d={d} fillRule="evenodd" className={styles.stone} />
      <path d={faces} className={styles.stoneLit} />
      <path d={`M${from - 6} ${TRACK_Y - 8}H${to + 6}v7H${from - 6}zM${from} ${TRACK_Y + 8}H${to}`} className={styles.stone} />
      <path d={`M${from} ${TRACK_Y + 8}H${to}`} className={styles.course} />
    </g>
  );
}

function Train() {
  const carriage = (x: number) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <path d="M0 -31q0 -5 5 -5h72q5 0 5 5v25h-82z" className={styles.trainBody} />
      <path d="M8 -27h10v10h-10zM23 -27h10v10h-10zM38 -27h10v10h-10zM53 -27h10v10h-10zM67 -27h8v10h-8z" className={styles.trainWindow} />
      <path d="M-4 -9h90" className={styles.trainFrame} />
      <circle cx="14" cy="-4" r="4.500" className={styles.ink} />
      <circle cx="26" cy="-4" r="4.500" className={styles.ink} />
      <circle cx="56" cy="-4" r="4.500" className={styles.ink} />
      <circle cx="68" cy="-4" r="4.500" className={styles.ink} />
    </g>
  );
  return (
    <g transform={`translate(0 ${TRACK_Y - 8})`}>
      <g className={styles.train}>
        {[0, 88, 176].map(carriage)}
        <g transform="translate(264 0)">
          {/* tender */}
          <path d="M0 -27h30v21h-30z" className={styles.ink} />
          {/* cab, boiler, dome, chimney */}
          <path
            d="M34 -38h24v4h-2v8h44v-12h-3v-4h12v4h-3v12h6q5 0 5 6v14h-81v-28h-2z M70 -26v-4q0 -4 6 -4t6 4v4z"
            className={styles.ink}
          />
          <path d="M39 -31h11v9h-11z" className={styles.trainWindow} />
          <path d="M60 -20h50" className={styles.trainBand} />
          <path d="M112 -7l10 7h-12z" className={styles.ink} />
          <circle cx="8" cy="-4" r="4.500" className={styles.ink} />
          <circle cx="22" cy="-4" r="4.500" className={styles.ink} />
          <circle cx="48" cy="-7" r="7.500" className={styles.wheel} />
          <circle cx="66" cy="-7" r="7.500" className={styles.wheel} />
          <circle cx="84" cy="-7" r="7.500" className={styles.wheel} />
          <circle cx="103" cy="-4" r="4.500" className={styles.ink} />
          <g className={styles.steam}>
            <circle cx="101" cy="-50" r="7" />
            <circle cx="90" cy="-60" r="10" />
            <circle cx="72" cy="-68" r="13" />
            <circle cx="48" cy="-73" r="11" />
            <circle cx="26" cy="-76" r="8" />
          </g>
        </g>
      </g>
    </g>
  );
}

function SignalBox({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -44h64v44h-64z" className={styles.brickDark} />
      <path d="M10 -32h12v16h-12zM28 -32h12v16h-12z" className={styles.ink} />
      <path d="M-5 -78h74v34h-74z" className={styles.ink} />
      <path d="M-1 -73h13v22h-13zM15 -73h13v22h-13zM31 -73h13v22h-13zM47 -73h18v22h-18z" className={styles.windowLit} />
      <path d="M-12 -78L4 -100H60L76 -78Z" className={styles.ink} />
      <path d="M26 -100v-12h9v12z" className={styles.ink} />
      <path d="M69 -44L92 0M75 -44L98 0M74 -36h6M79 -26h6M84 -16h6M89 -7h6" className={styles.steps} />
    </g>
  );
}

function Church({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* tower */}
      <path
        d="M0 10V-168h-3v-16h8v7h8v-7h9v7h8v-7h9v7h8v-7h8v7h3v9h-3V10z M-3 -184l3-20 3 20z M52 -184l3-20 3 20z M26 -184v-34h2v34z"
        className={styles.ink}
      />
      <path d="M27 -213h14l-4 4.500 4 4.500h-14z" className={styles.flag} />
      <path d="M20 -118v-18q0 -11 8 -16q8 5 8 16v18z" className={styles.windowLit} />
      <circle cx="28" cy="-88" r="9" className={styles.clock} />
      <path d="M28 -93v5l4 2" className={styles.hands} />
      <path d="M0 -70h56M0 -108h56" className={styles.courseLine} />
      {/* nave */}
      <path d="M56 10V-52L70 -84H196L210 -52V10z" className={styles.ink} />
      <path d="M62 -60h142M66 -70h134" className={styles.slates} />
      {[72, 100, 128, 156, 184].map((wx) => (
        <path key={wx} d={`M${wx} -12v-16q0 -8 6 -12q6 4 6 12v16z`} className={styles.windowLit} />
      ))}
    </g>
  );
}

function Sheep({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M4 -4v6M8 -4v6M18 -4v6M22 -4v6" className={styles.sheepLeg} />
      <path d="M2 -8q-4 -7 4 -9q3 -5 9 -3q7 -3 10 3q5 4 0 9q-6 4 -12 2q-8 2 -11 -2z" className={styles.sheep} />
      <path d="M25 -15q7 -1 7 4q-1 4 -6 2z" className={styles.sheepFace} />
    </g>
  );
}

const TERRACE: [number, 0 | 1, number][] = [
  [-22, 0, 1],
  [44, 1, 6],
  [110, 0, 4],
  [176, 0, 3],
  [242, 1, 4],
  [308, 0, 2],
  [374, 1, 5],
];

export function Scene() {
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 1600 606"
      preserveAspectRatio="xMidYMax slice"
      role="group"
      aria-label="A British valley: a stepped terrace, a viaduct with a train on it, a signal box, a church and a concrete hatch in a field"
    >
      {/* far fells */}
      <path className={styles.far} d="M0 330C120 268 250 262 390 306S640 352 800 300S1080 246 1230 282S1480 330 1600 288V640H0Z" />
      <path className={styles.farCut} d="M150 300c40 6 70 22 92 46M196 296c44 8 82 28 108 58M1120 292c-30 12-58 30-76 54M1170 290c-28 16-50 36-64 62M880 304c-26 10-46 24-62 44" />
      {/* middle distance */}
      <path className={styles.mid} d="M0 420C180 352 330 372 500 404S820 424 980 384S1330 316 1600 372V640H0Z" />
      <path className={styles.midCut} d="M520 424c90 18 170 22 260 6M610 452c70 10 150 8 220-8M1130 384c60 24 120 34 190 32M1380 356c20 30 56 54 110 66M1240 372c10 18 24 32 44 44M700 428c8 16 10 30 8 46" />

      <Train />
      <Viaduct />

      {/* embankments the line disappears into */}
      <path className={styles.ink} d="M0 352C160 352 330 336 474 322L484 560H0Z" />
      <path className={styles.ink} d="M1108 322C1200 318 1330 330 1420 344S1560 350 1600 340V640H1096Z" />

      <SignalBox x={1150} y={326} />
      <Board
        x={1140}
        y={326}
        flip
        status="SOLD"
        price="£32,500"
        href={filmUrl("SwW1zFUkj5M", 132)}
        label="Signal box, sold for £32,500. Watch the film about old railway stations."
      />

      <Tree x={1296} y={352} s={0.9} />
      <Church x={1336} y={356} />
      <Tree x={1586} y={362} s={1.2} />
      <Board
        x={1326}
        y={440}
        flip
        status="GUIDE PRICE"
        price="£25,000"
        href={filmUrl("rmYutCNt_qA")}
        label="Church, guide price £25,000. Watch the film about old churches."
      />

      {/* terrace, stepping down the hill */}
      {TERRACE.map(([x, shade, lit], i) => (
        <House key={x} x={x} y={386 + i * 15} shade={shade} lit={lit} />
      ))}
      

      {/* foreground field */}
      <path className={styles.ink} d="M0 396C130 420 330 468 470 492S760 548 900 536S1180 452 1330 420S1540 388 1600 384V640H0Z" />
      <path className={styles.inkCut} d="M540 534c80 22 190 34 300 26M960 548c90-12 190-44 280-74M620 572c110 22 250 22 380 2M1060 566c100-18 210-54 310-86M300 480c60 26 130 50 200 66M1400 440c60-14 120-24 180-28" />

      <Board
        x={452}
        y={506}
        status="FOR SALE"
        price="£45,000"
        href={filmUrl("8dl7fFEVKCA")}
        label="House with a garden, for sale at £45,000. Watch the film about seven villages."
      />

      <Tree x={1062} y={530} s={0.62} />
      <Tree x={1096} y={522} s={0.48} />

      {/* the hatch: Royal Observer Corps post, Dersingham */}
      <g transform="translate(806 548)">
        <path d="M0 0v-27l8 -7h38l7 7v27z" className={styles.concrete} />
        <path d="M0 -27l8 -7h38l7 7z" className={styles.concreteTop} />
        <path d="M10 -20h14M10 -14h14M10 -8h14" className={styles.vents} />
        <path d="M34 -34v-9h8v9" className={styles.concreteTop} />
      </g>
      <Board
        x={886}
        y={552}
        status="SOLD"
        price="£45,000"
        href={filmUrl("OVFX6XecTvg")}
        label="Concrete hatch in a field, sold for £45,000. Watch the film."
      />

      <Tree x={640} y={536} s={0.6} />
      <Sheep x={690} y={560} />
      <Sheep x={744} y={578} flip />
      <Sheep x={1118} y={538} />
      <Sheep x={1196} y={522} flip />
    </svg>
  );
}
