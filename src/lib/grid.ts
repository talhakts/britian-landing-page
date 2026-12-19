const LETTERS = "ABCDEFGHJKLMNOPQRSTUVWXYZ"; // the National Grid skips I

/** Two-letter code for a 100 km National Grid square, e.g. (4, 5) => "NZ". */
export function squareLetters(e100: number, n100: number): string {
  const first = 19 - n100 - ((19 - n100) % 5) + Math.floor((e100 + 10) / 5);
  const second = (((19 - n100) * 5) % 25) + (e100 % 5);
  return LETTERS[first] + LETTERS[second];
}

/** Six-figure Ordnance Survey grid reference, e.g. "NZ 286 327". */
export function gridRef(easting: number, northing: number): string {
  const square = squareLetters(Math.floor(easting / 100000), Math.floor(northing / 100000));
  const three = (v: number) => String(Math.floor((v % 100000) / 100)).padStart(3, "0");
  return `${square} ${three(easting)} ${three(northing)}`;
}
