import assert from "node:assert/strict";
import {
  getFlagModuleLoader,
  loadFlag,
  loadFlagImage,
  loadFlagModule,
  preloadFlag,
} from "../dist/dynamic.js";
import { settlements } from "../dist/index.js";
import { installTestImage } from "./helpers/test-image.js";

const ImageCtor = installTestImage();

assert.equal(loadFlag, loadFlagImage);

const cityLoader = getFlagModuleLoader("orenburg");
assert.equal(typeof cityLoader, "function");
assert.equal(getFlagModuleLoader(" ORENBURG "), cityLoader);
assert.equal(getFlagModuleLoader("Оренбург"), cityLoader);
assert.equal(getFlagModuleLoader("SOL_ILETSK"), getFlagModuleLoader("sol-iletsk"));
assert.equal(getFlagModuleLoader("Sol-Iletsk"), getFlagModuleLoader("sol-iletsk"));
assert.equal(getFlagModuleLoader("unknown"), undefined);

assert.doesNotThrow(() => preloadFlag("orenburg"));
assert.doesNotThrow(() => preloadFlag("unknown"));

const cityModule = await loadFlagModule("Orenburg");
assert.equal(cityModule.default, cityModule.createImage);
assert.equal(typeof cityModule.createImage, "function");
assert.ok(cityModule.src.endsWith("/flags/orenburg.svg"));

const moduleImage = cityModule.createImage({ className: "module-image" });
assert.ok(moduleImage instanceof ImageCtor);
assert.equal(moduleImage.className, "module-image");
assert.ok(moduleImage.src.endsWith("/flags/orenburg.svg"));

const loadedImage = await loadFlagImage("ORENBURG", {
  alt: "Lazy Orenburg",
  className: "loaded-image",
});
assert.ok(loadedImage instanceof ImageCtor);
assert.equal(loadedImage.alt, "Lazy Orenburg");
assert.equal(loadedImage.className, "loaded-image");
assert.equal(loadedImage.loading, "lazy");
assert.equal(loadedImage.decoding, "async");
assert.ok(loadedImage.src.endsWith("/flags/orenburg.svg"));

const aliasImage = await loadFlag("Sol-Iletsk", { alt: "Alias Sol-Iletsk" });
assert.ok(aliasImage instanceof ImageCtor);
assert.equal(aliasImage.alt, "Alias Sol-Iletsk");

await assert.rejects(
  () => loadFlagModule("unknown"),
  /Unknown Orenburg Oblast settlement: unknown/
);
await assert.rejects(
  () => loadFlagImage("unknown"),
  /Unknown Orenburg Oblast settlement: unknown/
);

for (const { slug, code, nameRu, flagAlt } of settlements) {
  const mod = await loadFlagModule(code);
  assert.equal(mod, await loadFlagModule(nameRu));
  assert.ok(mod.src.endsWith("/flags/" + slug + ".svg"));
  const image = await loadFlag(slug);
  assert.equal(image.src, mod.src);
  assert.match(flagAlt, /^Флаг(?: |: )\S/);
  assert.equal(image.alt, flagAlt);
}
