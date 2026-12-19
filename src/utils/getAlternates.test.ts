import { getAlternates } from "./getAlternates";

describe("getAlternates", () => {
  it("only lists hreflang for locales the page exists in, plus x-default", () => {
    const { canonical, languages } = getAlternates("en", "/blog/x", ["en"]);
    expect(canonical).toMatch(/\/en\/blog\/x$/);
    expect(Object.keys(languages)).toEqual(["en", "x-default"]);
    expect(languages["x-default"]).toBe(languages.en);
  });

  it("defaults to all locales", () => {
    const { languages } = getAlternates("fa");
    expect(Object.keys(languages)).toEqual(["en", "fa", "x-default"]);
  });
});
