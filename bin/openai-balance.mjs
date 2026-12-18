#!/usr/bin/env node
import cli from "../src/cli.mjs";

await cli({ moduleUrl: import.meta.url, argv: process.argv.slice(2) });
