// Convert whole numbers to Tamil words using the Indian system (ஆயிரம், லட்சம், கோடி).

const ONES = ['', 'ஒன்று', 'இரண்டு', 'மூன்று', 'நான்கு', 'ஐந்து', 'ஆறு', 'ஏழு', 'எட்டு', 'ஒன்பது'];
const TEENS = ['பத்து', 'பதினொன்று', 'பன்னிரண்டு', 'பதிமூன்று', 'பதினான்கு', 'பதினைந்து', 'பதினாறு', 'பதினேழு', 'பதினெட்டு', 'பத்தொன்பது'];
const TENS = ['', '', 'இருபது', 'முப்பது', 'நாற்பது', 'ஐம்பது', 'அறுபது', 'எழுபது', 'எண்பது', 'தொண்ணூறு'];
const TENS_STEM = ['', '', 'இருபத்த', 'முப்பத்த', 'நாற்பத்த', 'ஐம்பத்த', 'அறுபத்த', 'எழுபத்த', 'எண்பத்த', 'தொண்ணூற்ற'];
// What follows the stem for each unit digit, with the vowel sandhi applied.
const TENS_TAIL = ['', 'ொன்று', 'ிரண்டு', 'ுமூன்று', 'ுநான்கு', 'ைந்து', 'ாறு', 'ேழு', 'ெட்டு', 'ொன்பது'];
const HUNDREDS = ['', 'நூறு', 'இருநூறு', 'முந்நூறு', 'நானூறு', 'ஐநூறு', 'அறுநூறு', 'எழுநூறு', 'எண்ணூறு', 'தொள்ளாயிரம்'];
const HUNDREDS_JOIN = ['', 'நூற்று', 'இருநூற்று', 'முந்நூற்று', 'நானூற்று', 'ஐநூற்று', 'அறுநூற்று', 'எழுநூற்று', 'எண்ணூற்று', 'தொள்ளாயிரத்து'];

const MAX = 999999999; // 99,99,99,999

function belowHundred(n) {
  if (n < 10) return ONES[n];
  if (n < 20) return TEENS[n - 10];
  const ten = Math.floor(n / 10);
  const one = n % 10;
  return one === 0 ? TENS[ten] : TENS_STEM[ten] + TENS_TAIL[one];
}

// "n ஆயிரம்", where the multiplier and ஆயிரம் join into one word.
function thousands(n) {
  if (n === 1) return 'ஆயிரம்';
  if (n === 3) return 'மூவாயிரம்';
  if (n === 5) return 'ஐயாயிரம்';
  const word = belowHundred(n);
  if (word.endsWith('ொன்று')) return word.slice(0, -'ொன்று'.length) + 'ோராயிரம்';
  if (word.endsWith('ுமூன்று')) return word.slice(0, -'மூன்று'.length) + ' மூவாயிரம்';
  return word.slice(0, -1) + 'ாயிரம்'; // drop the final ு
}

// The multiplier in front of லட்சம் or கோடி: "ஒன்று" becomes "ஒரு".
function multiplier(n) {
  if (n === 1) return 'ஒரு';
  return belowHundred(n).replace(/ொன்று$/, 'ோரு');
}

function toTamilWords(value) {
  if (!Number.isInteger(value) || value < 0 || value > MAX) {
    throw new RangeError(`Expected a whole number from 0 to ${MAX}, got ${value}`);
  }
  if (value === 0) return 'பூஜ்ஜியம்';

  const crore = Math.floor(value / 10000000);
  const lakh = Math.floor(value / 100000) % 100;
  const thousand = Math.floor(value / 1000) % 100;
  const hundred = Math.floor(value / 100) % 10;
  const rest = value % 100;

  const parts = [];
  if (crore) {
    parts.push(`${multiplier(crore)} ${value % 10000000 ? 'கோடியே' : 'கோடி'}`);
  }
  if (lakh) {
    parts.push(`${multiplier(lakh)} ${value % 100000 ? 'லட்சத்து' : 'லட்சம்'}`);
  }
  if (thousand) {
    const word = thousands(thousand);
    parts.push(value % 1000 ? word.replace(/ம்$/, 'த்து') : word);
  }
  if (hundred) {
    parts.push(rest ? HUNDREDS_JOIN[hundred] : HUNDREDS[hundred]);
  }
  if (rest) parts.push(belowHundred(rest));
  return parts.join(' ');
}

module.exports = { toTamilWords, MAX };
