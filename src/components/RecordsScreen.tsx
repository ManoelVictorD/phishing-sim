// Tela de recordes — tudo local (localStorage), sem conta e sem servidor.
// Mostra o melhor desempenho, a precisão geral e por canal e o histórico
// das últimas 10 partidas. Apagar os recordes é um botão só.
import { channelAccuracy, overallAccuracy } from '../game/records';
import type { Records } from '../game/records';
import { CHANNEL_LABEL } from '../game/types';
import { levelForXp, xpToNextLevel } from '../game/engine';

interface RecordsScreenProps {
  records: Records;
  onClear: () => void;
  onBack: () => void;
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border-2 border-terra-800/15 bg-white px-3 py-4 text-center">
      <p className="font-display text-2xl font-black text-terra-900 sm:text-3xl">{value}</p>
      <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-stone-500">{label}</p>
    </div>
  );
}

export function RecordsScreen({ records, onClear, onBack }: RecordsScreenProps) {
  const overall = overallAccuracy(records);
  const level = levelForXp(records.totalXp);
  const xpToNext = xpToNextLevel(records.totalXp);
  const channels: Array<'whatsapp' | 'sms' | 'email'> = ['whatsapp', 'sms', 'email'];

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-16">
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border-2 border-terra-800/20 bg-white px-3 py-1.5 text-sm font-bold text-terra-800 hover:border-terra-800"
        >
          ← Voltar
        </button>
        <h1 className="font-display text-2xl font-black text-terra-900">Seus recordes</h1>
        <span className="w-[74px]" aria-hidden="true" />
      </div>

      <div className="mt-5 rounded-2xl border-2 border-terra-800/15 bg-white px-5 py-4">
        <p className="font-display text-sm font-black uppercase tracking-wide text-terra-800">
          Nível atual: {level.name}
        </p>
        <p className="mt-1 text-sm text-stone-700">
          {records.totalXp} XP acumulados.
          {xpToNext > 0 ? ` Faltam ${xpToNext} XP para o próximo nível.` : ' Nível máximo alcançado.'}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard value={String(records.bestScore)} label="melhor pontuação" />
        <StatCard value={`${records.bestCombo}x`} label="melhor combo" />
        <StatCard value={String(records.gamesPlayed)} label="partidas" />
        <StatCard value={records.totalAnswered > 0 ? `${Math.round(overall * 100)}%` : '—'} label="precisão geral" />
      </div>

      <div className="mt-4 rounded-2xl border-2 border-terra-800/15 bg-white px-5 py-4">
        <h2 className="font-display text-lg font-black text-terra-900">Precisão por canal</h2>
        <div className="mt-3 space-y-4">
          {channels.map((channel) => {
            const acc = channelAccuracy(records, channel);
            const stats = records.byChannel[channel];
            const pct = acc === null ? 0 : Math.round(acc * 100);
            return (
              <div key={channel}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-bold text-terra-900">{CHANNEL_LABEL[channel]}</span>
                  <span className="font-display font-black text-terra-800">
                    {acc === null ? 'ainda sem rodadas' : `${stats.correct}/${stats.total} · ${pct}%`}
                  </span>
                </div>
                <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-terra-800/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-terra-700 to-amber-brand"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-2xl border-2 border-terra-800/15 bg-white px-5 py-4">
        <h2 className="font-display text-lg font-black text-terra-900">Últimas partidas</h2>
        {records.recentAccuracy.length === 0 ? (
          <p className="mt-2 text-sm text-stone-600">Nenhuma partida ainda — jogue a primeira e volte aqui.</p>
        ) : (
          <div className="mt-3 flex items-end gap-2" role="img" aria-label={`Precisão das últimas ${records.recentAccuracy.length} partidas`}>
            {records.recentAccuracy.map((acc, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[11px] font-bold text-terra-800">{Math.round(acc * 100)}%</span>
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-terra-700 to-amber-brand"
                  style={{ height: `${Math.max(6, acc * 80)}px` }}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="mt-4 text-center text-xs text-stone-500">
        Os recordes ficam só neste aparelho (localStorage). Nada é enviado para servidor nenhum.
      </p>
      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={onClear}
          className="rounded-full border-2 border-terra-800/30 bg-white px-5 py-2.5 text-sm font-bold text-terra-800 hover:border-terra-800"
        >
          Apagar meus recordes
        </button>
      </div>
    </div>
  );
}
