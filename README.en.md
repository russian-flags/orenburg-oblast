# @russian-flags/orenburg-oblast

[Русская версия](./README.md)

Native ESM collection of SVG city flags and city metadata for Orenburg Oblast, Russia. The package can be used as an npm dependency in JavaScript/TypeScript projects or as a local set of SVG files and lazy loaders.

The [city list](https://ru.wikipedia.org/wiki/Города_Оренбургской_области) contains 12 cities. The package includes 10 flags. Townships and villages are excluded.

Some entries represent the surrounding municipality. Reconstructions may differ in detail.

Files live at `assets/<slug>/index.svg`, and the build copies them to `dist/flags/<slug>.svg`.

## Coverage

No flag is bundled for Buguruslan, Yasny.

The city names in the preview link to the flag sources. The default image descriptions (`flagAlt`) are in [`src/settlements.ts`](./src/settlements.ts).

Municipal flags are shown for Abdulino. Earlier designs are preserved in `assets/<slug>/alternative.svg` and are excluded from the package API.

## Preview

| City | Flag | Size | slug |
| --- | --- | ---: | --- |
| [Abdulino](<https://commons.wikimedia.org/wiki/File:Flag_of_Abdulinsky_rayon_(Orenburg_oblast).png>) | <img src="./assets/abdulino/index.svg" width="120" alt="Abdulino"> | 19.17 KB | `abdulino` |
| [Buzuluk](<https://commons.wikimedia.org/wiki/File:Flag_of_Buzuluk_(Orenburg_oblast).png>) | <img src="./assets/buzuluk/index.svg" width="120" alt="Buzuluk"> | 2.68 KB | `buzuluk` |
| [Gay](<https://www.vexillographia.ru/russia/subjects/towns/gaiski.htm>) | <img src="./assets/gay/index.svg" width="120" alt="Gay"> | 645 bytes | `gay` |
| [Kuvandyk](<https://commons.wikimedia.org/wiki/File:Flag_of_Kuvandyksky_rayon_(Orenburg_oblast).png>) | <img src="./assets/kuvandyk/index.svg" width="120" alt="Kuvandyk"> | 29.59 KB | `kuvandyk` |
| [Mednogorsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Mednogorsk_(Orenburg_oblast).png>) | <img src="./assets/mednogorsk/index.svg" width="120" alt="Mednogorsk"> | 9.86 KB | `mednogorsk` |
| [Novotroitsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Novotroitsk_(Orenburg_oblast).png>) | <img src="./assets/novotroitsk/index.svg" width="120" alt="Novotroitsk"> | 752 bytes | `novotroitsk` |
| [Orenburg](<https://commons.wikimedia.org/wiki/File:Flag_of_Orenburg.svg>) | <img src="./assets/orenburg/index.svg" width="120" alt="Orenburg"> | 62.50 KB | `orenburg` |
| [Orsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Orsk,_Orenburg_region.svg>) | <img src="./assets/orsk/index.svg" width="120" alt="Orsk"> | 16.28 KB | `orsk` |
| [Sol-Iletsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Sol-Iletsky_district.png>) | <img src="./assets/sol-iletsk/index.svg" width="120" alt="Sol-Iletsk"> | 30.50 KB | `sol-iletsk` |
| [Sorochinsk](<https://commons.wikimedia.org/wiki/File:Flag_of_Sorochinsk_(Orenburg_oblast).png>) | <img src="./assets/sorochinsk/index.svg" width="120" alt="Sorochinsk"> | 10.38 KB | `sorochinsk` |

## Features

- Metadata and SVG flags for 10 cities.
- ESM build with TypeScript types.
- Lazy loaders for every flag.
- Flag lookup by slug, code, Russian/English name, or alias.
- Direct SVG imports through `flags/<slug>` or `svg/<slug>`.

## Installation

After publication to npm:

```bash
npm install @russian-flags/orenburg-oblast
```

For a local check from a separate consumer project:

```bash
npm install /path/to/orenburg-oblast
```

## Quick Start

```js
import { loadFlag, settlements } from "@russian-flags/orenburg-oblast";

console.log(settlements[0]);
// {
//   "slug": "abdulino",
//   "code": "ABDULINO",
//   "nameRu": "Абдулино",
//   "nameEn": "Abdulino",
//   "flagAlt": "Флаг Абдулинского городского округа",
//   "aliases": []
// }

const image = await loadFlag("orenburg", {
  alt: "Flag of Orenburg",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` is an alias for `loadFlagImage`. It lazily imports the requested flag module, creates an `<img>`, and sets `loading="lazy"` and `decoding="async"` by default.

The image creation APIs target browsers and require a global `Image`/DOM. Metadata and lookup helpers work in Node.js without a DOM.

## Direct SVG Imports

```js
import flagUrl from "@russian-flags/orenburg-oblast/flags/orenburg";
import svgUrl from "@russian-flags/orenburg-oblast/svg/orenburg";

console.log(flagUrl);
console.log(svgUrl);
```

The extension variant is supported too:

```js
import flagUrl from "@russian-flags/orenburg-oblast/flags/orenburg.svg";
import svgUrl from "@russian-flags/orenburg-oblast/svg/orenburg.svg";
```

`flags/<slug>` and `svg/<slug>` point to the same package file:

```text
dist/flags/<slug>.svg
```

Default-importing an SVG returns a URL string and requires a bundler with SVG asset support, such as Vite, webpack, or Parcel. Native Node.js does not import `.svg` files as JavaScript modules; use the metadata API or a regular file path there.

After publication, the package can also serve SVG files through an npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/orenburg-oblast@0.1.0/dist/flags/orenburg.svg" alt="Flag of Orenburg" />
```

## City Lookup

Most functions accept:

- slug: `"sol-iletsk"`;
- code: `"SOL_ILETSK"`;
- Russian name: `"Соль-Илецк"`;
- English name: `"Sol-Iletsk"`;
- alias: `"Sol-Iletsk"`.

```js
import {
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "@russian-flags/orenburg-oblast";

console.log(settlements.length); // 10
console.log(settlementSlugs.includes("orenburg")); // true

console.log(resolveSettlementSlug("ORENBURG")); // "orenburg"
console.log(resolveSettlementSlug("Оренбург")); // "orenburg"
console.log(resolveSettlementSlug("SOL_ILETSK")); // "sol-iletsk"
console.log(resolveSettlementSlug("Sol-Iletsk")); // "sol-iletsk"
console.log(resolveSettlementSlug("unknown")); // undefined
```

Input is normalized: leading/trailing whitespace is trimmed, case does not matter, `ё` is treated as `е`, and spaces or `_` are replaced with `-`.

## Preload

`preloadFlag` starts loading an SVG module without waiting for it. This is useful on `hover`, `focus`, or before a row enters the viewport.

```js
import { preloadFlag } from "@russian-flags/orenburg-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("orenburg");
});
```

Unknown values are ignored and do not throw.

## API

| Export | Description |
| --- | --- |
| `settlements` | Metadata array `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Array of all available slugs. |
| `normalizeSettlementInput(input)` | Normalizes user input before lookup. |
| `resolveSettlementSlug(input)` | Returns a slug by slug, code, name, or alias. |
| `getFlagModuleLoader(input)` | Returns a lazy flag module loader or `undefined`. |
| `loadFlagModule(input)` | Lazily imports a flag module and throws for unknown input. |
| `loadFlagImage(input, options)` | Loads a flag in the browser and returns an `HTMLImageElement`; rejects for unknown input. |
| `loadFlag(input, options)` | Alias for `loadFlagImage` with the same behavior. |
| `preloadFlag(input)` | Starts module loading without awaiting it. |
| `createFlagImage(src, defaultAlt, options)` | Creates and configures an `<img>` for an SVG flag. |

## Types

```ts
import type {
  FlagImageOptions,
  FlagImageAttributeValue,
  FlagImageFactory,
  FlagModule,
  SettlementInput,
  SettlementMeta,
  SettlementSlug,
} from "@russian-flags/orenburg-oblast";
```

## Demo

```bash
cd examples
npm install
npm run dev
```

Vite opens the example page in the browser. Unlike the package npm API, the example displays SVG directly from `assets`.

## Development

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Build flow:

1. `scripts/build-source.js` reads `src/settlements.ts`, checks `assets/<slug>/index.svg`, and generates TypeScript sources.
2. `scripts/build.js` builds JavaScript with `esbuild` and copies SVG files to `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` emits `.d.ts` files into `dist`.

To update a flag, replace `assets/<slug>/index.svg` and run `npm run build`. Keep the `xmlns="http://www.w3.org/2000/svg"` and `viewBox` attributes for validation and scaling.

The `examples/` directory is excluded from the npm package by `package.json#files` and explicitly by `.npmignore`.

## Repository

- GitHub: <https://github.com/russian-flags/orenburg-oblast>
- Issues: <https://github.com/russian-flags/orenburg-oblast/issues>

## License

Package code is MIT-licensed. The SVG flags depict official municipal symbols and are not licensed under MIT by this package. Use of names, emblems, and official symbols may be regulated separately; see [LICENSE](./LICENSE) for details.
