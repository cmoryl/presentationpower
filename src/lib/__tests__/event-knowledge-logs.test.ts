import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseEventDecisions, parseEventLessons } from "../event-knowledge";

const read = (name: string) => readFileSync(new URL(`../../../docs/${name}`, import.meta.url), "utf8");
const dated = (markdown: string) => markdown.replace(/```[\s\S]*?```/g, "").match(/^#{2,3}\s+\d{4}(?:-\d{2}){0,2}\s+—\s+.+$/gm) ?? [];

describe("Event logs reach the knowledge sync", () => {
  it("reads every dated lesson and decision entry, so none is written in a form the sync skips", () => {
    const lessons = read("EVENT-LESSONS.md");
    const decisions = read("EVENT-DECISIONS.md");
    expect(parseEventLessons(lessons).length).toBe(dated(lessons).length);
    expect(parseEventDecisions(decisions).length).toBe(dated(decisions).length);
  });
  it("gives every Bowl decision a chosen option and every Bowl lesson a rule", () => {
    const bowl = /bowl|tailgate|merch|tri-fold|matchup/i;
    for (const d of parseEventDecisions(read("EVENT-DECISIONS.md")).filter((d) => d.date.startsWith("2026-12-1") && bowl.test(d.title))) expect(d.chosen, d.title).not.toBe("");
    for (const l of parseEventLessons(read("EVENT-LESSONS.md")).filter((l) => l.date.startsWith("2026-12-1"))) expect(l.rule, l.title).not.toBe("");
  });
  it("carries the Bowl playbook with a rule in every entry", () => {
    const playbook = parseEventLessons(read("SJB-EVENT-PLAYBOOK.md"));
    expect(playbook.length).toBe(21);
    for (const entry of playbook) expect(entry.rule, entry.title).not.toBe("");
    expect(playbook.map((e) => e.title)).toContain("Playbook: what to collect at kickoff");
  });
});
