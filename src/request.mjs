import process from "node:process";

import fetchSummary from "./fetch-summary.mjs";
import registerRequestCancellation from "./request-cancellation.mjs";

async function requestSummary(
  endpoint,
  authHeader,
  {
    fetchFn = fetch,
    processObj = process,
    consumeResponse = (response) => response,
    setExitCode = (code) => {
      processObj.exitCode = code;
    },
  } = {},
) {
  const cancellation = registerRequestCancellation({
    processObj,
    setExitCode,
  });

  try {
    const response = await fetchSummary(endpoint, authHeader, {
      signal: cancellation.signal,
      fetchFn,
    });
    const result = await consumeResponse(response);
    return cancellation.wasInterrupted() ? null : result;
  } catch (error) {
    if (cancellation.wasInterrupted()) return null;
    throw error;
  } finally {
    cancellation.removeHandlers();
  }
}

export default requestSummary;
