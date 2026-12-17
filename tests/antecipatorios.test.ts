// Testes antecipatórios (A109): metamórfico + golden + combinatorial.
import { describe, expect, it } from "vitest";
import { ALL_CASES } from "../src/game/cases";
import { buildDeck } from "../src/game/engine";
import { emptyRecords, loadRecords, recordsCorrompidos, saveRecords, RECORDS_KEY } from "../src/game/records";

describe("antecipatórios phishing", () => {
  it("golden: 36 casos, 24 golpes e 12 legítimas", () => {
    expect(ALL_CASES.length).toBe(36);
    expect(ALL_CASES.filter((c) => c.isScam).length).toBe(24);
  });
  it("metamórfico: deck de N rodadas nunca repete caso", () => {
    for (const rounds of [5, 10]) {
      const deck = buildDeck({ rounds });
      expect(new Set(deck.map((c) => c.id)).size).toBe(deck.length);
    }
  });
  it("combinatorial: canais sempre têm casos e sinais nos golpes", () => {
    for (const canal of ["whatsapp", "sms", "email"] as const) {
      const casos = ALL_CASES.filter((c) => c.channel === canal);
      expect(casos.length).toBeGreaterThan(0);
      for (const caso of casos.filter((c) => c.isScam)) {
        expect(caso.signals.length).toBeGreaterThan(0);
      }
    }
  });
  it("rollback/recuperação: recorde corrompido é detectado e o válido não", () => {
    const memoria = new Map<string, string>();
    const storage = {
      getItem: (k: string) => memoria.get(k) ?? null,
      setItem: (k: string, v: string) => { memoria.set(k, v); },
      removeItem: (k: string) => { memoria.delete(k); },
    };
    expect(recordsCorrompidos(storage)).toBe(false);
    saveRecords(storage, emptyRecords());
    expect(recordsCorrompidos(storage)).toBe(false);
    expect(loadRecords(storage).gamesPlayed).toBe(0);
    memoria.set(RECORDS_KEY, "{corrompido");
    expect(recordsCorrompidos(storage)).toBe(true);
    expect(loadRecords(storage).gamesPlayed).toBe(0);
  });
});
