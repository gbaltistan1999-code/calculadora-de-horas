import { describe, expect, it } from "vitest";
import {
  applyTolerance,
  EXAMPLE_SATURDAY,
  EXAMPLE_WEEK,
  EXAMPLE_WEEKDAY,
  expectedForDay,
  parseExpected,
  parsePunchRow,
  punchDay,
  summarizeWeek,
} from "../ponto";

const t = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

describe("punchDay", () => {
  it("sums the two periods of a four-punch day", () => {
    const r = punchDay([t("07:58"), t("12:00"), t("13:00"), t("17:30")]);
    expect(r).toMatchObject({ ok: true, worked: 512, breakMinutes: 60, span: 572 });
  });

  it("handles a night shift that crosses midnight", () => {
    const r = punchDay([t("22:00"), t("02:00"), t("03:00"), t("06:00")]);
    expect(r).toMatchObject({ ok: true, worked: 420, breakMinutes: 60, lastOut: 1800 });
  });

  it("rejects odd punch counts and repeated times", () => {
    expect(punchDay([t("08:00")]).ok).toBe(false);
    expect(punchDay([t("08:00"), t("08:00")]).ok).toBe(false);
  });
});

describe("parsePunchRow", () => {
  it("ignores an empty day and accepts entry + exit only", () => {
    expect(parsePunchRow(["", "", "", ""])).toBeNull();
    expect(parsePunchRow(["08:00", "", "", "12:06"])).toMatchObject({ ok: true, worked: 246, breakMinutes: 0 });
  });

  it("asks for both break punches", () => {
    const r = parsePunchRow(["08:00", "12:00", "", "17:00"]);
    expect(r).toMatchObject({ ok: false });
  });

  it("reports which field is invalid", () => {
    const r = parsePunchRow(["08:00", "12:00", "25:00", "17:00"]);
    expect(r && !r.ok && r.error).toMatch(/^Volta do intervalo/);
  });
});

describe("tolerance (CLT art. 58 §1º, Súmula 366)", () => {
  it("ignores up to 10 minutes either way and counts all of a larger difference", () => {
    expect(applyTolerance(7)).toBe(0);
    expect(applyTolerance(-10)).toBe(0);
    expect(applyTolerance(11)).toBe(11);
    expect(applyTolerance(-25)).toBe(-25);
    expect(applyTolerance(7, false)).toBe(7);
  });
});

describe("parseExpected", () => {
  it("reads empty as zero and h:mm formats", () => {
    expect(parseExpected("")).toEqual({ ok: true, minutes: 0 });
    expect(parseExpected("8h48")).toEqual({ ok: true, minutes: 528 });
    expect(parseExpected("4")).toEqual({ ok: true, minutes: 240 });
  });
});

describe("summarizeWeek", () => {
  const weekday = t(EXAMPLE_WEEKDAY);
  const sat = parseExpected(EXAMPLE_SATURDAY);
  const saturday = sat.ok ? sat.minutes : 0;
  const input = EXAMPLE_WEEK.map((row, i) => ({ expected: expectedForDay(i, weekday, saturday), day: parsePunchRow(row) }));

  it("matches the example week shown on the page", () => {
    const s = summarizeWeek(input);
    expect(s.daysWorked).toBe(5);
    expect(s.worked).toBe(2594); // 43h14
    expect(s.expected).toBe(2520); // 42h
    expect(s.days.map((d) => d.counted)).toEqual([0, 0, 81, -25, 20, 0, 0]);
    expect(s.extra).toBe(101);
    expect(s.missing).toBe(25);
    expect(s.balance).toBe(76);
    expect(s.toleranceDays).toBe(2);
  });

  it("without tolerance, the balance is the raw difference", () => {
    const s = summarizeWeek(input, false);
    expect(s.balance).toBe(74);
  });

  it("flags only Friday's 40-minute meal break", () => {
    const s = summarizeWeek(input);
    expect(s.days[4].notes.join(" ")).toMatch(/art\. 71/);
    expect(s.days.filter((d) => d.notes.length > 0)).toHaveLength(1);
  });

  it("flags less than 11 hours of rest between days", () => {
    const s = summarizeWeek([
      { expected: 480, day: parsePunchRow(["14:00", "18:00", "19:00", "23:00"]) },
      { expected: 480, day: parsePunchRow(["07:00", "11:00", "12:00", "16:00"]) },
    ]);
    expect(s.days[1].notes.join(" ")).toMatch(/descanso de 8h00.*art\. 66/);
  });
});
