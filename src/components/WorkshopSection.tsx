import { useEffect, useState } from 'react';
import {
  Check,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Timer,
  Trash2,
} from 'lucide-react';
import {
  AccentTone,
  ACTION_PLAN_COLUMNS,
  ACTIVE_METHODS,
  CASE_STUDY_PROMPT,
  CASE_STUDY_STEPS,
  SIX_PILLARS,
  TRADITIONAL_VS_MODERN,
  WHY_CHANGE_CARDS,
  WHY_CHANGE_QUESTION,
} from '../data/projectData';

const BAR_COLORS: Record<AccentTone, string> = {
  violet: 'bg-[#7C3AED]',
  coral: 'bg-[#F45B69]',
  teal: 'bg-[#0DB8A0]',
  gold: 'bg-[#F6C13F]',
};

const STORAGE_KEY = 'ota_ona_30kunlik_reja_v1';

interface SavedTask {
  id: string;
  colId: string;
  text: string;
  done: boolean;
}

function loadInitialTasks(): SavedTask[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SavedTask[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return ACTION_PLAN_COLUMNS.flatMap((col) =>
    col.defaultTasks.map((text, idx) => ({
      id: `${col.id}-${idx}`,
      colId: col.id,
      text,
      done: false,
    }))
  );
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function WorkshopSection() {
  // Interactive Seminar Timer
  const [selectedTimerLabel, setSelectedTimerLabel] = useState('Tezkor dayjest');
  const [selectedMinutes, setSelectedMinutes] = useState(5);
  const [secondsLeft, setSecondsLeft] = useState(5 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Interactive KPI Growth Simulator
  const [studentCount, setStudentCount] = useState(30);
  const [currentParticipation, setCurrentParticipation] = useState(42);
  const [currentAttendance, setCurrentAttendance] = useState(91);
  const [currentResponseHours, setCurrentResponseHours] = useState(48);

  // Interactive 30-Day Action Plan (persisted in localStorage)
  const [tasks, setTasks] = useState<SavedTask[]>(() => loadInitialTasks());
  const [newTaskInputs, setNewTaskInputs] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore storage errors
    }
  }, [tasks]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const chooseTimer = (label: string, minutes: number) => {
    setTimerRunning(false);
    setSelectedTimerLabel(label);
    setSelectedMinutes(minutes);
    setSecondsLeft(minutes * 60);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const addTask = (colId: string) => {
    const value = (newTaskInputs[colId] || '').trim();
    if (!value) return;
    setTasks((prev) => [
      ...prev,
      { id: `${colId}-${Date.now()}`, colId, text: value, done: false },
    ]);
    setNewTaskInputs((prev) => ({ ...prev, [colId]: '' }));
  };

  const resetPlan = () => {
    const fresh = ACTION_PLAN_COLUMNS.flatMap((col) =>
      col.defaultTasks.map((text, idx) => ({
        id: `${col.id}-${idx}`,
        colId: col.id,
        text,
        done: false,
      }))
    );
    setTasks(fresh);
  };

  // Projected 3-month simulator outcomes
  const targetParticipation = Math.min(95, Math.max(currentParticipation + 25, 80));
  const currentActiveFamilies = Math.round((studentCount * currentParticipation) / 100);
  const projectedActiveFamilies = Math.round((studentCount * targetParticipation) / 100);
  const targetAttendance = Math.min(99, Math.max(currentAttendance + 3, 96));
  const targetResponseHours = Math.max(4, Math.min(12, Math.round(currentResponseHours / 4)));
  const hoursSavedWeekly = Number((Math.max(1.5, studentCount * 0.11)).toFixed(1));

  const doneCount = tasks.filter((t) => t.done).length;
  const planProgress = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <div className="space-y-10 sm:space-y-14">
      {/* 1. NEGA O‘ZGARISH KERAK? */}
      <section className="relative overflow-hidden rounded-3xl border border-[#EFE3D5] bg-[#FBF5EE] p-5 sm:p-8 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#F6C13F]/85 sm:h-52 sm:w-52"
        />
        <div className="relative">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#241262] sm:text-4xl">
            Nega o‘zgarish kerak?
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 md:grid-cols-3">
            {WHY_CHANGE_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white p-5 shadow-[0_6px_24px_rgba(36,18,98,0.05)] sm:p-7"
              >
                <div className={`h-2 w-14 rounded-full ${BAR_COLORS[card.accent]}`} />
                <h3 className="mt-5 text-lg font-bold text-[#241262] sm:text-xl">{card.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#463C6B]">{card.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-[#241262] px-5 py-5 text-center text-white sm:mt-8 sm:px-8 sm:py-6">
            <p className="text-base font-bold tracking-tight sm:text-xl">{WHY_CHANGE_QUESTION}</p>
          </div>
        </div>
      </section>

      {/* 2. SAMARALI HAMKORLIKNING 6 TAYANCHI */}
      <section className="relative overflow-hidden rounded-3xl border border-[#EFE3D5] bg-[#FBF5EE] p-5 sm:p-8 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#F6C13F]/80 sm:h-56 sm:w-56"
        />
        <div className="relative">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#241262] sm:text-4xl">
            Samarali hamkorlikning 6 tayanchi
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {SIX_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-white p-5 shadow-[0_6px_24px_rgba(36,18,98,0.05)] sm:p-6"
              >
                <div className={`h-2 w-14 rounded-full ${BAR_COLORS[pillar.accent]}`} />
                <h3 className="mt-4 text-lg font-bold text-[#241262]">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#463C6B]">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. AN’ANAVIY VA ZAMONAVIY YONDASHUV */}
      <section className="relative overflow-hidden rounded-3xl border border-[#EFE3D5] bg-[#FBF5EE] p-5 sm:p-8 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#F6C13F]/85 sm:h-52 sm:w-52"
        />
        <div className="relative">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#241262] sm:text-4xl">
            An’anaviy va zamonaviy yondashuv
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 md:grid-cols-2">
            {/* Traditional */}
            <div className="rounded-2xl bg-white p-5 shadow-[0_6px_24px_rgba(36,18,98,0.05)] sm:p-7">
              <div className="rounded-xl bg-[#F45B69] px-5 py-3.5 text-center text-white">
                <h3 className="text-lg font-extrabold sm:text-xl">
                  {TRADITIONAL_VS_MODERN.traditionalTitle}
                </h3>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#2F2458] sm:text-[15px]">
                {TRADITIONAL_VS_MODERN.traditionalPoints.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F45B69]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modern */}
            <div className="rounded-2xl bg-white p-5 shadow-[0_6px_24px_rgba(36,18,98,0.05)] sm:p-7">
              <div className="rounded-xl bg-[#0DB8A0] px-5 py-3.5 text-center text-white">
                <h3 className="text-lg font-extrabold sm:text-xl">
                  {TRADITIONAL_VS_MODERN.modernTitle}
                </h3>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#2F2458] sm:text-[15px]">
                {TRADITIONAL_VS_MODERN.modernPoints.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0DB8A0]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MULOQOTNI JONLANTIRADIGAN 4 USUL + JONLI SEMINAR TAYMERI */}
      <section className="relative overflow-hidden rounded-3xl border border-[#EFE3D5] bg-[#FBF5EE] p-5 sm:p-8 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#F6C13F]/85 sm:h-52 sm:w-52"
        />
        <div className="relative">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#241262] sm:text-4xl">
                Uchrashuvni jonlantiradigan 4 usul
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#463C6B]">
                Seminar yoki ota-onalar yig‘ilishida istalgan usulni tanlang — jonli taymer darhol
                ishga tushishga tayyor.
              </p>
            </div>

            {/* Interactive Live Timer Bar */}
            <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-[#241262] px-4 py-3 text-white sm:px-5">
              <div className="flex items-center gap-2.5">
                <Timer className="h-5 w-5 text-[#F6C13F]" />
                <div>
                  <p className="text-[11px] font-medium text-[#D8CEF5]">{selectedTimerLabel}</p>
                  <p className="font-mono text-xl font-bold leading-none tabular-nums">
                    {formatTime(secondsLeft)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTimerRunning((prev) => !prev)}
                  disabled={secondsLeft === 0}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#F6C13F] px-3 text-xs font-bold text-[#241262] transition-colors hover:bg-[#fbd166] disabled:opacity-50 whitespace-nowrap cursor-pointer"
                >
                  {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {timerRunning ? 'To‘xtatish' : 'Boshlash'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(selectedMinutes * 60);
                  }}
                  aria-label="Taymerni nolga qaytarish"
                  className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
            {ACTIVE_METHODS.map((method) => {
              const isSelected = selectedTimerLabel === method.title;
              return (
                <button
                  key={method.title}
                  type="button"
                  onClick={() => chooseTimer(method.title, method.minutes)}
                  className={`flex flex-col rounded-2xl bg-white p-5 text-left transition-all sm:p-7 cursor-pointer ${
                    isSelected
                      ? 'shadow-[0_12px_30px_rgba(124,58,237,0.16)] ring-2 ring-[#7C3AED]'
                      : 'shadow-[0_6px_24px_rgba(36,18,98,0.05)] hover:-translate-y-0.5'
                  }`}
                >
                  <div className={`h-2 w-14 rounded-full ${BAR_COLORS[method.accent]}`} />
                  <h3 className="mt-4 text-lg font-bold text-[#241262] sm:text-xl">
                    {method.title} · <span className="font-mono text-base tabular-nums">{method.minutes} daq.</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#463C6B]">
                    {method.description}
                  </p>
                  <span className="mt-4 text-xs font-semibold text-[#7C3AED]">
                    {isSelected ? 'Taymerda tanlangan' : 'Taymerga yuklash'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. AMALIY MASHQ: MUAMMOLI VAZIYAT */}
      <section className="relative overflow-hidden rounded-3xl border border-[#EFE3D5] bg-[#FBF5EE] p-5 sm:p-8 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#F6C13F]/85 sm:h-52 sm:w-52"
        />
        <div className="relative">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#241262] sm:text-4xl">
            Amaliy mashq: muammoli vaziyat
          </h2>

          <div className="mt-6 rounded-2xl bg-[#7C3AED] px-5 py-6 text-center text-white shadow-[0_12px_30px_rgba(124,58,237,0.22)] sm:mt-8 sm:px-10 sm:py-8">
            <p className="mx-auto max-w-3xl text-lg font-bold leading-snug sm:text-2xl">
              {CASE_STUDY_PROMPT}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-5 md:grid-cols-3">
            {CASE_STUDY_STEPS.map((step) => (
              <button
                key={step.step}
                type="button"
                onClick={() => chooseTimer(step.step, step.minutes)}
                className="flex flex-col rounded-2xl bg-white p-5 text-left shadow-[0_6px_24px_rgba(36,18,98,0.05)] transition-transform hover:-translate-y-0.5 sm:p-7 cursor-pointer"
              >
                <div className={`h-2 w-14 rounded-full ${BAR_COLORS[step.accent]}`} />
                <h3 className="mt-4 text-lg font-bold text-[#241262] sm:text-xl">
                  {step.step} · <span className="font-mono text-base tabular-nums">{step.minutes} daq.</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#463C6B]">{step.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERAKTIV SAMARADORLIK KALKULYATORI (STANDOUT FEATURE!) */}
      <section className="relative overflow-hidden rounded-3xl bg-[#241262] p-5 text-white sm:p-8 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#7C3AED]/60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#0DB8A0]/45"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold text-[#F6C13F]">
                Interaktiv prognoz kalkulyatori
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                3 oyda sinfingiz qanday o‘zgaradi?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#E3DCFA]">
                Hozirgi ko‘rsatkichlarni suring va uch bosqichli mexanizm joriy etilgandan keyingi
                taxminiy natijani darhol ko‘ring.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <div className="mb-1.5 flex justify-between text-xs font-medium text-[#E3DCFA]">
                  <span>O‘quvchilar (oilalar) soni</span>
                  <span className="font-mono text-sm font-bold text-white tabular-nums">
                    {studentCount} ta
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={60}
                  value={studentCount}
                  onChange={(e) => setStudentCount(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#F6C13F]"
                />
              </label>

              <label className="block">
                <div className="mb-1.5 flex justify-between text-xs font-medium text-[#E3DCFA]">
                  <span>Hozirgi ota-onalar faol ishtiroki</span>
                  <span className="font-mono text-sm font-bold text-white tabular-nums">
                    {currentParticipation}%
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={70}
                  value={currentParticipation}
                  onChange={(e) => setCurrentParticipation(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#0DB8A0]"
                />
              </label>

              <label className="block">
                <div className="mb-1.5 flex justify-between text-xs font-medium text-[#E3DCFA]">
                  <span>Hozirgi o‘quvchilar davomati</span>
                  <span className="font-mono text-sm font-bold text-white tabular-nums">
                    {currentAttendance}%
                  </span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={96}
                  value={currentAttendance}
                  onChange={(e) => setCurrentAttendance(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#F45B69]"
                />
              </label>

              <label className="block">
                <div className="mb-1.5 flex justify-between text-xs font-medium text-[#E3DCFA]">
                  <span>Hozirgi o‘rtacha javob berish vaqti</span>
                  <span className="font-mono text-sm font-bold text-white tabular-nums">
                    {currentResponseHours} soat
                  </span>
                </div>
                <input
                  type="range"
                  min={16}
                  max={72}
                  step={4}
                  value={currentResponseHours}
                  onChange={(e) => setCurrentResponseHours(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#7C3AED]"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-6">
            <div className="rounded-2xl bg-white p-4 text-[#241262] sm:p-5">
              <div className="h-1.5 w-10 rounded-full bg-[#7C3AED]" />
              <p className="mt-3 font-mono text-2xl font-extrabold tabular-nums sm:text-3xl">
                {projectedActiveFamilies} / {studentCount}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#463C6B]">Faol oilalar soni</p>
              <p className="mt-1 text-[11px] text-[#7C3AED]">
                Hozir: {currentActiveFamilies} ta ({currentParticipation}%) → {targetParticipation}%
              </p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#F3E9DE]">
                <div
                  className="h-full rounded-full bg-[#7C3AED] transition-all duration-200"
                  style={{ width: `${targetParticipation}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 text-[#241262] sm:p-5">
              <div className="h-1.5 w-10 rounded-full bg-[#0DB8A0]" />
              <p className="mt-3 font-mono text-2xl font-extrabold tabular-nums sm:text-3xl">
                {targetAttendance}%
              </p>
              <p className="mt-1 text-xs font-semibold text-[#463C6B]">Kutilayotgan davomat</p>
              <p className="mt-1 text-[11px] text-[#0F9E8B]">
                Hozir: {currentAttendance}% (+{targetAttendance - currentAttendance} f.b.)
              </p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#F3E9DE]">
                <div
                  className="h-full rounded-full bg-[#0DB8A0] transition-all duration-200"
                  style={{ width: `${targetAttendance}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 text-[#241262] sm:p-5">
              <div className="h-1.5 w-10 rounded-full bg-[#F45B69]" />
              <p className="mt-3 font-mono text-2xl font-extrabold tabular-nums sm:text-3xl">
                ≤ {targetResponseHours} soat
              </p>
              <p className="mt-1 text-xs font-semibold text-[#463C6B]">Murojaatga javob tezligi</p>
              <p className="mt-1 text-[11px] text-[#D94352]">
                Hozir: {currentResponseHours} soatdan qisqaradi
              </p>
            </div>

            <div className="rounded-2xl bg-[#F6C13F] p-4 text-[#241262] sm:p-5">
              <div className="h-1.5 w-10 rounded-full bg-[#241262]" />
              <p className="mt-3 font-mono text-2xl font-extrabold tabular-nums sm:text-3xl">
                {hoursSavedWeekly} soat
              </p>
              <p className="mt-1 text-xs font-semibold">Haftasiga tejaladigan vaqt</p>
              <p className="mt-1 text-[11px] text-[#3B266B]">
                Shablon va dashboard hisobiga sinf rahbari yuklamasi yengillashadi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. XULOSA: INTERAKTIV 30 KUNLIK AMALIY REJA */}
      <section className="relative overflow-hidden rounded-3xl border border-[#EFE3D5] bg-[#FBF5EE] p-5 sm:p-8 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#F6C13F]/85 sm:h-52 sm:w-52"
        />
        <div className="relative">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#241262] sm:text-4xl">
                Xulosa: o‘zgarish bir qadamdan boshlanadi
              </h2>
              <p className="mt-1.5 text-sm text-[#463C6B]">
                O‘zingizning 30 kunlik rejangizni belgilang va yangi bandlar qo‘shing — natijangiz
                brauzerda saqlanadi.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-[#241262] tabular-nums">
                {doneCount} / {tasks.length} ({planProgress}%)
              </span>
              <button
                type="button"
                onClick={resetPlan}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D8CBB9] bg-white px-3 text-xs font-medium text-[#463C6B] hover:border-[#241262] hover:text-[#241262] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Qayta tiklash
              </button>
            </div>
          </div>

          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#EFE3D5]">
            <div
              className="h-full rounded-full bg-[#0DB8A0] transition-all duration-300"
              style={{ width: `${planProgress}%` }}
            />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ACTION_PLAN_COLUMNS.map((col) => {
              const colTasks = tasks.filter((t) => t.colId === col.id);
              return (
                <div
                  key={col.id}
                  className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-[0_6px_24px_rgba(36,18,98,0.05)]"
                >
                  <div>
                    <div className={`h-2 w-14 rounded-full ${BAR_COLORS[col.accent]}`} />
                    <h3 className="mt-4 text-xl font-bold text-[#241262]">{col.horizon}</h3>
                    <p className="mt-1 text-xs text-[#6B5F8F]">{col.summary}</p>

                    <ul className="mt-4 space-y-2.5">
                      {colTasks.map((t) => (
                        <li
                          key={t.id}
                          className="flex items-start justify-between gap-2 rounded-xl border border-[#F1E8DD] bg-[#FBF8F4] px-3 py-2.5"
                        >
                          <button
                            type="button"
                            onClick={() => toggleTask(t.id)}
                            className="flex flex-1 items-start gap-2.5 text-left cursor-pointer"
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                t.done
                                  ? 'border-[#0DB8A0] bg-[#0DB8A0] text-white'
                                  : 'border-[#C9BDD8] bg-white'
                              }`}
                            >
                              {t.done && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                            </span>
                            <span
                              className={`text-xs leading-snug sm:text-[13px] ${
                                t.done ? 'text-[#8C81A8] line-through' : 'text-[#241262]'
                              }`}
                            >
                              {t.text}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteTask(t.id)}
                            aria-label="Bandni o‘chirish"
                            className="mt-0.5 text-[#9B8FB7] hover:text-[#F45B69] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      addTask(col.id);
                    }}
                    className="mt-4 flex gap-2 border-t border-[#F1E8DD] pt-3"
                  >
                    <input
                      type="text"
                      value={newTaskInputs[col.id] || ''}
                      onChange={(e) =>
                        setNewTaskInputs((prev) => ({ ...prev, [col.id]: e.target.value }))
                      }
                      placeholder="Yangi qadam qo‘shish…"
                      className="min-h-[40px] flex-1 rounded-lg border border-[#E5D9CA] bg-[#FBF8F4] px-3 text-base text-[#241262] outline-none focus:border-[#7C3AED] focus:bg-white sm:text-xs"
                    />
                    <button
                      type="submit"
                      aria-label="Qo‘shish"
                      className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg bg-[#241262] text-white transition-colors hover:bg-[#7C3AED] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl bg-[#F6C13F] px-5 py-5 text-center text-[#241262] shadow-[0_8px_24px_rgba(246,193,63,0.28)] sm:mt-8 sm:px-8 sm:py-6">
            <p className="text-base font-extrabold tracking-tight sm:text-xl">
              Bugunoq 30 kunlik amaliy rejangizni to‘ldiring va natijani raqamlar bilan kuzating!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
