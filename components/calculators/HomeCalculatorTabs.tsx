"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HoursCalculator } from "./HoursCalculator";
import { TimeDifferenceCalculator } from "./TimeDifferenceCalculator";
import { WorkedHoursCalculator } from "./WorkedHoursCalculator";
import { NightPanelContext } from "./ui";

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
 * Homepage calculator panel (WAI-ARIA tabs). Desktop: vertical side menu;
 * mobile: horizontal, scrollable tab row on top. A panel is rendered the
 * first time its tab opens (less HTML and hydration work on page load) and
 * then stays mounted, only hidden, so values typed in it survive a switch.
 */
export function HomeCalculatorTabs() {
  const uid = useId();
  const [active, setActiveState] = useState(0);
  const [opened, setOpened] = useState<ReadonlySet<number>>(() => new Set([0]));
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function setActive(i: number) {
    setActiveState(i);
    setOpened((s) => (s.has(i) ? s : new Set(s).add(i)));
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const last = TABS.length - 1;
    let next: number | null = null;
    // Both axes: the list is horizontal on mobile and vertical on desktop.
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <NightPanelContext.Provider value={true}>
      <div className="rounded-3xl border border-sand-200 bg-paper p-2 sm:p-3 md:grid md:grid-cols-[13.5rem_minmax(0,1fr)] md:gap-3">
        <div
          role="tablist"
          aria-label="Escolha a calculadora"
          className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-2 md:mx-0 md:flex-col md:overflow-visible md:p-1"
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
                className={`relative flex min-h-14 shrink-0 flex-col items-start justify-center rounded-xl px-4 py-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  selected ? "bg-accent-soft text-accent-dark" : "text-charcoal-soft hover:bg-sand-100"
                }`}
              >
                {/* Active marker: left bar on desktop, bottom bar on the mobile row. */}
                <span
                  aria-hidden
                  className={`absolute rounded-full bg-accent max-md:inset-x-3 max-md:bottom-0 max-md:h-[3px] md:inset-y-2.5 md:left-0 md:w-[3px] ${
                    selected ? "" : "hidden"
                  }`}
                />
                <span className="whitespace-nowrap text-sm font-semibold">
                  <span className={`num mr-1.5 ${selected ? "text-accent" : "text-stone-muted"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden className="mr-1.5 text-stone-muted">·</span>
                  {t.label}
                </span>
                <span className="hidden text-xs text-stone-muted md:block">{t.sub}</span>
              </button>
            );
          })}
        </div>

        <div className="min-w-0">
          {TABS.map((t, i) => (
            <div
              key={t.key}
              role="tabpanel"
              id={`${uid}-panel-${t.key}`}
              aria-labelledby={`${uid}-tab-${t.key}`}
              hidden={i !== active}
            >
              {opened.has(i) && (
                <>
                  {t.key === "somar" && <HoursCalculator />}
                  {t.key === "trabalhadas" && <WorkedHoursCalculator enhanced />}
                  {t.key === "diferenca" && <TimeDifferenceCalculator />}
                  {t.key === "ponto" && <WorkedHoursCalculator initialMode="week" />}
                </>
              )}
              {t.more && (
                <p className="mt-3 px-2 pb-1 text-sm">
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
      </div>
    </NightPanelContext.Provider>
  );
}
