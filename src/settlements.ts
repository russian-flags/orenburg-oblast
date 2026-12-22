import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "abdulino",
    "code": "ABDULINO",
    "nameRu": "Абдулино",
    "nameEn": "Abdulino",
    "flagAlt": "Флаг Абдулинского городского округа",
    "aliases": []
  },
  {
    "slug": "buzuluk",
    "code": "BUZULUK",
    "nameRu": "Бузулук",
    "nameEn": "Buzuluk",
    "flagAlt": "Флаг муниципального образования город Бузулук",
    "aliases": []
  },
  {
    "slug": "gay",
    "code": "GAY",
    "nameRu": "Гай",
    "nameEn": "Gay",
    "flagAlt": "Флаг муниципального образования · Гай",
    "aliases": []
  },
  {
    "slug": "kuvandyk",
    "code": "KUVANDYK",
    "nameRu": "Кувандык",
    "nameEn": "Kuvandyk",
    "flagAlt": "Флаг Кувандыкского городского округа",
    "aliases": []
  },
  {
    "slug": "mednogorsk",
    "code": "MEDNOGORSK",
    "nameRu": "Медногорск",
    "nameEn": "Mednogorsk",
    "flagAlt": "Флаг муниципального образования город Медногорск",
    "aliases": []
  },
  {
    "slug": "novotroitsk",
    "code": "NOVOTROITSK",
    "nameRu": "Новотроицк",
    "nameEn": "Novotroitsk",
    "flagAlt": "Флаг муниципального образования город Новотроицк",
    "aliases": []
  },
  {
    "slug": "orenburg",
    "code": "ORENBURG",
    "nameRu": "Оренбург",
    "nameEn": "Orenburg",
    "flagAlt": "Флаг муниципального образования «город Оренбург»",
    "aliases": []
  },
  {
    "slug": "orsk",
    "code": "ORSK",
    "nameRu": "Орск",
    "nameEn": "Orsk",
    "flagAlt": "Флаг · Орск",
    "aliases": []
  },
  {
    "slug": "sol-iletsk",
    "code": "SOL_ILETSK",
    "nameRu": "Соль-Илецк",
    "nameEn": "Sol-Iletsk",
    "flagAlt": "Флаг Соль-Илецкого городского округа",
    "aliases": []
  },
  {
    "slug": "sorochinsk",
    "code": "SOROCHINSK",
    "nameRu": "Сорочинск",
    "nameEn": "Sorochinsk",
    "flagAlt": "Флаг Сорочинского городского округа",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
