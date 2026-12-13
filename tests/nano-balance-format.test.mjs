import { describe, expect, test } from "@jest/globals";

import formatNanoDollars from "../src/nano-balance-format.mjs";

describe("nano-dollar balance formatter", () => {
  test("formats nano-dollars", () => {
    expect(formatNanoDollars(10.163356375)).toBe("OpenAI credit balance: 10,163,356,375n");
  });
});
