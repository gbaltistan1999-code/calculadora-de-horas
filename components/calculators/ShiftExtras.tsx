"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatClock, formatDecimal, formatHM, formatTimeOfDay } from "@/lib/format";
import { MINUTES_PER_DAY } from "@/lib/time";

type Seg = [number, number];

/** Split [a, b) (a in 0–1440, b up to 2880) into same-day pieces: a night shift becomes end-of-day + start-of-day. */
function splitAtMidnight([a, b]: Seg): Seg[] {
  if (b <= a) return [];
  if (b <= MINUTES_PER_DAY) return [[a, b]];
  if (a >= MINUTES_PER_DAY) return [[a - MINUTES_PER_DAY, b - MINUTES_PER_DAY]];
  return [
    [a, MINUTES_PER_DAY],
    [0, b - MINUTES_PER_DAY],
  ];
}

const pct = (m: number) => `${(m / MINUTES_PER_DAY) * 100}%`;
const HOURS = Array.from({ length: 25 }, (_, h) => h);

/**
 * 00:00–24:00 bar with the worked period in the accent color and the break as
 * a gap. The break's real position is unknown, so it is drawn in the middle
 * of the shift (the caption says so).
 */
export function ShiftTimeline({ start, span, brk }: { start: number; span: number; brk: number }) {
  const end = start + span;
  const mid = start + span / 2;
  const work: Seg[] = brk > 0 ? [[start, mid - brk / 2], [mid + brk / 2, end]] : [[start, end]];
  const workBlocks = work.flatMap(splitAtMidnight);
  const breakBlocks = brk > 0 ? splitAtMidnight([mid - brk / 2, mid + brk / 2]) : [];
  const crosses = end > MINUTES_PER_DAY;

  const label =
    `Linha do tempo de 24 horas: trabalho das ${formatTimeOfDay(start)} às ${formatTimeOfDay(end)}` +
    (crosses ? " do dia seguinte" : "") +
    (brk > 0 ? `, com ${formatHM(brk)} de pausa.` : ", sem pausa.");

  return (
    <figure className="mt-5">
      <div role="img" aria-label={label}>
        <div className="relative h-9 overflow-hidden rounded-lg border border-sand-200 bg-sand-100">
          {HOURS.slice(1, 24).map((h) => (
            <span
              key={h}
              aria-hidden
              className={`absolute top-0 w-px ${h % 6 === 0 ? "h-full bg-sand-300" : "h-2 bg-sand-300/70"}`}
              style={{ left: pct(h * 60) }}
            />
          ))}
          {breakBlocks.map(([a, b]) => (
            <span
              key={`b${a}`}
              aria-hidden
              className="absolute inset-y-1.5 rounded border border-dashed border-stone-muted"
              style={{ left: pct(a), width: pct(b - a) }}
            />
          ))}
          {workBlocks.map(([a, b]) => (
            <span
              key={`w${a}`}
              aria-hidden
              className="absolute inset-y-1.5 rounded bg-accent"
              style={{ left: pct(a), width: pct(b - a) }}
            />
          ))}
        </div>
        <div aria-hidden className="num relative mt-1 h-4 text-[11px] text-stone-muted">
          {HOURS.filter((h) => h % 3 === 0).map((h) => (
            <span
              key={h}
              className={`absolute ${h % 6 === 0 ? "" : "hidden sm:inline"} ${
                h === 0 ? "" : h === 24 ? "-translate-x-full" : "-translate-x-1/2"
              }`}
              style={{ left: pct(h * 60) }}
            >
              {String(h).padStart(2, "0")}:00
            </span>
          ))}
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-muted">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="inline-block h-2.5 w-4 rounded-sm bg-accent" /> Trabalho
        </span>
        {brk > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="inline-block h-2.5 w-4 rounded-sm border border-dashed border-stone-muted" />{" "}
            Pausa (desenhada no meio do turno)
          </span>
        )}
        {crosses && <span>O turno passa da meia-noite e aparece em dois blocos.</span>}
      </figcaption>
    </figure>
  );
}

const WORKING_DAYS = 22;

/** "Seu mês em horas": the day's result × 22 working days. */
export function MonthStrip({ daily }: { daily: number | null }) {
  const month = daily === null ? null : daily * WORKING_DAYS;
  return (
    <section aria-labelledby="seu-mes" className="mt-4 rounded-2xl border border-sand-200 bg-paper p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="seu-mes" className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-muted">
          Seu mês em horas
        </h2>
        <p className="text-xs text-stone-muted">Média de {WORKING_DAYS} dias úteis; confira os dias do seu mês.</p>
      </div>
      <p className="num mt-2 text-lg text-charcoal-soft sm:text-xl">
        {daily === null || month === null ? (
          "—"
        ) : (
          <>
            {formatClock(daily)} × {WORKING_DAYS} ={" "}
            <strong className="font-bold text-accent">{formatClock(month)}</strong>{" "}
            <span className="text-stone-muted">· {formatDecimal(month / 60)} h</span>
          </>
        )}
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <li>
          <Link href="/horas-extras" className="inline-flex items-center gap-1 font-medium text-accent hover:underline underline-offset-4">
            Calcular horas extras <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </li>
        <li>
          <Link href="/banco-de-horas" className="inline-flex items-center gap-1 font-medium text-accent hover:underline underline-offset-4">
            Ver saldo no banco de horas <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </li>
      </ul>
    </section>
  );
}
