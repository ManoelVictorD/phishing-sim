import { describe, expect, it } from "vitest";
import { nextCombo, scoreRound } from "../engine";
import type { Confidence, Difficulty } from "../types";

// A196 ESP-14: pares entre dificuldade, confiança, combo, tempo de
// resposta e acerto, que juntos decidem os pontos da rodada.
describe("pares de parâmetros da rodada (A196)", () => {
  it("cobre os pares e mantém erro zerado e acerto positivo", () => {
    const dificuldades: Difficulty[] = ["facil", "medio", "dificil"] as Difficulty[];
    const confiancas: Confidence[] = ["certeza", "acho", "chute"] as Confidence[];
    const combos = [0, 3, 12];
    const tempos = [5000, 15000, 60000];
    const acertos = [true, false];
    const pares = new Set<string>();
    for (const d of dificuldades)
      for (const c of confiancas)
        for (const combo of combos)
          for (const tempo of tempos)
            for (const certa of acertos) {
              const valores = [d, c, combo, tempo, certa];
              for (let i = 0; i < 5; i++)
                for (let j = i + 1; j < 5; j++)
                  pares.add(`${i}:${String(valores[i])}|${j}:${String(valores[j])}`);
              const pontos = scoreRound(d, c, combo, tempo, certa);
              expect(Number.isFinite(pontos)).toBe(true);
              if (!certa) {
                expect(pontos).toBe(0);
                expect(nextCombo(combo, false)).toBe(0);
              } else {
                expect(pontos).toBeGreaterThan(0);
                expect(nextCombo(combo, true)).toBe(combo + 1);
              }
            }
    let esperado = 0;
    const tamanhos = [3, 3, 3, 3, 2];
    for (let i = 0; i < 5; i++)
      for (let j = i + 1; j < 5; j++) esperado += tamanhos[i] * tamanhos[j];
    expect(pares.size).toBe(esperado);
  });
});
