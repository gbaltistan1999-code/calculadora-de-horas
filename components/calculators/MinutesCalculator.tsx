"use client";

import { useId, useState } from "react";
import { formatClock, formatDecimal, formatHM, formatHMWords, formatInteger } from "@/lib/format";
import { parseDurationText, parseIntegerField, parseMinutesList, splitDays } from "@/lib/time";
import { CalculatorCard, CLOCK_LABEL, ErrorList, Field, PrivacyNote, ResultPanel, Segmented, type ResultLine } from "./ui";

type Mode = "toHours" | "toMinutes" | "sum";

/** Lines shared by every mode: hh:mm, decimal, seconds and, from 24 h on, days. */
function resultLines(minutes: number): ResultLine[] {
  const { days, rest } = splitDays(minutes);
  return [
    { label: CLOCK_LABEL, value: formatClock(minutes) },
    { label: "Hora decimal", value: `${formatDecimal(minutes / 60)} h` },
    { label: "Em segundos", value: `${formatInteger(minutes * 60)} s` },
    ...(days > 0 ? [{ label: "Em dias", value: `${days} ${days === 1 ? "dia" : "dias"} e ${formatHM(rest)}` }] : []),
  ];
}

/**
 * Minutes calculator: minutes -> hours, hours -> minutes, and sum of a list
 * of minutes. All arithmetic in whole minutes (see lib/time.ts).
 */
export function MinutesCalculator() {
  const uid = useId();
  const [mode, setMode] = useState<Mode>("toHours");
  const [mins, setMins] = useState("150");
  const [dur, setDur] = useState("2:30");
  const [list, setList] = useState("45 + 30 + 90");

  const switcher = (
    <Segmented
      name={`${uid}-mode`}
      legend="O que você quer calcular?"
      value={mode}
      onChange={setMode}
      options={[
        { value: "toHours", label: "Minutos → horas" },
        { value: "toMinutes", label: "Horas → minutos" },
        { value: "sum", label: "Somar minutos" },
      ]}
    />
  );

  if (mode === "toHours") {
    const r = mins.trim() ? parseIntegerField(mins, "Minutos") : null;
    const m = r && r.ok ? r.minutes : null;
    return (
      <CalculatorCard title="Converter minutos em horas">
        {switcher}
        <Field id={`${uid}-min`} label="Minutos" inputMode="numeric" placeholder="150" suffix="min"
          hint="Número inteiro, por exemplo 90, 150 ou 1000"
          value={mins} onChange={(e) => setMins(e.target.value)} className="mt-5 sm:w-1/2" />
        <ErrorList errors={r && !r.ok ? [r.error] : []} />
        <ResultPanel
          mainLabel="Em horas e minutos"
          main={m !== null ? formatHM(m) : null}
          mainMinutes={m}
          lines={m !== null ? resultLines(m) : []}
          explanation={
            m !== null ? (
              <p>
                {formatInteger(m)} ÷ 60 = {formatInteger(Math.floor(m / 60))} horas e sobram {m % 60} minutos:{" "}
                <strong>{formatHMWords(m)}</strong>.
              </p>
            ) : (
              <p>Digite os minutos.</p>
            )
          }
          copyText={m !== null ? `${formatInteger(m)} min = ${formatHM(m)} (${formatDecimal(m / 60)} h)` : ""}
          onReset={() => setMins("")}
        />
        <PrivacyNote />
      </CalculatorCard>
    );
  }

  if (mode === "toMinutes") {
    const r = dur.trim() ? parseDurationText(dur) : null;
    const m = r && r.ok ? r.minutes : null;
    return (
      <CalculatorCard title="Converter horas em minutos">
        {switcher}
        <Field id={`${uid}-dur`} label="Horas e minutos" placeholder="2:30" hint="Ex.: 2:30, 2h30, 1h ou 45min"
          value={dur} onChange={(e) => setDur(e.target.value)} className="mt-5 sm:w-1/2" />
        <ErrorList errors={r && !r.ok ? [r.error] : []} />
        <ResultPanel
          mainLabel="Em minutos"
          main={m !== null ? `${formatInteger(m)} min` : null}
          lines={m !== null ? resultLines(m) : []}
          explanation={
            m !== null ? (
              <p>
                {formatInteger(Math.floor(m / 60))} h × 60 + {m % 60} min = <strong>{formatInteger(m)} minutos</strong>.
              </p>
            ) : (
              <p>Digite uma duração.</p>
            )
          }
          copyText={m !== null ? `${formatHM(m)} = ${formatInteger(m)} min` : ""}
          onReset={() => setDur("")}
        />
        <PrivacyNote />
      </CalculatorCard>
    );
  }

  const r = list.trim() ? parseMinutesList(list) : null;
  const total = r && r.ok ? r.total : null;
  return (
    <CalculatorCard title="Somar minutos">
      {switcher}
      <Field id={`${uid}-list`} label="Valores em minutos" placeholder="45 + 30 + 90"
        hint="Números inteiros separados por espaço, vírgula ou +"
        value={list} onChange={(e) => setList(e.target.value)} className="mt-5" />
      <ErrorList errors={r && !r.ok ? [r.error] : []} />
      <ResultPanel
        mainLabel="Total"
        main={total !== null ? formatHM(total) : null}
        mainMinutes={total}
        lines={total !== null ? [{ label: "Total em minutos", value: `${formatInteger(total)} min` }, ...resultLines(total)] : []}
        explanation={
          r && r.ok ? (
            <p>
              {r.values.length > 30 ? `${r.values.length} valores` : r.values.map(formatInteger).join(" + ")} ={" "}
              {formatInteger(r.total)} min = <strong>{formatHMWords(r.total)}</strong>.
            </p>
          ) : (
            <p>Digite os minutos que quer somar.</p>
          )
        }
        copyText={total !== null ? `Total: ${formatInteger(total)} min = ${formatHM(total)}` : ""}
        onReset={() => setList("")}
      />
      <PrivacyNote />
    </CalculatorCard>
  );
}
