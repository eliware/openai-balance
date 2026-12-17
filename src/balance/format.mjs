import formatUsd from "../format-utils.mjs";
function formatBalance(amount) {
  return `OpenAI credit balance: ${formatUsd(amount)}`;
}

export default formatBalance;
