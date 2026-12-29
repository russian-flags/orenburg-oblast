# @russian-flags/orenburg-oblast

[English version](./README.en.md)

ESM-коллекция SVG-флагов городов Оренбургской области. Пакет можно использовать как npm-зависимость в JavaScript/TypeScript-проекте или как подключаемый набор SVG-файлов и ленивых загрузчиков.

[Список городов Оренбургской области](https://ru.wikipedia.org/wiki/Города_Оренбургской_области) содержит 12 записей. В пакет включено флагов — 10. Посёлки и сёла исключены.

Для части городов указан флаг округа или района. Реконструкции могут отличаться от оригиналов в деталях.

Файлы находятся в `assets/<slug>/index.svg`; при сборке их копии попадают в `dist/flags/<slug>.svg`.

## Состав коллекции

Не включены города Бугуруслан, Ясный.

Названия городов в таблице превью ведут к источникам флагов. Подписи для атрибута `alt` хранятся в поле `flagAlt` в [`src/settlements.ts`](./src/settlements.ts).

Для следующих городов показаны флаги муниципальных образований — Абдулино. Прежние варианты доступны в файлах `assets/<slug>/alternative.svg`. Они не входят в API пакета.

## Превью

| Город | Флаг | Размер | slug |
| --- | --- | ---: | --- |
| [Абдулино](<https://commons.wikimedia.org/wiki/File:Flag_of_Abdulinsky_rayon_(Orenburg_oblast).png>) | <img src="./assets/abdulino/index.svg" width="120" alt="Абдулино"> | 19,17 Кбайт | `abdulino` |
| [Бузулук](<https://commons.wikimedia.org/wiki/File:Flag_of_Buzuluk_(Orenburg_oblast).png>) | <img src="./assets/buzuluk/index.svg" width="120" alt="Бузулук"> | 2,68 Кбайт | `buzuluk` |
| [Гай](<https://www.vexillographia.ru/russia/subjects/towns/gaiski.htm>) | <img src="./assets/gay/index.svg" width="120" alt="Гай"> | 645 байт | `gay` |
| [Кувандык](<https://commons.wikimedia.org/wiki/File:Flag_of_Kuvandyksky_rayon_(Orenburg_oblast).png>) | <img src="./assets/kuvandyk/index.svg" width="120" alt="Кувандык"> | 29,59 Кбайт | `kuvandyk` |
| [Медногорск](<https://commons.wikimedia.org/wiki/File:Flag_of_Mednogorsk_(Orenburg_oblast).png>) | <img src="./assets/mednogorsk/index.svg" width="120" alt="Медногорск"> | 9,86 Кбайт | `mednogorsk` |
| [Новотроицк](<https://commons.wikimedia.org/wiki/File:Flag_of_Novotroitsk_(Orenburg_oblast).png>) | <img src="./assets/novotroitsk/index.svg" width="120" alt="Новотроицк"> | 752 байт | `novotroitsk` |
| [Оренбург](<https://commons.wikimedia.org/wiki/File:Flag_of_Orenburg.svg>) | <img src="./assets/orenburg/index.svg" width="120" alt="Оренбург"> | 62,50 Кбайт | `orenburg` |
| [Орск](<https://commons.wikimedia.org/wiki/File:Flag_of_Orsk,_Orenburg_region.svg>) | <img src="./assets/orsk/index.svg" width="120" alt="Орск"> | 16,28 Кбайт | `orsk` |
| [Соль-Илецк](<https://commons.wikimedia.org/wiki/File:Flag_of_Sol-Iletsky_district.png>) | <img src="./assets/sol-iletsk/index.svg" width="120" alt="Соль-Илецк"> | 30,50 Кбайт | `sol-iletsk` |
| [Сорочинск](<https://commons.wikimedia.org/wiki/File:Flag_of_Sorochinsk_(Orenburg_oblast).png>) | <img src="./assets/sorochinsk/index.svg" width="120" alt="Сорочинск"> | 10,38 Кбайт | `sorochinsk` |

## Возможности

- Метаданные и SVG-флаги городов в каталоге (10).
- ESM-сборка с TypeScript-типами.
- Ленивые загрузчики для каждого флага.
- Поиск флага по slug, коду, русскому/английскому названию или alias.
- Прямой импорт SVG-файлов через `flags/<slug>` или `svg/<slug>`.

## Установка

После публикации в npm:

```bash
npm install @russian-flags/orenburg-oblast
```

Для локальной проверки из другого проекта:

```bash
npm install /path/to/orenburg-oblast
```

## Быстрый старт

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
  alt: "Флаг города Оренбург",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` — алиас для `loadFlagImage`. Функция лениво импортирует модуль нужного флага, создаёт `<img>` и по умолчанию задаёт `loading="lazy"` и `decoding="async"`.

API создания изображений (`loadFlag`, `loadFlagImage`, `createFlagImage`) рассчитан на браузер и требует глобальный `Image`/DOM. Метаданные и функции поиска можно использовать в Node.js без DOM.

## Подключение SVG напрямую

```js
import flagUrl from "@russian-flags/orenburg-oblast/flags/orenburg";
import svgUrl from "@russian-flags/orenburg-oblast/svg/orenburg";

console.log(flagUrl);
console.log(svgUrl);
```

Вариант с расширением тоже поддерживается:

```js
import flagUrl from "@russian-flags/orenburg-oblast/flags/orenburg.svg";
import svgUrl from "@russian-flags/orenburg-oblast/svg/orenburg.svg";
```

`flags/<slug>` и `svg/<slug>` указывают на один и тот же файл внутри пакета:

```text
dist/flags/<slug>.svg
```

Default-импорт SVG возвращает URL-строку и требует сборщик с поддержкой SVG-ассетов, например Vite, webpack или Parcel. Нативный Node.js не импортирует `.svg` как JavaScript-модуль; для него используйте API метаданных или обычный путь к файлу.

После публикации пакет также можно использовать как источник SVG через npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/orenburg-oblast@0.1.0/dist/flags/orenburg.svg" alt="Флаг города Оренбург" />
```

## Поиск города

В большинство функций можно передавать:

- slug: `"sol-iletsk"`;
- код: `"SOL_ILETSK"`;
- русское название: `"Соль-Илецк"`;
- английское название: `"Sol-Iletsk"`;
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

Ввод нормализуется: пробелы по краям удаляются, регистр не важен, `ё` считается как `е`, пробелы и `_` заменяются на `-`.

## Preload

`preloadFlag` запускает загрузку модуля SVG без ожидания результата. Это удобно на `hover`, `focus` или перед появлением строки во viewport.

```js
import { preloadFlag } from "@russian-flags/orenburg-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("orenburg");
});
```

Неизвестные значения игнорируются и не выбрасывают ошибку.

## API

| Экспорт | Описание |
| --- | --- |
| `settlements` | Массив метаданных `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Массив всех доступных slug. |
| `normalizeSettlementInput(input)` | Нормализует пользовательский ввод перед поиском. |
| `resolveSettlementSlug(input)` | Возвращает slug по slug, коду, названию или alias. |
| `getFlagModuleLoader(input)` | Возвращает ленивый загрузчик модуля флага или `undefined`. |
| `loadFlagModule(input)` | Лениво импортирует модуль флага. Бросает ошибку для неизвестного значения. |
| `loadFlagImage(input, options)` | В браузере загружает флаг и возвращает `HTMLImageElement`; отклоняет Promise для неизвестного значения. |
| `loadFlag(input, options)` | Алиас для `loadFlagImage` с тем же поведением. |
| `preloadFlag(input)` | Запускает загрузку модуля без ожидания результата. |
| `createFlagImage(src, defaultAlt, options)` | Создаёт и настраивает `<img>` для SVG-флага. |

## Типы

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

## Демо

```bash
cd examples
npm install
npm run dev
```

Vite откроет страницу примера в браузере. В отличие от npm API пакета, пример отображает SVG напрямую из `assets`.

## Разработка

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Сборка:

1. `scripts/build-source.js` читает `src/settlements.ts`, проверяет `assets/<slug>/index.svg` и генерирует TypeScript-исходники.
2. `scripts/build.js` собирает JavaScript через `esbuild` и копирует SVG в `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` генерирует `.d.ts` в `dist`.

Чтобы обновить флаг, замените файл `assets/<slug>/index.svg` и запустите `npm run build`. Сохраните у SVG атрибуты `xmlns="http://www.w3.org/2000/svg"` и `viewBox`: они нужны для проверки и масштабирования.

Каталог `examples/` исключён из npm-пакета через поле `files` в `package.json` и дополнительно через `.npmignore`.

## Репозиторий

- GitHub: <https://github.com/russian-flags/orenburg-oblast>
- Issues: <https://github.com/russian-flags/orenburg-oblast/issues>

## Лицензия

Код пакета распространяется по лицензии MIT. SVG-флаги изображают официальные муниципальные символы и не лицензируются этим пакетом на условиях MIT. Использование названий, эмблем и официальных символов может регулироваться отдельно; подробности см. в [LICENSE](./LICENSE).
