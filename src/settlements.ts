import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "abdulino",
    "code": "ABDULINO",
    "nameRu": "Абдулино",
    "nameEn": "Abdulino",
    "aliases": []
  },
  {
    "slug": "buzuluk",
    "code": "BUZULUK",
    "nameRu": "Бузулук",
    "nameEn": "Buzuluk",
    "aliases": []
  },
  {
    "slug": "gay",
    "code": "GAY",
    "nameRu": "Гай",
    "nameEn": "Gay",
    "aliases": []
  },
  {
    "slug": "kuvandyk",
    "code": "KUVANDYK",
    "nameRu": "Кувандык",
    "nameEn": "Kuvandyk",
    "aliases": []
  },
  {
    "slug": "mednogorsk",
    "code": "MEDNOGORSK",
    "nameRu": "Медногорск",
    "nameEn": "Mednogorsk",
    "aliases": []
  },
  {
    "slug": "novotroitsk",
    "code": "NOVOTROITSK",
    "nameRu": "Новотроицк",
    "nameEn": "Novotroitsk",
    "aliases": []
  },
  {
    "slug": "orenburg",
    "code": "ORENBURG",
    "nameRu": "Оренбург",
    "nameEn": "Orenburg",
    "aliases": []
  },
  {
    "slug": "orsk",
    "code": "ORSK",
    "nameRu": "Орск",
    "nameEn": "Orsk",
    "aliases": []
  },
  {
    "slug": "sol-iletsk",
    "code": "SOL_ILETSK",
    "nameRu": "Соль-Илецк",
    "nameEn": "Sol-Iletsk",
    "aliases": []
  },
  {
    "slug": "sorochinsk",
    "code": "SOROCHINSK",
    "nameRu": "Сорочинск",
    "nameEn": "Sorochinsk",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
