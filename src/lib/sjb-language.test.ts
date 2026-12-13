import { describe, expect, it } from "vitest";
import { sjbItemLang, sjbLanguageFirst, translateSjbText } from "./sjb-language";

describe("Bowl language choice", () => {
  it("swaps only exact known wording and keeps surrounding spaces", () => {
    const dictionary = { "Buy tickets": "Comprar boletos", Tailgate: "Tailgate" };
    expect(translateSjbText(dictionary, "  Buy   tickets ")).toBe("  Comprar boletos ");
    expect(translateSjbText(dictionary, "Tailgate")).toBeNull();
    expect(translateSjbText(dictionary, "South Alabama")).toBeNull();
  });
  it("puts Spanish files first only when Spanish is chosen, without dropping any", () => {
    const files = [{ label: "Square · EN" }, { label: "Square · ES" }, { label: "Logo" }, { language: "Spanish", label: "Story" }];
    expect(sjbLanguageFirst(files, "en", sjbItemLang)).toEqual(files);
    const spanish = sjbLanguageFirst(files, "es", sjbItemLang);
    expect(spanish.map(file => file.label)).toEqual(["Square · ES", "Story", "Square · EN", "Logo"]);
    expect(spanish).toHaveLength(files.length);
  });
});
