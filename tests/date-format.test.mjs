import { describe, expect, test } from "@jest/globals";

import formatDate from "../src/date-format.mjs";

describe("date formatting", () => {
  test("formats epoch seconds as a date", () => {
    expect(formatDate(0)).toBe("1970-01-01");
  });

  test("uses a dash for an invalid date", () => {
    expect(formatDate(null)).toBe("-");
  });
});
