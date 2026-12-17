import formatUsd from "../format-utils.mjs";
import formatNanoValue from "../nano-dollar/format.mjs";

function formatCombinedBalance(amount) {
  return `OpenAI credit balance: ${formatUsd(amount)} (${formatNanoValue(amount)})`;
}

export default formatCombinedBalance;
