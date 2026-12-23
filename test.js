const test = require('node:test');
const assert = require('node:assert');
const { toTamilWords, MAX } = require('./index.js');

const cases = [
  [0, 'பூஜ்ஜியம்'],
  [7, 'ஏழு'],
  [15, 'பதினைந்து'],
  [21, 'இருபத்தொன்று'],
  [43, 'நாற்பத்துமூன்று'],
  [99, 'தொண்ணூற்றொன்பது'],
  [100, 'நூறு'],
  [125, 'நூற்று இருபத்தைந்து'],
  [900, 'தொள்ளாயிரம்'],
  [1000, 'ஆயிரம்'],
  [1001, 'ஆயிரத்து ஒன்று'],
  [3000, 'மூவாயிரம்'],
  [5000, 'ஐயாயிரம்'],
  [11000, 'பதினோராயிரம்'],
  [23000, 'இருபத்து மூவாயிரம்'],
  [25500, 'இருபத்தைந்தாயிரத்து ஐநூறு'],
  [100000, 'ஒரு லட்சம்'],
  [2100000, 'இருபத்தோரு லட்சம்'],
  [150000, 'ஒரு லட்சத்து ஐம்பதாயிரம்'],
  [10000000, 'ஒரு கோடி'],
  [20000005, 'இரண்டு கோடியே ஐந்து'],
];

for (const [input, expected] of cases) {
  test(`${input}`, () => assert.strictEqual(toTamilWords(input), expected));
}

test('rejects values outside the range', () => {
  for (const bad of [-1, 1.5, MAX + 1, NaN, '5']) {
    assert.throws(() => toTamilWords(bad), RangeError);
  }
});
