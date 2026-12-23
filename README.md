# tamil-number-words

Convert whole numbers to Tamil words, using the Indian system (ஆயிரம், லட்சம், கோடி). Useful for bills, invoices and cheques.

எண்களைத் தமிழ் வார்த்தைகளாக மாற்றும் ஒரு சிறிய JavaScript library.

## Usage

```js
const { toTamilWords } = require('./index.js');

toTamilWords(125);    // 'நூற்று இருபத்தைந்து'
toTamilWords(150000); // 'ஒரு லட்சத்து ஐம்பதாயிரம்'
```

Accepts whole numbers from 0 to 99,99,99,999. Anything else throws a `RangeError`.

## Test

```sh
node --test
```

Corrections to the Tamil spellings are welcome: open an issue with the number, the current output and the expected words.

## License

MIT
