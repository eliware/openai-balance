import { describe, expect, jest, test } from "@jest/globals";

import loadPackageVersion from "../../src/version/loader.mjs";

describe("package version loader", () => {
  const readFile = jest.fn(async () => '{"version":"15.1.0"}');
  test.each([
    ["default dependencies", undefined, "19.0.0"],
    ["an injected reader", { scriptDir: "package-root", readFile }, "15.1.0"],
  ])("loads the package version with %s", async (dependencyName, options, expected) => {
    await expect(loadPackageVersion(options)).resolves.toBe(expected);

    if (dependencyName === "an injected reader") {
      expect(readFile).toHaveBeenCalledWith(expect.stringContaining("package.json"), "utf8");
    }
  });

  test("rejects package data without a version", async () => {
    await expect(
      loadPackageVersion({
        scriptDir: "package-root",
        readFile: async () => "{}",
      }),
    ).rejects.toThrow("missing package version");
  });
});
