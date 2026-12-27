import assert from "node:assert/strict";
import { test } from "node:test";
import {
  hashText,
  mapPage,
  mask,
  messageUnit,
  pageStrings,
  translateMessage,
  translator,
  unmask,
} from "./i18n-lib.mjs";

/** Translates by upper casing everything outside the placeholders. */
const shout = (text) =>
  text.replace(/(\{\{[^}]+\}\})|([^{]+)/g, (_, slot, rest) =>
    slot ? slot : rest.toUpperCase(),
  );
const shouted = (page) =>
  Object.fromEntries(pageStrings(page).map((t) => [hashText(t), shout(t)]));
const render = (page) => mapPage(page, translator(shouted(page)));

test("code, imports and components are left alone", () => {
  const page =
    'import X from "x";\n\n<X a="b" />\n\n```bash\nrun this\n# not a heading\n```\n\nUse `npm run dev` now.\n';
  assert.deepEqual(pageStrings(page), ["Use {{c1}} now."]);
  assert.equal(
    render(page),
    page.replace("Use `npm run dev` now.", "USE `npm run dev` NOW."),
  );
});

test("code in a list item that needs a longer fence stays closed", () => {
  const page = "- One\n\n  ````md\n  ```\n  text\n  ````\n\nAfter\n";
  assert.deepEqual(pageStrings(page), ["One", "After"]);
});

test("links keep their target and translate their text", () => {
  assert.equal(
    render("See [the `x` page](/guide/hosts#wake) or ![a](/b.png)."),
    "SEE [THE `x` PAGE](/guide/hosts#wake) OR ![A](/b.png).",
  );
});

test("links to English only sections skip the locale", () => {
  assert.equal(
    render("[Dev](/develop) and [more](/plugins#a), [own](/guide/plugins)"),
    "[DEV](https://docs.termix.site/develop) AND [MORE](https://docs.termix.site/plugins#a), [OWN](/guide/plugins)",
  );
  // Also when there is no translation.
  assert.equal(
    mapPage("[Dev](/develop)", translator({})),
    "[Dev](https://docs.termix.site/develop)",
  );
});

test("headings keep the English id", () => {
  assert.equal(
    render("# Top\n\n## Get `it` done\n\n## Keys {#my-keys}\n\n## Get it done"),
    "# TOP\n\n## GET `it` DONE {#get-it-done}\n\n## KEYS {#my-keys}\n\n## GET IT DONE {#get-it-done-1}",
  );
});

test("front matter, lists, tables and admonitions", () => {
  const page = [
    "---",
    'title: "A: b"',
    "description: Some text.",
    "slug: /a",
    "---",
    "",
    "1. First [one](/a)",
    "- Second",
    "  goes on",
    "",
    ":::info Good to know",
    "Read this.",
    ":::",
    "",
    "| Name | What |",
    "| --- | --- |",
    "| `a|b` | Yes \\| no |".replace("a|b", "a\\|b"),
    "",
    "> Quote",
  ].join("\n");
  assert.equal(
    render(page),
    [
      "---",
      'title: "A: B"',
      'description: "SOME TEXT."',
      "slug: /a",
      "---",
      "",
      "1. FIRST [ONE](/a)",
      "- SECOND GOES ON",
      "",
      ":::info GOOD TO KNOW",
      "READ THIS.",
      ":::",
      "",
      "| NAME | WHAT |",
      "| --- | --- |",
      "| `a\\|b` | YES \\| NO |",
      "",
      "> QUOTE",
    ].join("\n"),
  );
});

test("missing and broken translations fall back to English", () => {
  const english = "Open [a](/a) and `b`";
  const { text } = mask(english);
  const missed = [];
  const use = (value) =>
    translator(value ? { [hashText(text)]: value } : {}, (t) => missed.push(t))(
      english,
    );
  assert.equal(use(null), english);
  assert.equal(use("{{/l1}}a{{l1}} {{c1}}"), english);
  assert.equal(use("{{l1}}a{{/l1}} {{c1}} <b"), english);
  assert.equal(missed.length, 3);
  assert.equal(use("{{c1}} {{l1}}x{{/l1}}"), "`b` [x](/a)");
});

test("a translated paragraph can not become a list", () => {
  const page = "On May 1 it starts";
  const take = translator({ [hashText(page)]: "1. Mai geht es los" });
  assert.equal(mapPage(page, take), "1\\. Mai geht es los");
});

test("an unknown placeholder or stray brace is refused", () => {
  assert.equal(unmask("a {b}", new Map()), null);
});

test("Docusaurus messages keep their values", () => {
  const message = "Email {email} now";
  const unit = messageUnit(message);
  assert.equal(unit, "Email {{email}} now");
  assert.equal(
    translateMessage({ [hashText(unit)]: "Jetzt {{email}}" }, message),
    "Jetzt {email}",
  );
  assert.equal(translateMessage({}, message), message);
});
