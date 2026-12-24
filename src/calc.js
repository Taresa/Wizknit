// Body and sleeve math for a set-in sleeve pullover knit flat, bottom-up.
// All lengths are inches. Gauge is stitches and rows per 4 inches.
// Necklines are not calculated yet: the front matches the back until they are.

const CAP_EASE = 0.25; // extra length on each half of the sleeve cap
const CAP_TOP_WIDTH = 3; // width bound off at the top of the cap
const SLEEVE_STRAIGHT = 1; // worked even below the underarm
const SELVEDGE = 2; // one stitch per side, taken up by the seam

const even = (n) => 2 * Math.round(n / 2);

/** `length` is hem to outer shoulder plus shoulder slope; `armholeDepth` stops where the slope starts. */
export function calculate(input) {
  for (const [name, value] of Object.entries(input)) {
    if (!Number.isFinite(value) || value <= 0) {
      throw new Error(`${name} must be a number above zero`);
    }
  }
  const stitchesPerInch = input.stitchGauge / 4;
  const rowsPerInch = input.rowGauge / 4;
  const stitches = (inches) => even(inches * stitchesPerInch);
  const rows = (inches) => even(inches * rowsPerInch);

  const body = bodyPiece(input, stitches, rows);
  const armholeLength = edgeLength(body.armhole, body.armholeRows, stitchesPerInch, rowsPerInch);
  const sleeve = sleevePiece(input, body.armhole, armholeLength, stitches, rows, stitchesPerInch, rowsPerInch);

  return { body: { ...body, armholeLength }, sleeve };
}

function bodyPiece(input, stitches, rows) {
  const castOn = stitches((input.chest + input.ease) / 2);
  const crossBack = stitches(input.crossBack);
  const neck = stitches(input.neckWidth);
  const perSide = (castOn - crossBack) / 2;
  if (perSide < 1) throw new Error('crossBack must be narrower than half the finished chest');
  if (neck >= crossBack) throw new Error('neckWidth must be narrower than crossBack');

  const first = Math.ceil(perSide / 2);
  const second = Math.min(2, perSide - first);
  const armhole = { first, second, decreases: perSide - first - second };

  const ribRows = rows(input.ribDepth);
  const underarmRows = rows(input.length - input.armholeDepth - input.shoulderSlope);
  const armholeRows = rows(input.armholeDepth);
  const slopeRows = rows(input.shoulderSlope);
  if (underarmRows <= ribRows) throw new Error('length is too short for this armhole and ribbing');
  // Two bind-off rows per armhole step, then one decrease every other row.
  if (armholeRows < 4 + 2 * armhole.decreases) throw new Error('armholeDepth is too short for the shaping');

  const shoulder = (crossBack + SELVEDGE - neck) / 2;
  const shoulderSteps = split(shoulder, Math.max(1, slopeRows / 2));

  return { castOn: castOn + SELVEDGE, crossBack: crossBack + SELVEDGE, neck, ribRows, underarmRows, armhole, armholeRows, slopeRows, shoulderSteps };
}

function sleevePiece(input, armhole, armholeLength, stitches, rows, stitchesPerInch, rowsPerInch) {
  const castOn = stitches(input.wrist + input.wristEase);
  const upper = stitches(input.upperArm + input.upperArmEase);
  const increases = (upper - castOn) / 2;
  if (increases < 0) throw new Error('upper arm must be at least as wide as the cuff');

  const ribRows = rows(input.ribDepth);
  const underarmRows = rows(input.sleeveLength);
  const shapingRows = underarmRows - ribRows - rows(SLEEVE_STRAIGHT);
  if (shapingRows < increases * 2) throw new Error('sleeveLength is too short for the increases');
  // Right-side row numbers, counted from the top of the ribbing, spread evenly.
  const increaseRows = Array.from(
    { length: increases },
    (_, i) => 2 * Math.floor(((i + 0.5) * shapingRows) / (2 * increases)) + 1,
  );

  const { first, second } = armhole;
  const top = Math.min(stitches(CAP_TOP_WIDTH), upper - 2 * (first + second));
  const decreases = (upper - 2 * (first + second) - top) / 2;
  if (decreases < 0) throw new Error('upper arm is too narrow for this armhole');

  const flat = (first + second + top / 2) / stitchesPerInch;
  const slant = armholeLength + CAP_EASE - flat;
  const across = decreases / stitchesPerInch;
  if (slant <= across) throw new Error('sleeve is too wide to fit this armhole');
  const shapingCapRows = rows(Math.sqrt(slant ** 2 - across ** 2));
  const capRows = shapingCapRows + 4; // plus the four bind-off rows
  if (decreases > shapingCapRows) throw new Error('sleeve cap is too short for its decreases');

  const capLength = flat + Math.hypot(across, shapingCapRows / rowsPerInch);

  return {
    castOn: castOn + SELVEDGE, upper: upper + SELVEDGE, ribRows, underarmRows, increaseRows,
    cap: { first, second, decreases, top: top + SELVEDGE, rows: capRows, length: capLength },
  };
}

// Length of one armhole edge: bound-off stitches, the slanted decreases, then straight.
function edgeLength({ first, second, decreases }, totalRows, stitchesPerInch, rowsPerInch) {
  const slantRows = 2 * decreases;
  const straightRows = totalRows - 4 - slantRows;
  return (
    (first + second) / stitchesPerInch +
    Math.hypot(decreases / stitchesPerInch, slantRows / rowsPerInch) +
    (straightRows + 4) / rowsPerInch
  );
}

// Divides stitches into near-equal bind-off steps, larger steps first.
function split(total, steps) {
  return Array.from({ length: steps }, (_, i) => Math.floor(total / steps) + (i < total % steps ? 1 : 0));
}
