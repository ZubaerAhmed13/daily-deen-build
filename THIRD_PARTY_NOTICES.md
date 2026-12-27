# Third-party notices

- Lucide official icon set (bundled SVG icon primitives in `src/ui/lucide-*.ts`), ISC License, Copyright (c) 2026 Lucide Icons and Contributors: https://lucide.dev/icons/. The full upstream license (including Feather-derived icons) is retained at `public/LUCIDE_LICENSE.txt`. Icons are stored locally so every screen works offline.

Runtime packages are pinned in package-lock.json:

- Adhan JS, MIT: https://github.com/batoulapps/adhan-js/blob/develop/LICENSE
- Temporal polyfill, ISC: https://github.com/js-temporal/temporal-polyfill
- tz-lookup, CC0-1.0: https://github.com/darkskyapp/tz-lookup
- jsbi (Temporal dependency), Apache-2.0: https://github.com/GoogleChromeLabs/jsbi
- @zxing/library 0.23.0 (barcode reading in browsers without a reader of their own), Apache-2.0: https://github.com/zxing-js/library
- PP-OCRv5 mobile text detection and Latin text recognition, and PP-OCRv6 tiny text recognition (reading ingredients from a photo, on the device), Copyright PaddlePaddle Authors, Apache-2.0: https://github.com/PaddlePaddle/PaddleOCR. `eastern.onnx` (PP-OCRv6 small text recognition, for Chinese and Japanese) and `korean.onnx` (korean_PP-OCRv5_mobile_rec, converted by [RapidOCR](https://github.com/RapidAI/RapidOCR), Apache License 2.0) are changed: rare signs are cut from their last layer and the weights are stored in half precision. `find.onnx` and `spell.onnx` in `public/ocr/pp5/` are the unchanged conversions, and `quick.onnx` is changed from its conversion (the outputs for other than Latin letters, digits and signs are cut from its last layer), from https://github.com/PT-Perkasa-Pilar-Utama/ppu-paddle-ocr-models.
- onnxruntime-web 1.31.1, MIT, Copyright (c) Microsoft Corporation: https://github.com/microsoft/onnxruntime. Runs the reader above; its licence is beside the files.
- magvar 2.2.0, MIT, Copyright (c) 2025 Darren Yeates: https://github.com/dpyeates/magvar. Its WMM2025 coefficients are included by the package; model information: https://www.ncei.noaa.gov/products/world-magnetic-model.

Their published package licences remain authoritative and are retained when installing dependencies. Stage 3 includes the Qur’an text and translation described below. No hadith corpus or recitation audio is included.

The bundled magvar MIT permission notice is reproduced here:

> Copyright (c) 2025 Darren Yeates
>
> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Numeric reference fixtures were computed using the separately retrieved PrayTimes.js v2.5 (https://praytimes.org/code/v2/js/PrayTimes.js); its source code is not redistributed. See docs/validation.md for parameters and SHA-256. Additional factual comparison responses were retrieved from AlAdhan; they are not runtime dependencies or live data sources.

## Worship library content

- Tanzil Quran Text, Uthmani version 1.1, Copyright (C) 2007–2026 Tanzil Project; Creative Commons Attribution 3.0 with the source’s explicit verbatim-only condition. Source: https://tanzil.net/download/ and https://tanzil.net/docs/text_license. The complete downloaded notice is reproduced in `public/content/NOTICES.txt` and in the derived `quran.json`. Arabic strings are unchanged; search normalisation is a separate index.
- Pickthall English translation of meanings (Mohammed Marmaduke William Pickthall), downloaded from https://tanzil.net/trans/en.pickthall. Tanzil translation terms at https://tanzil.net/trans/ permit non-commercial use only. This personal app has no commercial features; future commercial use requires the necessary permissions.
- Surah metadata: Tanzil Project, CC-BY; source https://tanzil.net/res/text/metadata/quran-data.xml.
- Amiri Quran font, SIL Open Font License 1.1. The unchanged downloaded font and full licence are provided as `public/content/AmiriQuran.ttf` and `public/content/OFL.txt`.

`public/content/sources.json` records retrieval URLs and SHA-256 fingerprints. `scripts/build-library.py` validates these before rebuilding; tests check every numbered Arabic and English verse against independent canonical payload hashes. The 14 dua passages reuse complete original verses from the same corpus.

## Calendar validation tooling

- ical.js 2.2.1, Mozilla Public License 2.0: https://github.com/kewisch/ical.js. This pinned development dependency independently parses exported calendars in tests and is not bundled into the app. Its package licence remains authoritative.

## GeoNames city catalogue

`public/places/cities.json` adapts GeoNames cities15000 and administrative-region names, retrieved 21 October 2026. Copyright GeoNames contributors, licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Source: https://download.geonames.org/export/dump/. The transform retains selected columns, expands region codes and sorts by population; archive SHA-256 is recorded in the JSON. See `public/places/NOTICE.txt` and `scripts/build-places.py`.

## Online recitation streams

Original recordings stream directly, only after a listening action, from [Al Quran Cloud / Islamic Network](https://alquran.cloud/cdn). No media is redistributed in this repository or stored by the offline worker. The provider receives media requests. [Provider terms](https://alquran.cloud/terms-and-conditions) (reviewed 21 October 2026) permit personal/educational streaming and retain reciter copyrights. This is not a public-domain or unrestricted commercial licence.

Credited recordings and complete ayah inventories used: Mishary Rashid Alafasy (`ar.alafasy`, 128 kbps); Mahmoud Khalil Al-Husary (`ar.husary`, 64 kbps); Mohamed Siddiq Al-Minshawi, Mujawwad (`ar.minshawimujawwad`, 64 kbps); Abdul Rahman Al-Sudais (`ar.abdurrahmaansudais`, 192 kbps); Abdul Basit Abdus-Samad, Murattal (`ar.abdulbasitmurattal`, 192 kbps). These are original recordings, not synthesised or cloned voices. Qur’anic dua buttons play complete Qur’an verses in the chosen reciter’s recording, including surrounding narrative. No separate hadith-dua audio is claimed.

## Page, juz, hizb and ruku divisions

`src/library/parts-data.ts` holds the number of ayat in each page, juz, hizb and ruku and the place of revelation of each surah, taken from quran-meta 7.1.0 (https://github.com/quran-center/quran-meta), MIT License, Copyright (c) 2020 Quran-Center. The same permission notice as printed above for magvar applies to it.
