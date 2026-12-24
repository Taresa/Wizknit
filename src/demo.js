import { calculate } from './calc.js';
import { sample } from './sample.js';

const { body, sleeve } = calculate(sample);
// Finished width: flat pieces lose one selvedge stitch per side in the seam.
const inches = (stitchCount) => ((stitchCount - 2) / (sample.stitchGauge / 4)).toFixed(1);
const { armhole } = body;
const { cap } = sleeve;

console.log(`BODY (back; front is the same until necklines are added)
  Cast on ${body.castOn} sts (${inches(body.castOn)} in)
  Rib ${body.ribRows} rows, then work to row ${body.underarmRows} from the cast-on
  Armholes, each side: bind off ${armhole.first}, then ${armhole.second}, then decrease 1 st every other row ${armhole.decreases} times
  ${body.crossBack} sts remain (${inches(body.crossBack)} in); armhole is ${body.armholeRows} rows
  Shoulders, each side over ${body.slopeRows} rows: bind off ${body.shoulderSteps.join(', ')} sts
  Back neck: ${body.neck} sts (${(body.neck / (sample.stitchGauge / 4)).toFixed(1)} in)

SLEEVE (make 2)
  Cast on ${sleeve.castOn} sts, rib ${sleeve.ribRows} rows
  Increase 1 st each side on these rows above the rib: ${sleeve.increaseRows.join(', ')}
  ${sleeve.upper} sts (${inches(sleeve.upper)} in); work to row ${sleeve.underarmRows} from the cast-on
  Cap: each side bind off ${cap.first}, then ${cap.second}; decrease ${cap.decreases} sts each side, spread over ${cap.rows - 4} rows
  Bind off ${cap.top} sts; cap is ${cap.rows} rows

FIT CHECK (estimated from the shaping)
  One armhole edge ${body.armholeLength.toFixed(2)} in; half the sleeve cap ${cap.length.toFixed(2)} in`);
