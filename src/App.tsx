// Phishing Sim — App: a máquina de telas.
//
// Telas: home → playing → results · home → records · home → company.
// O estado de progresso (recordes, empresa) vive no localStorage do
// aparelho, validado com Zod em toda leitura (fail-closed: dado ruim vira
// vazio). Nenhum dado sai do navegador.
import { useCallback, useEffect, useState } from 'react';
import { CompanyScreen } from './components/CompanyScreen';
import { GameScreen } from './components/GameScreen';
import { HomeScreen } from './components/HomeScreen';
import { RecordsScreen } from './components/RecordsScreen';
import { ResultsScreen } from './components/ResultsScreen';
import {
  addEmployee,
  emptyCompanyData,
  loadCompanyData,
  removeEmployee,
  saveCompanyData,
} from './game/company';
import type { CompanyData, Employee, EmployeeResult } from './game/company';
import { buildDeck } from './game/engine';
import { levelForXp, xpToNextLevel } from './game/engine';
import { applyGameResult, emptyRecords, loadRecords, recordsCorrompidos, saveRecords } from './game/records';
import type { GameSummary, Records } from './game/records';
import { ALL_CASES } from './game/cases';
import type { Channel, GameCase, GameResult } from './game/types';
import { CHANNEL_LABEL } from './game/types';

type Screen = 'home' | 'playing' | 'results' | 'records' | 'company';

interface Session {
  deck: GameCase[];
  title: string;
  employee: Employee | null;
}

function summaryFromResult(result: GameResult): GameSummary {
  const byChannel: GameSummary['byChannel'] = {
    whatsapp: { correct: 0, total: 0 },
    sms: { correct: 0, total: 0 },
    email: { correct: 0, total: 0 },
  };
  for (const a of result.answers) {
    byChannel[a.channel].total += 1;
    if (a.correct) byChannel[a.channel].correct += 1;
  }
  return {
    score: result.totalScore,
    bestCombo: result.bestCombo,
    correct: result.correctCount,
    answered: result.totalRounds,
    byChannel,
  };
}

function employeeResultFromGame(employee: Employee, result: GameResult): EmployeeResult {
  const byChannel: EmployeeResult['byChannel'] = {
    whatsapp: { correct: 0, total: 0 },
    sms: { correct: 0, total: 0 },
    email: { correct: 0, total: 0 },
  };
  const byCategory: EmployeeResult['byCategory'] = {};
  for (const a of result.answers) {
    byChannel[a.channel].total += 1;
    if (a.correct) byChannel[a.channel].correct += 1;
    const cat = byCategory[a.category] ?? { correct: 0, total: 0 };
    cat.total += 1;
    if (a.correct) cat.correct += 1;
    byCategory[a.category] = cat;
  }
  return {
    employeeId: employee.id,
    score: result.totalScore,
    correct: result.correctCount,
    answered: result.totalRounds,
    bestCombo: result.bestCombo,
    byChannel,
    byCategory,
    playedAt: new Date().toISOString(),
  };
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [records, setRecords] = useState<Records>(() => loadRecords(localStorage));
  const [company, setCompany] = useState<CompanyData>(() => loadCompanyData(localStorage));
  const [session, setSession] = useState<Session | null>(null);
  const [lastResult, setLastResult] = useState<GameResult | null>(null);
  const [corrompido, setCorrompido] = useState<boolean>(() => recordsCorrompidos(localStorage));

  // O localStorage pode mudar em outra aba — recarregar ao voltar ao foco.
  useEffect(() => {
    const onFocus = () => {
      setRecords(loadRecords(localStorage));
      setCompany(loadCompanyData(localStorage));
    };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);

  const startClassic = useCallback(() => {
    setSession({ deck: buildDeck({ rounds: 10 }), title: 'Partida clássica', employee: null });
    setScreen('playing');
  }, []);

  const startChannel = useCallback((channel: Channel) => {
    const pool = ALL_CASES.filter((c) => c.channel === channel);
    setSession({
      deck: buildDeck({ channel, rounds: Math.min(10, pool.length) }),
      title: `Treino — ${CHANNEL_LABEL[channel]}`,
      employee: null,
    });
    setScreen('playing');
  }, []);

  const startCompanyGame = useCallback((employee: Employee) => {
    setSession({
      deck: buildDeck({ rounds: 10 }),
      title: `Treino — ${employee.name}`,
      employee,
    });
    setScreen('playing');
  }, []);

  const handleFinish = useCallback(
    (result: GameResult) => {
      const nextRecords = applyGameResult(records, summaryFromResult(result));
      setRecords(nextRecords);
      saveRecords(localStorage, nextRecords);
      if (session?.employee) {
        const nextCompany: CompanyData = {
          ...company,
          results: [...company.results, employeeResultFromGame(session.employee, result)].slice(-1000),
        };
        setCompany(nextCompany);
        saveCompanyData(localStorage, nextCompany);
      }
      setLastResult(result);
      setScreen('results');
    },
    [records, company, session],
  );

  const clearRecords = useCallback(() => {
    const empty = emptyRecords();
    setRecords(empty);
    saveRecords(localStorage, empty);
  }, []);

  const clearCompany = useCallback(() => {
    const empty = emptyCompanyData();
    setCompany(empty);
    saveCompanyData(localStorage, empty);
  }, []);

  const addEmployeeHandler = useCallback(
    (name: string) => {
      const next = addEmployee(company, name);
      setCompany(next);
      saveCompanyData(localStorage, next);
    },
    [company],
  );

  const removeEmployeeHandler = useCallback(
    (employeeId: string) => {
      const next = removeEmployee(company, employeeId);
      setCompany(next);
      saveCompanyData(localStorage, next);
    },
    [company],
  );

  return (
    <main id="conteudo" tabIndex={-1} className="min-h-screen">
      {corrompido && (
        <div data-estado="erro" role="alert" className="mx-auto mt-4 max-w-3xl rounded-2xl border border-red-300 bg-red-50 p-5">
          <h2 className="font-display text-xl font-black text-red-900">Os recordes salvos estavam corrompidos</h2>
          <p className="mt-1 text-sm text-red-900">
            Não foi possível recuperar os recordes deste aparelho — eles não passaram na validação.
            Apague os dados corrompidos e comece um recorde novo.
          </p>
          <button
            type="button"
            className="mt-3 rounded-xl bg-red-800 px-4 py-2 text-sm font-bold text-white"
            onClick={() => { localStorage.removeItem('phishing-sim:records:v1'); setRecords(emptyRecords()); setCorrompido(false); }}
          >
            Apagar recordes corrompidos
          </button>
        </div>
      )}
      {screen === 'home' && (
        <HomeScreen
          records={records}
          onPlayClassic={startClassic}
          onPlayChannel={startChannel}
          onRecords={() => setScreen('records')}
          onCompany={() => setScreen('company')}
        />
      )}

      {screen === 'playing' && session && (
        <GameScreen
          deck={session.deck}
          title={session.title}
          onFinish={handleFinish}
          onExit={() => setScreen('home')}
        />
      )}

      {screen === 'results' && lastResult && (
        <ResultsScreen
          result={lastResult}
          level={levelForXp(records.totalXp)}
          xpToNext={xpToNextLevel(records.totalXp)}
          onPlayAgain={startClassic}
          onHome={() => setScreen('home')}
        />
      )}

      {screen === 'records' && (
        <RecordsScreen records={records} onClear={clearRecords} onBack={() => setScreen('home')} />
      )}

      {screen === 'company' && (
        <CompanyScreen
          data={company}
          onAddEmployee={addEmployeeHandler}
          onRemoveEmployee={removeEmployeeHandler}
          onPlay={startCompanyGame}
          onClear={clearCompany}
          onBack={() => setScreen('home')}
        />
      )}
    </main>
  );
}
