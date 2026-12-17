"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HoursCalculator } from "./HoursCalculator";
import { TimeDifferenceCalculator } from "./TimeDifferenceCalculator";
import { WorkedHoursCalculator } from "./WorkedHoursCalculator";

type Tab = {
  key: string;
  label: string;
  sub: string;
  more?: { href: string; text: string };
};

const TABS: Tab[] = [
  { key: "somar", label: "Somar horas", sub: "Some e subtraia durações" },
  {
    key: "trabalhadas",
    label: "Horas trabalhadas",
    sub: "Entrada, saída e intervalo",
    more: { href: "/horas-trabalhadas", text: "Guia completo de horas trabalhadas" },
  },
  {
    key: "diferenca",
    label: "Diferença de horas",
    sub: "Tempo entre dois horários",
    more: { href: "/diferenca-entre-horarios", text: "Mais sobre diferença entre horários" },
  },
  {
    key: "ponto",
    label: "Folha de ponto",
    sub: "Totais do dia e da semana",
    more: { href: "/banco-de-horas", text: "Acompanhe o saldo no banco de horas" },
  },
];

/**
 * Homepage calculator switcher (WAI-ARIA tabs pattern). Every panel stays
 * mounted and is only hidden, so values typed in one tab survive a switch.
 */
export function HomeCalculatorTabs() {
  const uid = useId();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const last = TABS.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Escolha a calculadora"
        className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {TABS.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${t.key}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel-${t.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`flex min-h-16 flex-col items-start justify-center rounded-xl border px-3 py-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                selected
                  ? "border-accent bg-accent-soft text-accent-dark"
                  : "border-sand-200 bg-paper text-charcoal hover:border-accent"
              }`}
            >
              <span className="text-sm font-semibold sm:text-base">{t.label}</span>
              <span className={`text-xs ${selected ? "text-accent-dark/80" : "text-stone-muted"}`}>{t.sub}</span>
            </button>
          );
        })}
      </div>

      {TABS.map((t, i) => (
        <div
          key={t.key}
          role="tabpanel"
          id={`${uid}-panel-${t.key}`}
          aria-labelledby={`${uid}-tab-${t.key}`}
          hidden={i !== active}
        >
          {t.key === "somar" && <HoursCalculator />}
          {t.key === "trabalhadas" && <WorkedHoursCalculator />}
          {t.key === "diferenca" && <TimeDifferenceCalculator />}
          {t.key === "ponto" && <WorkedHoursCalculator initialMode="week" />}
          {t.more && (
            <p className="mt-3 text-sm">
              <Link
                href={t.more.href}
                className="inline-flex items-center gap-1 font-medium text-accent underline underline-offset-2"
              >
                {t.more.text}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
