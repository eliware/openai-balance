import { describe, expect, test } from "@jest/globals";

import normalizeSummaryGrant from "../../src/summary/grant.mjs";

describe("summary grant normalization", () => {
  test("rejects null grants as malformed credit history", () => {
    expect(() => normalizeSummaryGrant(null)).toThrow("malformed credit history");
  });

  test("normalizes numeric amounts and calculates available credit", () => {
    expect(
      normalizeSummaryGrant({
        effective_at: 10,
        expires_at: null,
        grant_amount: 12.5,
        used_amount: 2.5,
      }),
    ).toEqual({ effectiveAt: 10, expiresAt: null, granted: 12.5, used: 2.5, available: 10 });
  });

  test.each([
    { effective_at: null, expires_at: null },
    { effective_at: "10", expires_at: null },
    { effective_at: 10, expires_at: "20" },
    { effective_at: 10, expires_at: Infinity },
    { effective_at: 10, expires_at: 9 },
    { effective_at: 10, expires_at: 10 },
  ])("rejects malformed grant dates: %o", (dates) => {
    expect(() =>
      normalizeSummaryGrant({
        ...dates,
        grant_amount: 1,
        used_amount: 0,
      }),
    ).toThrow("malformed credit history");
  });
});
