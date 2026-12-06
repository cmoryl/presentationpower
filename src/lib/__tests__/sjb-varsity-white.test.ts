import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SJB_VARSITY_TEMPLATES, SJB_VARSITY_CANVA_MASTER_WHITE, SJB_VARSITY_CANVA_MASTER_WHITE_ES } from "@/lib/sjb-social-varsity";

const expected = [["Main", "ly8zrt7nB5PFSuB", "RF9J3BGYASYul_F", "2af17c9a982cfa6403c028f8f2630abb936f9e383e116aaad92656790a08e35d"], ["Portrait", "eA5uVGtYtplFcaq", "903TZMr6tdyhmx7", "6f6ab34417c3ca17da7f393d34658bd06e4dd3c713da97c054fcd3445c6270df"], ["Tall", "iQvDqFybcollTGI", "qOWGahsTODbvbmm", "cedcb64f8887b4bb46d2e4ec124dd889d380f3a7a1264022cecb4a8ec82ee867"], ["Story", "fj9pHkN9G9xeBIO", "UmpqNdkqvBYFz3x", "9cb7ede1d44e556ee2a1bc787e4c6ba0df2bbf8caa81455568ac9527a7c30c49"], ["Link", "gupACjgvdBQM9Vq", "sc6Yw2drcytI5Xv", "e19faaca069c32550cc1941f1939121099b98437ae7d4fafc03fd8db26fe8f06"], ["Video", "BLUuNe0MyDR5Hjq", "dPNfF4vtg2Niz8O", "639b3c4f4cb9bc2286b0d6418ea93ca73c344fbc2e75d0340ddfaf49a49be19e"], ["Header", "bjWcXAGOhET9VkE", "lsVM4YfA0LhZJCc", "20d0d3e96e5b3075d1f3c1c4d47772fe1a58c780807eb4ba3e78c0ad82d987b8"], ["Hero", "1bUCtnmme2yoEnn", "TF4sKSPntCWcVzd", "a989946babb6bef35aff87312bbdc66fd1b96b5bdbde187f8da026743b509ee0"], ["Leaderboard", "eErKZgQgbHKiVA9", "es7O5jDjsRArkbU", "816337afd51cc3bdd206f28d75a275683fa8fbd5c640110d6e0f585d28002fde"], ["VS-Teams", "OEgLpFsorcMNbL5", "ALmcAdLahaar2wU", "fbb8e3a15ddf29117789a44df05d7a21eb7b0389756f4d836b66bede56dcc8a2"]] as const;

describe("Varsity Print White style", () => {
  it("preserves ten templates and both supplied White masters", () => {
    expect(SJB_VARSITY_TEMPLATES).toHaveLength(10);
    expect(SJB_VARSITY_CANVA_MASTER_WHITE).toBe("https://www.canva.com/d/2EF6GecWiyHi0lq");
    expect(SJB_VARSITY_CANVA_MASTER_WHITE_ES).toBe("https://www.canva.com/d/7Snd79OrZE_nb_f");
  });
  for (const [index, [key, en, es, hash]] of expected.entries()) {
    it(`pairs ${key} with unchanged EN bytes and the correct EN/ES White paths and Canva links`, () => {
      const template = SJB_VARSITY_TEMPLATES[index];
      expect(template).toBeDefined();
      if (!template) throw new Error(`Missing ${key}`);
      expect(template.whiteFile).toBe(`template-${key}-WHITE.jpg`);
      expect(template.whiteEsFile).toBe(`template-${key}-WHITE-ES.jpg`);
      expect(template.whiteUrl).toBe(`/downloads/sjb-social-varsity/${template.whiteFile}`);
      expect(template.whiteEsUrl).toBe(`/downloads/sjb-social-varsity/${template.whiteEsFile}`);
      expect(template.whiteCanvaUrl).toBe(`https://www.canva.com/d/${en}`);
      expect(template.whiteEsCanvaUrl).toBe(`https://www.canva.com/d/${es}`);
      const bytes = readFileSync(new URL(`../../../public${template.whiteUrl}`, import.meta.url));
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(hash);
    });
  }
});
