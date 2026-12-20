import type { FlagModule, SettlementSlug } from "./types.js";

export const flagLoaders = Object.freeze({
  "abdulino": () => import("./loaders/abdulino.js") as Promise<FlagModule>,
  "buzuluk": () => import("./loaders/buzuluk.js") as Promise<FlagModule>,
  "gay": () => import("./loaders/gay.js") as Promise<FlagModule>,
  "kuvandyk": () => import("./loaders/kuvandyk.js") as Promise<FlagModule>,
  "mednogorsk": () => import("./loaders/mednogorsk.js") as Promise<FlagModule>,
  "novotroitsk": () => import("./loaders/novotroitsk.js") as Promise<FlagModule>,
  "orenburg": () => import("./loaders/orenburg.js") as Promise<FlagModule>,
  "orsk": () => import("./loaders/orsk.js") as Promise<FlagModule>,
  "sol-iletsk": () => import("./loaders/sol-iletsk.js") as Promise<FlagModule>,
  "sorochinsk": () => import("./loaders/sorochinsk.js") as Promise<FlagModule>,
}) as Readonly<Record<SettlementSlug, () => Promise<FlagModule>>>;
