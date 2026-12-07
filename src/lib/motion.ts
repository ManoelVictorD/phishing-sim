// Acessibilidade de movimento: respeita `prefers-reduced-motion` do sistema.
// Com movimento reduzido, as animações do jogo somem (o conteúdo aparece
// direto) — nunca por decisão do app, sempre pela preferência da pessoa.

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
