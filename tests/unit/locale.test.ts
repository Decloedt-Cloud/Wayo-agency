import { describe, expect, it } from "vitest";
import { getUi } from "@/lib/copy";
import { localePath, splitLocalePrefix } from "@/lib/locale";
import { jsonLd } from "@/lib/seo";

describe("langue unique", () => {
  it("sert l'anglais sans préfixe et retire les anciennes adresses", () => {
    expect(localePath("en", "/")).toBe("/");
    expect(localePath("en", "/confidentialite")).toBe("/confidentialite");
    expect(splitLocalePrefix("/en/mentions-legales")).toEqual({ locale: "en", path: "/mentions-legales" });
    expect(splitLocalePrefix("/fr")).toEqual({ locale: "fr", path: "/" });
    expect(splitLocalePrefix("/ar/confidentialite")).toEqual({ locale: "ar", path: "/confidentialite" });
    expect(splitLocalePrefix("/")).toEqual({ locale: null, path: "/" });
  });

  it("garde un titre anglais de 50 à 60 caractères et échappe le JSON-LD", () => {
    const title = getUi("en").siteTitle;
    expect(title.length).toBeGreaterThanOrEqual(50);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(jsonLd({ name: "</script><script>alert(1)</script>" })).not.toContain("<");
  });
});
