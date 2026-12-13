import { describe, expect, test } from "@jest/globals";

import formatCombinedBalance from "../src/combined-balance-format.mjs";

describe("combined balance formatter", () => {
  test("formats USD and nano-dollars", () => {
    expect(formatCombinedBalance(10.163356375)).toBe(
      "OpenAI credit balance: $10.16 (10,163,356,375n)",
    );
  });
});
