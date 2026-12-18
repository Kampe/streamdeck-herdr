import { expect, test } from "vitest";
import { harnessPage } from "./harness-health.js";

test("only fresh numeric health counters reach the key", () => {
  const raw = JSON.stringify({at: 123, routes: {"kev-cluster": 11}, fallback: 2, issues: ["private detail"]});
  expect(harnessPage(raw, 123000, 1)).toBe("Kev 11\n2 local\n1 alerts");
  expect(harnessPage(raw, 9999999, 1)).toBeUndefined();
  expect(harnessPage(raw.replace("11", '"text"'), 123000, 1)).toBeUndefined();
  expect(harnessPage("{", 123000, 2)).toBeUndefined();
});
