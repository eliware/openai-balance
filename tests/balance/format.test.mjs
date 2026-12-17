import { describe, expect, test } from "@jest/globals";

import formatBalance from "../../src/balance/format.mjs";

describe("balance output formatters", () => {
  test("formats USD", () => {
    expect(formatBalance(10.163356375)).toBe("OpenAI credit balance: $10.16");
  });
});
