export interface Place {
  name: string;
  area: string;
  /** Ordnance Survey easting and northing, in metres. */
  e: number;
  n: number;
  /** Seconds into the film where the place turns up. */
  at: number;
}

export interface Film {
  /** YouTube video id. */
  id: string;
  title: string;
  /** Short label for the map index. */
  short: string;
  published: string;
  length: string;
  places: Place[];
  /** Slug under /credits, once the photo credits are up. */
  credits?: string;
}

/** Newest first. To add a film, add it here and drop its thumbnail in /public/images/films/<id>.jpg */
export const FILMS: Film[] = [
  {
    id: "OVFX6XecTvg",
    title: "Someone Paid £45,000 for a Hatch in a Norfolk Field",
    short: "Cold War bunkers",
    published: "2026-12-18",
    length: "8:46",
    places: [
      { name: "Louth", area: "Lincolnshire", e: 532911, n: 387433, at: 107 },
      { name: "St Agnes", area: "Cornwall", e: 172016, n: 50756, at: 200 },
      { name: "Badsworth", area: "West Yorkshire", e: 446193, n: 414998, at: 258 },
      { name: "Traquair", area: "Scottish Borders", e: 333058, n: 634645, at: 342 },
      { name: "Dersingham", area: "Norfolk", e: 568661, n: 330482, at: 399 },
    ],
    credits: "norfolk-hatch-45k",
  },
  {
    id: "rmYutCNt_qA",
    title: "You Can Buy an Old British Church for £25,000 | Why Nobody Does",
    short: "Churches for £25,000",
    published: "2026-12-15",
    length: "11:18",
    places: [
      { name: "Trewern", area: "Powys", e: 328020, n: 311472, at: 29 },
      { name: "Culross", area: "Fife", e: 298601, n: 686043, at: 54 },
      { name: "Langley Park", area: "County Durham", e: 421265, n: 544992, at: 79 },
      { name: "Blaenavon", area: "Torfaen", e: 325323, n: 209122, at: 86 },
      { name: "Tipton", area: "West Midlands", e: 397401, n: 293710, at: 96 },
      { name: "Marsett", area: "North Yorkshire", e: 390322, n: 486213, at: 377 },
      { name: "Hirwaun", area: "Rhondda Cynon Taf", e: 296622, n: 205565, at: 459 },
      { name: "Pwllheli", area: "Gwynedd", e: 237558, n: 335238, at: 505 },
      { name: "Cefn-coed-y-cymmer", area: "Merthyr Tydfil", e: 303181, n: 207801, at: 542 },
    ],
    credits: "old-british-churches-25k",
  },
  {
    id: "Ug73MgB_P-c",
    title: "5 UK Towns Where Nobody Can Sell Their House in 2026",
    short: "Towns where nobody can sell",
    published: "2026-12-10",
    length: "13:37",
    places: [
      { name: "Canary Wharf", area: "London", e: 537272, n: 180348, at: 42 },
      { name: "Burnham Market", area: "Norfolk", e: 583236, n: 342134, at: 188 },
      { name: "Bakewell", area: "Derbyshire", e: 421754, n: 368481, at: 352 },
      { name: "Matlock", area: "Derbyshire", e: 429894, n: 360294, at: 352 },
      { name: "Dartford", area: "Kent", e: 556195, n: 175407, at: 499 },
      { name: "Lerwick", area: "Shetland", e: 447467, n: 1141434, at: 641 },
    ],
    credits: "uk-crashing-towns-2026",
  },
  {
    id: "SwW1zFUkj5M",
    title: "You Can Buy an Old British Railway Station for £32,500 | Here's the Catch",
    short: "Old railway stations",
    published: "2026-12-06",
    length: "11:24",
    places: [
      { name: "Torre", area: "Devon", e: 290794, n: 64497, at: 132 },
      { name: "Holland Arms", area: "Anglesey", e: 246905, n: 371730, at: 251 },
      { name: "Llanishen", area: "Cardiff", e: 317680, n: 181581, at: 343 },
      { name: "Whittingham", area: "Northumberland", e: 408804, n: 612927, at: 416 },
    ],
    credits: "uk-old-railway-stations",
  },
  {
    id: "sO914UPho2s",
    title: "7 UK Towns Where Houses Actually Sold Under £60,000 (Not Auction)",
    short: "Sold for under £60,000",
    published: "2026-12-03",
    length: "17:40",
    places: [
      { name: "Ashington", area: "Northumberland", e: 427540, n: 587733, at: 93 },
      { name: "Goldthorpe", area: "South Yorkshire", e: 446180, n: 404372, at: 216 },
      { name: "Nelson", area: "Lancashire", e: 385784, n: 437909, at: 340 },
      { name: "Burslem", area: "Stoke-on-Trent", e: 387099, n: 349909, at: 473 },
      { name: "Ferndale", area: "Rhondda Cynon Taf", e: 299917, n: 196881, at: 586 },
      { name: "New Cumnock", area: "East Ayrshire", e: 261785, n: 613602, at: 741 },
      { name: "Wick", area: "Caithness", e: 336354, n: 951004, at: 869 },
    ],
    credits: "uk-towns-under-60k-no-auctions",
  },
  {
    id: "HTfee7sG_mc",
    title: "7 UK Seaside Towns Where £35,000 Buys a House",
    short: "Seaside towns",
    published: "2026-10-18",
    length: "16:46",
    credits: "seaside-towns-35k",
    places: [
      { name: "Morecambe", area: "Lancashire", e: 343624, n: 464391, at: 89 },
      { name: "Rhyl", area: "Denbighshire", e: 300686, n: 381458, at: 213 },
      { name: "Withernsea", area: "East Yorkshire", e: 534107, n: 428027, at: 342 },
      { name: "Fleetwood", area: "Lancashire", e: 332151, n: 446894, at: 450 },
      { name: "Saltcoats", area: "North Ayrshire", e: 224611, n: 641387, at: 572 },
      { name: "Jaywick", area: "Essex", e: 615363, n: 213138, at: 692 },
      { name: "Blackpool", area: "Lancashire", e: 330873, n: 436578, at: 800 },
    ],
  },
  {
    id: "hxOX-ldRYM4",
    title: "The Council Said \"Don't Spend Money Here.\" What Was Life Like Inside?",
    short: "Category D villages",
    published: "2026-10-11",
    length: "10:23",
    places: [],
  },
  {
    id: "8dl7fFEVKCA",
    title: "7 English Villages Where £45,000 Still Buys a House With a Garden",
    short: "Villages with a garden",
    published: "2026-10-04",
    length: "11:36",
    places: [
      { name: "Trimdon", area: "County Durham", e: 436919, n: 534046, at: 50 },
      { name: "Blackhall Colliery", area: "County Durham", e: 445781, n: 539568, at: 117 },
      { name: "Sunnybrow", area: "County Durham", e: 419463, n: 534314, at: 175 },
      { name: "Cleator Moor", area: "Cumbria", e: 301895, n: 515114, at: 286 },
      { name: "Frizington", area: "Cumbria", e: 303365, n: 517148, at: 342 },
      { name: "Horden", area: "County Durham", e: 444291, n: 541353, at: 433 },
      { name: "Easington Colliery", area: "County Durham", e: 443583, n: 543841, at: 494 },
    ],
  },
  {
    id: "V8PUQUI3EEw",
    title: "7 English Towns Where Houses Sell for Less Than a Car",
    short: "Cheaper than a car",
    published: "2026-09-20",
    length: "14:17",
    places: [
      { name: "Middlesbrough", area: "North Yorkshire", e: 449431, n: 520403, at: 0 },
      { name: "Bradford", area: "West Yorkshire", e: 416267, n: 432746, at: 119 },
      { name: "Kilbirnie", area: "North Ayrshire", e: 231581, n: 654619, at: 200 },
      { name: "Ferndale", area: "Rhondda Cynon Taf", e: 299917, n: 196881, at: 262 },
      { name: "Grimsby", area: "Lincolnshire", e: 527004, n: 409318, at: 333 },
      { name: "Sunderland", area: "Tyne and Wear", e: 439612, n: 556556, at: 410 },
      { name: "Peterlee", area: "County Durham", e: 442847, n: 540850, at: 480 },
      { name: "Greenock", area: "Inverclyde", e: 227932, n: 676263, at: 560 },
    ],
  },
  {
    id: "mab7Ptcaqqc",
    title: "The Chimneys Nobody Uses Anymore",
    short: "Chimneys",
    published: "2026-09-14",
    length: "7:50",
    places: [],
  },
  {
    id: "cHt4jPRLvMQ",
    title: "Britain's Lost Atlantis: The City Hiding Under The Sea",
    short: "The city under the sea",
    published: "2026-09-10",
    length: "9:24",
    places: [{ name: "Dunwich", area: "Suffolk", e: 647442, n: 270239, at: 0 }],
  },
  {
    id: "wh_bUQPrqJU",
    title: "Why Retirees Are Selling Their Homes in the South to Move Here?",
    short: "Where retirees are moving",
    published: "2026-08-31",
    length: "10:59",
    places: [{ name: "Saltburn-by-the-Sea", area: "North Yorkshire", e: 466441, n: 521289, at: 0 }],
  },
  {
    id: "BJ4CbpiV4ds",
    title: "The English Village Where Houses Cost Less",
    short: "England's cheapest streets",
    published: "2026-08-24",
    length: "8:27",
    places: [
      { name: "Ferryhill", area: "County Durham", e: 428664, n: 532757, at: 50 },
      { name: "Shildon", area: "County Durham", e: 423099, n: 526624, at: 50 },
    ],
  },
];

export const CHANNEL_URL = "https://www.youtube.com/@BritainOffMap0";
export const SUBSCRIBE_URL = `${CHANNEL_URL}?sub_confirmation=1`;

export function filmUrl(id: string, at = 0): string {
  return `https://www.youtube.com/watch?v=${id}${at > 0 ? `&t=${at}s` : ""}`;
}

export function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/** "11:37" or "1:02:03" to seconds. Returns null for anything else. */
export function parseClock(value: string): number | null {
  if (!/^\d+(:\d{2}){1,2}$/.test(value)) return null;
  return value.split(":").reduce((total, part) => total * 60 + Number(part), 0);
}
