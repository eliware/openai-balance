import extractBalance from "../balance.mjs";
import formatBalance from "../balance-format.mjs";
import formatCombinedBalance from "../combined-balance-format.mjs";
import formatNanoDollars from "../nano-balance-format.mjs";
import formatSummary from "../summary.mjs";

function formatOutput(summary, flags) {
  if (flags.summary) {
    extractBalance(summary);
    return formatSummary(summary, { combined: flags.combined, nanoDollars: flags.nanoDollars });
  }
  if (flags.json) {
    if (summary === null || typeof summary !== "object" || Array.isArray(summary)) {
      throw new Error("invalid API response");
    }
    return JSON.stringify(summary, null, 2);
  }

  const balance = extractBalance(summary);
  return flags.combined
    ? formatCombinedBalance(balance)
    : flags.nanoDollars
      ? formatNanoDollars(balance)
      : formatBalance(balance);
}

export default formatOutput;
