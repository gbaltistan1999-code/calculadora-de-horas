/**
 * Time-card ("cartão de ponto") calculations. Pure functions, whole minutes.
 * Legal references: CLT arts. 58 §1º (tolerance), 59 (overtime limit),
 * 66 (11h rest between days), 71 (meal break); TST Súmula 366.
 */
import { MINUTES_PER_DAY, parseClockTime, parseDurationText } from "./time";

/** CLT art. 58, §1º: variations up to 10 minutes a day are neither discounted nor paid. */
export const DAILY_TOLERANCE = 10;
/** CLT art. 66: minimum rest between two working days. */
export const MIN_REST_BETWEEN_DAYS = 11 * 60;

export const WEEK_DAYS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"] as const;

export type PunchDay =
  | {
      ok: true;
      worked: number;
      breakMinutes: number;
      span: number;
      /** First punch, minutes from the day's midnight. */
      firstIn: number;
      /** Last punch, minutes from the same midnight (above 1440 when it crosses midnight). */
      lastOut: number;
    }
  | { ok: false; error: string };

/**
 * Punches in order (in, out, in, out...). A punch earlier than the previous one
 * is read as the next day, so a night shift 22:00 → 06:00 works.
 */
export function punchDay(punches: number[]): PunchDay {
  if (punches.length < 2 || punches.length % 2 !== 0) {
    return { ok: false, error: "Preencha as marcações em pares: entrada e saída." };
  }
  const abs = [punches[0]];
  for (let i = 1; i < punches.length; i++) {
    if (punches[i] === punches[i - 1]) {
      return { ok: false, error: "Duas marcações seguidas têm o mesmo horário." };
    }
    let t = punches[i];
    while (t <= abs[i - 1]) t += MINUTES_PER_DAY;
    abs.push(t);
  }
  const span = abs[abs.length - 1] - abs[0];
  if (span >= MINUTES_PER_DAY) {
    return { ok: false, error: "As marcações somam 24 horas ou mais. Confira a ordem dos horários." };
  }
  let worked = 0;
  for (let i = 0; i < abs.length; i += 2) worked += abs[i + 1] - abs[i];
  return { ok: true, worked, breakMinutes: span - worked, span, firstIn: abs[0], lastOut: abs[abs.length - 1] };
}

/**
 * The four card fields of a day: entry, break out, break back, exit.
 * All empty = day not filled (day off). Entry + exit only = no break.
 */
export function parsePunchRow(row: readonly string[]): PunchDay | null {
  const filled = row.map((v) => v.trim() !== "");
  if (!filled.some(Boolean)) return null;
  const [entry, brkOut, brkIn, exit] = filled;
  if (!entry || !exit) return { ok: false, error: "Preencha a entrada e a saída." };
  if (brkOut !== brkIn) return { ok: false, error: "Preencha a saída e a volta do intervalo, ou deixe as duas em branco." };
  const values = brkOut ? row : [row[0], row[3]];
  const labels = brkOut ? ["Entrada", "Saída para o intervalo", "Volta do intervalo", "Saída"] : ["Entrada", "Saída"];
  const minutes: number[] = [];
  for (let i = 0; i < values.length; i++) {
    const p = parseClockTime(values[i]);
    if (!p.ok) return { ok: false, error: `${labels[i]}: ${p.error}` };
    minutes.push(p.minutes);
  }
  return punchDay(minutes);
}

/** Expected daily hours typed as "8:00", "8h48" or "4"; empty = 0. */
export function parseExpected(raw: string): { ok: true; minutes: number } | { ok: false; error: string } {
  if (raw.trim() === "") return { ok: true, minutes: 0 };
  const r = parseDurationText(raw);
  if (!r.ok) return r;
  if (r.minutes > 24 * 60) return { ok: false, error: "A jornada do dia não pode passar de 24 horas." };
  return r;
}

/**
 * Daily difference after the tolerance: up to 10 minutes (either way) counts as
 * zero; beyond that the whole difference counts (TST Súmula 366).
 */
export function applyTolerance(diff: number, enabled = true, limit = DAILY_TOLERANCE): number {
  return enabled && Math.abs(diff) <= limit ? 0 : diff;
}

export type DayInput = { expected: number; day: PunchDay | null };

export type DaySummary = {
  filled: boolean;
  worked: number;
  expected: number;
  /** worked − expected, before the tolerance. */
  diff: number;
  /** What counts after the tolerance. */
  counted: number;
  notes: string[];
};

export type WeekSummary = {
  days: DaySummary[];
  daysWorked: number;
  worked: number;
  expected: number;
  /** Sum of positive counted differences (time beyond the schedule). */
  extra: number;
  /** Sum of negative counted differences, as a positive number (late arrivals, early exits). */
  missing: number;
  /** extra − missing. */
  balance: number;
  /** Days where a variation was absorbed by the tolerance. */
  toleranceDays: number;
};

/** Notes about legal limits, per day. Days are consecutive (Monday → Sunday). */
export function summarizeWeek(days: DayInput[], tolerance = true): WeekSummary {
  const out: DaySummary[] = days.map(({ expected, day }) => {
    if (!day || !day.ok) return { filled: false, worked: 0, expected: 0, diff: 0, counted: 0, notes: [] };
    const diff = day.worked - expected;
    const notes: string[] = [];
    if (day.worked > 6 * 60 && day.breakMinutes < 60) {
      notes.push("trabalhou mais de 6 horas com intervalo menor que 1 hora (CLT, art. 71).");
    } else if (day.worked > 4 * 60 && day.worked <= 6 * 60 && day.breakMinutes < 15) {
      notes.push("trabalhou entre 4 e 6 horas com intervalo menor que 15 minutos (CLT, art. 71, §1º).");
    }
    if (expected > 0 && day.worked - expected > 2 * 60) {
      notes.push("passou mais de 2 horas da jornada; a CLT limita as horas extras a 2 por dia (art. 59), salvo regimes especiais como a 12x36.");
    }
    return { filled: true, worked: day.worked, expected, diff, counted: applyTolerance(diff, tolerance), notes };
  });

  // Rest between consecutive days (CLT, art. 66).
  for (let i = 0; i + 1 < days.length; i++) {
    const a = days[i].day;
    const b = days[i + 1].day;
    if (!a || !a.ok || !b || !b.ok) continue;
    const rest = MINUTES_PER_DAY + b.firstIn - a.lastOut;
    if (rest < MIN_REST_BETWEEN_DAYS) {
      const h = Math.floor(Math.max(rest, 0) / 60);
      const m = Math.max(rest, 0) % 60;
      out[i + 1].notes.push(
        `descanso de ${h}h${String(m).padStart(2, "0")} desde a saída do dia anterior; o mínimo é de 11 horas (CLT, art. 66).`,
      );
    }
  }

  let worked = 0;
  let expected = 0;
  let extra = 0;
  let missing = 0;
  let toleranceDays = 0;
  let daysWorked = 0;
  for (const d of out) {
    if (!d.filled) continue;
    daysWorked++;
    worked += d.worked;
    expected += d.expected;
    if (d.counted > 0) extra += d.counted;
    if (d.counted < 0) missing -= d.counted;
    if (d.diff !== 0 && d.counted === 0) toleranceDays++;
  }
  return { days: out, daysWorked, worked, expected, extra, missing, balance: extra - missing, toleranceDays };
}

/** Example week used by the calculator's "Preencher exemplo" button and by the page text. */
export const EXAMPLE_WEEK: string[][] = [
  ["07:58", "12:00", "13:00", "17:30"],
  ["08:10", "12:00", "13:00", "17:24"],
  ["07:55", "12:00", "13:00", "18:40"],
  ["08:25", "12:00", "13:00", "17:24"],
  ["08:00", "12:00", "12:40", "17:24"],
  ["", "", "", ""],
  ["", "", "", ""],
];
/** 8h24 × 5 days = 42 hours, the weekly limit since 16/12/2026 (EC 141/2026). */
export const EXAMPLE_WEEKDAY = "08:24";
export const EXAMPLE_SATURDAY = "";

/** Expected minutes for each weekday: Monday–Friday, Saturday, Sunday = 0. */
export function expectedForDay(index: number, weekday: number, saturday: number): number {
  if (index < 5) return weekday;
  if (index === 5) return saturday;
  return 0;
}
