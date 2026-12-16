// The four cases. Each difference lists where it lives in panel coordinates
// (580 x 470) and what changed; the painters in paint-*.js draw variant 0
// (original) and variant 1 (altered twin) so exactly these spots differ.
import { paintHarbor } from './paint-harbor.js';
import { paintMarket } from './paint-market.js';
import { paintObservatory } from './paint-observatory.js';
import { paintGlasshouse } from './paint-glasshouse.js';

export const LEVELS = [
  {
    id: 'harbor',
    name: 'Case 1 · Harbor Dawn',
    short: 'Harbor Dawn',
    tagline: 'Boats, a lighthouse, seven quiet changes.',
    seconds: 95,
    paint: paintHarbor,
    accent: '#ff8a5c',
    differences: [
      { x: 468, y: 64, label: 'a small cloud has drifted away' },
      { x: 392, y: 104, label: 'one gull is missing from the flock' },
      { x: 92, y: 158, label: 'the lighthouse lamp has gone dark' },
      { x: 528, y: 248, label: 'a cottage window is no longer lit' },
      { x: 312, y: 282, label: 'the sail emblem changed colour' },
      { x: 496, y: 330, label: 'the fishing boat lost its pennant' },
      { x: 150, y: 428, label: 'a pier barrel changed colour' },
    ],
  },
  {
    id: 'market',
    name: 'Case 2 · Lantern Market',
    short: 'Lantern Market',
    tagline: 'Dusk stalls and string lights hide nine swaps.',
    seconds: 110,
    paint: paintMarket,
    accent: '#f5b942',
    differences: [
      { x: 532, y: 56, label: 'the moon changed shape' },
      { x: 178, y: 108, label: 'one lantern changed colour' },
      { x: 502, y: 152, label: 'a balloon has floated off' },
      { x: 74, y: 168, label: 'the window plant is gone' },
      { x: 322, y: 188, label: 'the stall sign lost its star' },
      { x: 128, y: 238, label: 'an awning stripe changed colour' },
      { x: 214, y: 368, label: 'the fruit pile swapped oranges for apples' },
      { x: 356, y: 392, label: 'a bottle on the counter changed colour' },
      { x: 438, y: 430, label: 'the market cat is missing' },
    ],
  },
  {
    id: 'observatory',
    name: 'Case 3 · Observatory Night',
    short: 'Observatory Night',
    tagline: 'Stars, pines, a telescope — eleven changes.',
    seconds: 125,
    paint: paintObservatory,
    accent: '#8f9ff2',
    differences: [
      { x: 196, y: 74, label: 'a bright star vanished' },
      { x: 452, y: 84, label: 'the comet is gone' },
      { x: 540, y: 140, label: 'a moon crater appeared' },
      { x: 280, y: 146, label: 'the constellation lost a link' },
      { x: 196, y: 196, label: 'the dome window went dark' },
      { x: 330, y: 214, label: 'the telescope changed colour' },
      { x: 84, y: 292, label: 'the owl left its branch' },
      { x: 470, y: 276, label: 'cabin chimney smoke stopped' },
      { x: 512, y: 356, label: 'a cabin window changed' },
      { x: 150, y: 390, label: 'a path lantern went out' },
      { x: 392, y: 424, label: 'the signpost arrow flipped' },
    ],
  },
  {
    id: 'glasshouse',
    name: 'Case 4 · The Glasshouse',
    short: 'The Glasshouse',
    tagline: 'A botanical dome, twelve changes in the leaves.',
    seconds: 140,
    paint: paintGlasshouse,
    accent: '#2ee6a8',
    differences: [
      { x: 290, y: 58, label: 'a hanging plant is missing' },
      { x: 96, y: 128, label: 'the bird left its birdhouse' },
      { x: 502, y: 154, label: 'a butterfly changed colour' },
      { x: 178, y: 196, label: 'a tall flower changed colour' },
      { x: 410, y: 214, label: 'a leaf cluster lost a leaf' },
      { x: 290, y: 292, label: 'the fountain spray changed' },
      { x: 118, y: 320, label: 'a mushroom lost its spots' },
      { x: 462, y: 338, label: 'the watering can changed colour' },
      { x: 206, y: 402, label: 'a flower pot lost its stripe' },
      { x: 352, y: 408, label: 'the frog hopped away' },
      { x: 78, y: 428, label: 'a stepping stone pattern changed' },
      { x: 508, y: 428, label: 'a small flower is missing' },
    ],
  },
];
