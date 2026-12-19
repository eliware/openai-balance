import process from "node:process";

import registerCliHandlers from "./registration.mjs";

function setupCliHandlers({
  processObj = process,
  stderr = console.error,
  setExitCode = (code) => {
    processObj.exitCode = code;
  },
} = {}) {
  return {
    setExitCode,
    handlers: registerCliHandlers({ processObj, stderr, setExitCode }),
  };
}

export default setupCliHandlers;
