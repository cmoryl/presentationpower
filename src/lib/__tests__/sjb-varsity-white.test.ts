import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SJB_VARSITY_TEMPLATES, SJB_VARSITY_CANVA_MASTER_WHITE, SJB_VARSITY_CANVA_MASTER_WHITE_ES } from "@/lib/sjb-social-varsity";

const expected = [["Main", "ly8zrt7nB5PFSuB", "RF9J3BGYASYul_F", "2af17c9a982cfa6403c028f8f2630abb936f9e383e116aaad92656790a08e35d", "c71afc63f6e368c4fff3801b954eba2f96ff197705a7e6b3bc46457d36a1e75c"], ["Portrait", "eA5uVGtYtplFcaq", "903TZMr6tdyhmx7", "6f6ab34417c3ca17da7f393d34658bd06e4dd3c713da97c054fcd3445c6270df", "fdd1f032dfe806e7a859a4a402e738de05c5afdcb9098c3b00d80adc75aed31b"], ["Tall", "iQvDqFybcollTGI", "qOWGahsTODbvbmm", "cedcb64f8887b4bb46d2e4ec124dd889d380f3a7a1264022cecb4a8ec82ee867", "2f846a167b6a307a33cdaf5a04a08a54fbe86763894b1a9c6ac3987fd9d62927"], ["Story", "fj9pHkN9G9xeBIO", "UmpqNdkqvBYFz3x", "9cb7ede1d44e556ee2a1bc787e4c6ba0df2bbf8caa81455568ac9527a7c30c49", "91967956c3af8c7ae7ba8e7da058e6174b7582264d366b3a7801ac8262437412"], ["Link", "gupACjgvdBQM9Vq", "sc6Yw2drcytI5Xv", "e19faaca069c32550cc1941f1939121099b98437ae7d4fafc03fd8db26fe8f06", "2959d9f3c1ed009b077b86ae5e660dda9a97acc8b21eacfee48ece971949bd8d"], ["Video", "BLUuNe0MyDR5Hjq", "dPNfF4vtg2Niz8O", "639b3c4f4cb9bc2286b0d6418ea93ca73c344fbc2e75d0340ddfaf49a49be19e", "69ed630f4326eb63ff50c7b5187b4eb218afefcffcdc4a11b466f2c024941e9d"], ["Header", "bjWcXAGOhET9VkE", "lsVM4YfA0LhZJCc", "20d0d3e96e5b3075d1f3c1c4d47772fe1a58c780807eb4ba3e78c0ad82d987b8", "9fe99c368703d4a31fd3e0019bcbf4041e75bbcc01a2dd5b5e40f1c8ed4811e4"], ["Hero", "1bUCtnmme2yoEnn", "TF4sKSPntCWcVzd", "a989946babb6bef35aff87312bbdc66fd1b96b5bdbde187f8da026743b509ee0", "52320a5d90ebc43e4dff543d51a24b4f78ec78bb8f3f89902ed9ccff5431541e"], ["Leaderboard", "eErKZgQgbHKiVA9", "es7O5jDjsRArkbU", "816337afd51cc3bdd206f28d75a275683fa8fbd5c640110d6e0f585d28002fde", "9fde5677665ccaf1c08a1f13bed8becf094d85eaa7ceac4eb9e26aaee61c7509"], ["VS-Teams", "OEgLpFsorcMNbL5", "ALmcAdLahaar2wU", "fbb8e3a15ddf29117789a44df05d7a21eb7b0389756f4d836b66bede56dcc8a2", "7e75ce69c7fd918f2187f130acd4c8dc4f05982a4c3a18352f5b11457e06626a"]] as const;

describe("Varsity Print White style", () => {
  it("preserves ten templates and both supplied White masters", () => {
    expect(SJB_VARSITY_TEMPLATES).toHaveLength(10);
    expect(SJB_VARSITY_CANVA_MASTER_WHITE).toBe("https://www.canva.com/d/2EF6GecWiyHi0lq");
    expect(SJB_VARSITY_CANVA_MASTER_WHITE_ES).toBe("https://www.canva.com/d/7Snd79OrZE_nb_f");
  });
  for (const [index, [key, en, es, enHash, esHash]] of expected.entries()) {
    it(`pairs ${key} with unchanged EN/ES bytes and the correct EN/ES White paths and Canva links`, () => {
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
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(enHash);
      const esBytes = readFileSync(new URL(`../../../public${template.whiteEsUrl}`, import.meta.url));
      expect(createHash("sha256").update(esBytes).digest("hex")).toBe(esHash);
    });
  }
});
