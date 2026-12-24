"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CopyPlus, Download, FileText } from "lucide-react";
import { downloadCsv } from "@/lib/csv";
import { formatClock, formatDecimal, formatHM, formatHMWords } from "@/lib/format";
import {
  EXAMPLE_SATURDAY,
  EXAMPLE_WEEK,
  EXAMPLE_WEEKDAY,
  expectedForDay,
  parseExpected,
  parsePunchRow,
  summarizeWeek,
  WEEK_DAYS,
  type WeekSummary,
} from "@/lib/ponto";
import { parseClockTime } from "@/lib/time";
import { btnSecondary, CalculatorCard, CLOCK_LABEL, ErrorList, Field, normalizeClockInput, PrivacyNote, ResultPanel } from "./ui";

const COLUMNS = ["Entrada", "Saída intervalo", "Volta intervalo", "Saída"] as const;
const SHORT = ["Entrada", "Saída int.", "Volta int.", "Saída"] as const;
const PLACEHOLDERS = ["08:00", "12:00", "13:00", "17:00"];

const emptyWeek = () => WEEK_DAYS.map(() => ["", "", "", ""]);

/** Compact punch input: same look as inputCls, narrower padding so four fit on a phone. */
const punchCls =
  "block w-full min-h-12 rounded-lg border border-sand-300 bg-paper px-1.5 text-center text-base text-charcoal tabular-nums placeholder:text-stone-muted/55 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 aria-[invalid=true]:border-danger aria-[invalid=true]:ring-danger/20";

const signed = (m: number) => (m > 0 ? `+${formatHM(m)}` : formatHM(m));

function Saldo({ diff, counted, filled }: { diff: number; counted: number; filled: boolean }) {
  if (!filled) return <span className="text-stone-muted">—</span>;
  if (diff !== 0 && counted === 0) {
    return (
      <span className="text-stone-muted" title="Dentro da tolerância de 10 minutos: não conta">
        <span className="line-through">{signed(diff)}</span>
        <span className="sr-only"> (dentro da tolerância, não conta)</span>
      </span>
    );
  }
  const color = counted > 0 ? "text-accent-dark" : counted < 0 ? "text-danger" : "text-charcoal";
  return <span className={color}>{signed(counted)}</span>;
}

function csvFor(week: string[][], s: WeekSummary): string {
  const lines = ["Dia;Entrada;Saída intervalo;Volta intervalo;Saída;Trabalhado;Previsto;Diferença;Saldo considerado"];
  week.forEach((row, i) => {
    const d = s.days[i];
    if (!d.filled) return;
    lines.push([WEEK_DAYS[i], ...row, formatClock(d.worked), formatClock(d.expected), formatClock(d.diff), formatClock(d.counted)].join(";"));
  });
  lines.push(["Total da semana", "", "", "", "", formatClock(s.worked), formatClock(s.expected), formatClock(s.worked - s.expected), formatClock(s.balance)].join(";"));
  lines.push(["Horas a mais", "", "", "", "", "", "", "", formatClock(s.extra)].join(";"));
  lines.push(["Horas a menos", "", "", "", "", "", "", "", formatClock(s.missing)].join(";"));
  return lines.join("\r\n");
}

export function PontoCalculator() {
  const uid = useId();
  const [week, setWeek] = useState<string[][]>(emptyWeek);
  const [weekdayRaw, setWeekdayRaw] = useState("08:00");
  const [saturdayRaw, setSaturdayRaw] = useState("");
  const [tolerance, setTolerance] = useState(true);

  const weekday = parseExpected(weekdayRaw);
  const saturday = parseExpected(saturdayRaw);
  const rows = week.map(parsePunchRow);
  const s = summarizeWeek(
    rows.map((day, i) => ({
      day,
      expected: expectedForDay(i, weekday.ok ? weekday.minutes : 0, saturday.ok ? saturday.minutes : 0),
    })),
    tolerance,
  );

  const errors = [
    ...(weekday.ok ? [] : [`Jornada de segunda a sexta: ${weekday.error}`]),
    ...(saturday.ok ? [] : [`Jornada de sábado: ${saturday.error}`]),
    ...rows.flatMap((r, i) => (r && !r.ok ? [`${WEEK_DAYS[i]}: ${r.error}`] : [])),
  ];
  const notes = s.days.flatMap((d, i) => d.notes.map((n) => `${WEEK_DAYS[i]}: ${n}`));
  const has = s.daysWorked > 0;

  const setCell = (day: number, col: number, value: string) =>
    setWeek((w) => w.map((r, i) => (i === day ? r.map((v, j) => (j === col ? value : v)) : r)));
  const blur = (day: number, col: number, value: string) => setCell(day, col, normalizeClockInput(value, parseClockTime));
  const repeatMonday = () => setWeek((w) => w.map((r, i) => (i > 0 && i < 5 ? [...w[0]] : r)));

  return (
    <CalculatorCard title="Calculadora de ponto">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${uid}-wd`} label="Jornada de segunda a sexta" placeholder="08:00" hint="Horas previstas por dia, ex.: 8:00 ou 8:24"
          value={weekdayRaw} onChange={(e) => setWeekdayRaw(e.target.value)} error={weekday.ok ? null : weekday.error} />
        <Field id={`${uid}-sat`} label="Jornada de sábado" placeholder="00:00" hint="Em branco se não há jornada no sábado"
          value={saturdayRaw} onChange={(e) => setSaturdayRaw(e.target.value)} error={saturday.ok ? null : saturday.error} />
      </div>

      <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-charcoal-soft">
        <input type="checkbox" checked={tolerance} onChange={(e) => setTolerance(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-accent" />
        <span>
          Aplicar a tolerância de 10 minutos por dia (CLT, art. 58, §1º). Diferenças de até 10 minutos não contam; acima
          disso, conta o tempo inteiro.
        </span>
      </label>

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" className={btnSecondary}
          onClick={() => { setWeek(EXAMPLE_WEEK.map((r) => [...r])); setWeekdayRaw(EXAMPLE_WEEKDAY); setSaturdayRaw(EXAMPLE_SATURDAY); }}>
          <FileText aria-hidden className="h-4 w-4" />
          Preencher exemplo
        </button>
        <button type="button" className={btnSecondary} onClick={repeatMonday} disabled={week[0].every((v) => v.trim() === "")}>
          <CopyPlus aria-hidden className="h-4 w-4" />
          Repetir segunda até sexta
        </button>
      </div>

      <div className="mt-5">
        {/* Column headers: four columns on phones, the full row on larger screens. */}
        <div aria-hidden className="grid grid-cols-4 gap-1.5 pb-1 text-center text-[11px] font-medium leading-tight text-stone-muted md:hidden">
          {SHORT.map((c) => <span key={c}>{c}</span>)}
        </div>
        <div aria-hidden className="hidden gap-2 pb-1 text-xs font-medium text-stone-muted md:grid md:grid-cols-[5.5rem_repeat(4,minmax(0,1fr))_4.5rem_5rem]">
          <span>Dia</span>
          {COLUMNS.map((c) => <span key={c} className="text-center">{c}</span>)}
          <span className="text-right">Total</span>
          <span className="text-right">Saldo</span>
        </div>

        <div className="space-y-3 md:space-y-2">
          {week.map((row, i) => {
            const r = rows[i];
            const d = s.days[i];
            const invalid = (r && !r.ok) || undefined;
            const labelId = `${uid}-day-${i}`;
            return (
              <div key={WEEK_DAYS[i]} role="group" aria-labelledby={labelId}
                className="grid grid-cols-4 gap-1.5 border-b border-sand-200 pb-3 md:grid-cols-[5.5rem_repeat(4,minmax(0,1fr))_4.5rem_5rem] md:items-center md:gap-2 md:border-0 md:pb-0">
                <div className="col-span-4 flex items-baseline justify-between text-sm md:col-span-1">
                  <span id={labelId} className="font-semibold text-charcoal">{WEEK_DAYS[i]}</span>
                  <span className="num text-xs md:hidden">
                    <span className="font-semibold text-charcoal">{d.filled ? formatHM(d.worked) : ""}</span>{" "}
                    <Saldo diff={d.diff} counted={d.counted} filled={d.filled} />
                  </span>
                </div>
                {row.map((v, j) => (
                  <input key={j} aria-label={`${COLUMNS[j]} — ${WEEK_DAYS[i]}`} className={punchCls} inputMode="numeric"
                    autoComplete="off" placeholder={i === 0 ? PLACEHOLDERS[j] : ""} value={v} aria-invalid={invalid}
                    onChange={(e) => setCell(i, j, e.target.value)} onBlur={(e) => blur(i, j, e.target.value)} />
                ))}
                <span className="num hidden text-right font-semibold text-charcoal md:block">{d.filled ? formatHM(d.worked) : "—"}</span>
                <span className="num hidden text-right text-sm font-semibold md:block">
                  <Saldo diff={d.diff} counted={d.counted} filled={d.filled} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <p className="mt-2 text-xs text-stone-muted">
        Sem intervalo? Preencha só a entrada e a saída. Dias em branco são ignorados (folga). Saída depois da meia-noite
        também funciona.
      </p>

      <ErrorList errors={errors} />

      {notes.length > 0 && (
        <div className="mt-4 rounded-lg border border-sand-300 bg-sand-50 px-4 py-3 text-sm text-charcoal-soft">
          <p className="font-semibold text-charcoal">Pontos de atenção</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </div>
      )}

      <ResultPanel
        mainLabel="Horas trabalhadas na semana"
        main={has ? formatHM(s.worked) : null}
        mainMinutes={has ? s.worked : null}
        lines={
          has
            ? [
                { label: CLOCK_LABEL, value: formatClock(s.worked) },
                { label: "Jornada prevista", value: formatHM(s.expected) },
                { label: "Horas a mais", value: formatHM(s.extra) },
                { label: "Horas a menos", value: formatHM(s.missing) },
                { label: "Saldo da semana", value: signed(s.balance) },
                { label: "Hora decimal", value: `${formatDecimal(s.worked / 60)} h` },
              ]
            : []
        }
        explanation={
          has ? (
            <>
              <p>
                Em {s.daysWorked} {s.daysWorked === 1 ? "dia" : "dias"}, você trabalhou{" "}
                <strong>{formatHMWords(s.worked)}</strong> para uma jornada prevista de {formatHMWords(s.expected)}.
                {s.balance > 0 && <> Ficaram <strong>{formatHMWords(s.balance)}</strong> a mais no saldo.</>}
                {s.balance < 0 && <> Ficaram <strong>{formatHMWords(-s.balance)}</strong> a menos no saldo.</>}
                {s.balance === 0 && <> O saldo ficou zerado.</>}
              </p>
              {tolerance && s.toleranceDays > 0 && (
                <p className="mt-1">
                  Em {s.toleranceDays} {s.toleranceDays === 1 ? "dia, a diferença ficou" : "dias, a diferença ficou"} dentro
                  da tolerância de 10 minutos e não entrou no saldo.
                </p>
              )}
              {(s.extra > 0 || s.missing > 0) && (
                <p className="mt-1">
                  Calcule o valor das horas a mais na{" "}
                  <Link href="/horas-extras" className="text-accent underline underline-offset-2">calculadora de horas extras</Link>{" "}
                  ou acompanhe o saldo no{" "}
                  <Link href="/banco-de-horas" className="text-accent underline underline-offset-2">banco de horas</Link>.
                </p>
              )}
            </>
          ) : (
            <p>Digite as batidas de pelo menos um dia, ou clique em “Preencher exemplo” para ver como funciona.</p>
          )
        }
        copyText={
          has
            ? `Ponto da semana: ${formatHM(s.worked)} trabalhadas, prevista ${formatHM(s.expected)}, saldo ${signed(s.balance)} (a mais ${formatHM(s.extra)}, a menos ${formatHM(s.missing)})`
            : ""
        }
        onReset={() => setWeek(emptyWeek())}
      />
      <div className="mt-3">
        <button type="button" className={btnSecondary} disabled={!has} onClick={() => downloadCsv(csvFor(week, s), "cartao-de-ponto.csv")}>
          <Download aria-hidden className="h-4 w-4" />
          Baixar CSV (Excel)
        </button>
      </div>
      <PrivacyNote />
    </CalculatorCard>
  );
}
