import formatNanoValue from "../nano-dollar/format.mjs";

function formatNanoDollars(amount) {
  return `OpenAI credit balance: ${formatNanoValue(amount)}`;
}

export default formatNanoDollars;
