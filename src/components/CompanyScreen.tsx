// Modo empresa — relatório de acertos por funcionário, 100% local.
//
// A empresa cadastra funcionários (só o primeiro nome ou apelido), cada um
// joga uma partida no mesmo aparelho e o relatório agrega a precisão por
// funcionário, por canal e por categoria, com exportação em CSV e JSON.
// Nada sai do aparelho: sem servidor, sem conta, sem envio. O relatório
// pode ser apagado a qualquer momento.
import { useState } from 'react';
import { buildReport, isValidEmployeeName, reportToCsv, reportToJson } from '../game/company';
import type { CompanyData, Employee } from '../game/company';
import { CATEGORY_LABEL, CHANNEL_LABEL } from '../game/types';

interface CompanyScreenProps {
  data: CompanyData;
  onAddEmployee: (name: string) => void;
  onRemoveEmployee: (employeeId: string) => void;
  onPlay: (employee: Employee) => void;
  onClear: () => void;
  onBack: () => void;
}

function download(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function CompanyScreen({ data, onAddEmployee, onRemoveEmployee, onPlay, onClear, onBack }: CompanyScreenProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const report = buildReport(data);

  const handleAdd = () => {
    if (!isValidEmployeeName(name)) {
      setError('Informe um nome de 1 a 40 caracteres (só o primeiro nome ou apelido).');
      return;
    }
    onAddEmployee(name.trim());
    setName('');
    setError('');
  };

  const pct = (v: number | null): string => (v === null ? '—' : `${Math.round(v * 100)}%`);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16">
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border-2 border-terra-800/20 bg-white px-3 py-1.5 text-sm font-bold text-terra-800 hover:border-terra-800"
        >
          ← Voltar
        </button>
        <h1 className="font-display text-2xl font-black text-terra-900">Modo empresa</h1>
        <span className="w-[74px]" aria-hidden="true" />
      </div>

      <p className="mt-3 rounded-2xl border-2 border-amber-brand bg-cream-2 px-4 py-3 text-sm leading-relaxed text-stone-800">
        Treine a equipe no mesmo aparelho: cadastre cada funcionário (só o primeiro nome ou apelido),
        ele joga uma partida e o relatório mostra quem precisa de mais treino — e em qual canal.
        <strong> Nada sai deste aparelho.</strong>
      </p>

      {/* Cadastro */}
      <div className="mt-4 rounded-2xl border-2 border-terra-800/15 bg-white px-5 py-4">
        <h2 className="font-display text-lg font-black text-terra-900">Funcionários</h2>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <label htmlFor="employee-name" className="sr-only">
            Nome do funcionário
          </label>
          <input
            id="employee-name"
            type="text"
            value={name}
            maxLength={40}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAdd();
            }}
            placeholder="Primeiro nome ou apelido"
            className="flex-1 rounded-full border-2 border-terra-800/25 bg-cream px-4 py-2.5 text-sm font-bold text-terra-900 placeholder:text-stone-400 focus:border-terra-800 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAdd}
            className="rounded-full bg-terra-800 px-5 py-2.5 font-display text-sm font-black text-cream hover:bg-terra-700"
          >
            Adicionar
          </button>
        </div>
        {error ? <p role="alert" className="mt-2 text-sm font-bold text-terra-700">{error}</p> : null}
        {data.employees.length === 0 ? (
          <p className="mt-3 text-sm text-stone-600">Nenhum funcionário cadastrado ainda.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {data.employees.map((employee) => (
              <li key={employee.id} className="flex items-center justify-between gap-2 rounded-xl bg-cream px-3.5 py-2.5">
                <span className="font-bold text-terra-900">{employee.name}</span>
                <span className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onPlay(employee)}
                    className="rounded-full bg-amber-brand px-3.5 py-1.5 text-sm font-black text-terra-950 hover:bg-amber-deep hover:text-cream"
                  >
                    Jogar
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveEmployee(employee.id)}
                    aria-label={`Remover ${employee.name}`}
                    className="rounded-full border-2 border-terra-800/25 bg-white px-3 py-1.5 text-sm font-bold text-terra-800 hover:border-terra-800"
                  >
                    Remover
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Relatório */}
      <div className="mt-4 overflow-hidden rounded-2xl border-2 border-terra-800/15 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-terra-800/10 px-5 py-4">
          <h2 className="font-display text-lg font-black text-terra-900">Relatório de acertos</h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => download('phishing-sim-relatorio.csv', reportToCsv(report), 'text/csv;charset=utf-8')}
              disabled={report.length === 0}
              className="rounded-full border-2 border-terra-800 bg-white px-3.5 py-1.5 text-sm font-bold text-terra-800 hover:bg-cream-2 disabled:opacity-40"
            >
              Exportar CSV
            </button>
            <button
              type="button"
              onClick={() => download('phishing-sim-relatorio.json', reportToJson(report), 'application/json')}
              disabled={report.length === 0}
              className="rounded-full border-2 border-terra-800 bg-white px-3.5 py-1.5 text-sm font-bold text-terra-800 hover:bg-cream-2 disabled:opacity-40"
            >
              Exportar JSON
            </button>
          </div>
        </div>
        {report.length === 0 || report.every((r) => r.games === 0) ? (
          <p className="px-5 py-4 text-sm text-stone-600">
            Sem resultados ainda — cadastre um funcionário e clique em “Jogar”.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-terra-800/10 bg-cream text-xs uppercase tracking-wide text-terra-800">
                  <th scope="col" className="px-4 py-3">Funcionário</th>
                  <th scope="col" className="px-3 py-3 text-center">Partidas</th>
                  <th scope="col" className="px-3 py-3 text-center">Melhor</th>
                  <th scope="col" className="px-3 py-3 text-center">Precisão</th>
                  <th scope="col" className="px-3 py-3 text-center">{CHANNEL_LABEL.whatsapp}</th>
                  <th scope="col" className="px-3 py-3 text-center">SMS</th>
                  <th scope="col" className="px-3 py-3 text-center">E-mail</th>
                  <th scope="col" className="px-4 py-3">Mais fraco em</th>
                </tr>
              </thead>
              <tbody>
                {report.map((r) => (
                  <tr key={r.employee.id} className="border-b border-terra-800/5 last:border-0">
                    <td className="px-4 py-3 font-bold text-terra-900">{r.employee.name}</td>
                    <td className="px-3 py-3 text-center">{r.games}</td>
                    <td className="px-3 py-3 text-center font-display font-black text-terra-800">{r.bestScore}</td>
                    <td className="px-3 py-3 text-center font-bold">{pct(r.accuracy)}</td>
                    <td className="px-3 py-3 text-center">{pct(r.byChannel.whatsapp)}</td>
                    <td className="px-3 py-3 text-center">{pct(r.byChannel.sms)}</td>
                    <td className="px-3 py-3 text-center">{pct(r.byChannel.email)}</td>
                    <td className="px-4 py-3">{r.weakestCategory ? CATEGORY_LABEL[r.weakestCategory] : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="mt-4 text-center text-xs text-stone-500">
        Só o primeiro nome é guardado, só neste aparelho. Apague quando quiser — o relatório some junto.
      </p>
      <div className="mt-3 text-center">
        <button
          type="button"
          onClick={onClear}
          className="rounded-full border-2 border-terra-800/30 bg-white px-5 py-2.5 text-sm font-bold text-terra-800 hover:border-terra-800"
        >
          Apagar relatório da empresa
        </button>
      </div>
    </div>
  );
}
