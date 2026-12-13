import isCliEntryPoint from "./cli/entry.mjs";
import toRealFileUrl from "./real-file-url.mjs";
import runCli from "./cli/runner.mjs";

async function cli({
  processObj = process,
  argv1 = processObj.argv[1],
  moduleUrl = import.meta.url,
  argv = [],
  ...mainOptions
} = {}) {
  if (isCliEntryPoint(argv1, moduleUrl)) {
    await runCli({ ...mainOptions, processObj, argv });
    return true;
  }

  return false;
}

export { toRealFileUrl };
export default cli;
