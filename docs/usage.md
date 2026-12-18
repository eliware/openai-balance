# Usage

## Requirements

Use Node.js 26 or later.
Use npm to install the package or run it with `npx`.
Provide an HTTPS endpoint and a bearer token with access to billing data.

## Install

Install the package for global use:

```sh
npm install --global @eliware/openai-balance
```

Run a one-time command without a global install:

```sh
npx @eliware/openai-balance --help
```

## Configure

Set `ENDPOINT` to the billing API URL. Set `AUTH_HEADER` to the full bearer header.
Use the format `Bearer your-token-here` for `AUTH_HEADER`.
Read [Configuration](configuration.md) for supported `.env` files and value order.

## Run

This package provides a command-line interface. Use the commands in this guide to access its functions.

Run the command with no options to print the current balance:

```sh
openai-balance
```

Run the command with `npx` when you did not install it globally:

```sh
npx @eliware/openai-balance
```

Run `openai-balance --help` to list all options.
Run `openai-balance --version` to print the package version.

## Options

| Option           | Short option | Result                                         |
| ---------------- | ------------ | ---------------------------------------------- |
| `--help`         | `-h`         | Print command help.                            |
| `--version`      | `-v`         | Print the package version.                     |
| `--json`         | `-j`         | Print the full API response as formatted JSON. |
| `--nano-dollars` | `-n`         | Print the balance in nano dollars.             |
| `--combined`     | `-c`         | Print the balance in USD and nano dollars.     |
| `--summary`      | `-s`         | Print credit history as a table.               |

Combine short options when they do not conflict. Use `-sn` to print the summary in nano dollars.
Do not combine `-n` and `-c`. The command rejects this combination.
When `--summary` and `--json` appear together, the command prints summary output and ignores JSON mode.

## Output

Default output contains an ISO 8601 UTC time and the balance in USD.
USD values have two decimal places. Nano-dollar values equal USD multiplied by one billion.

JSON mode prints the full response body. It does not add a timestamp.
Summary mode reads the `grants.data` array and prints grant, used, and available values.
Summary rows show grant start and expiry dates. The command sorts rows from oldest to newest by start date.
A null expiry value displays as `never`.

Balance mode needs a numeric `total_available` or `total_paid_available` field.
Summary mode also needs one of these balance fields.
Each summary grant needs numeric `effective_at`, `grant_amount`, and `used_amount` values.
Each summary grant needs an `expires_at` value that is numeric or `null`.
Each non-null `expires_at` value must be later than `effective_at`.

## Request and shutdown

The command sends one HTTPS request to `ENDPOINT`.
The command rejects redirects to keep the request on the configured endpoint.
It sends `AUTH_HEADER` as the `Authorization` header and requests JSON data.
The command does not change billing settings or credit data.
Use Ctrl+C to stop the command.
The command aborts its active request or response read after SIGINT, SIGTERM, or SIGHUP.

## Exit codes

| Code  | Meaning                                                          |
| ----- | ---------------------------------------------------------------- |
| `0`   | The command completed successfully.                              |
| `1`   | Configuration, authentication, request, or response data failed. |
| `129` | The command received SIGHUP.                                     |
| `130` | The command received SIGINT.                                     |
| `143` | The command received SIGTERM.                                    |

## Examples

Use a shell variable for one command:

```sh
ENDPOINT=https://api.openai.com/v1/dashboard/billing/credit_grants \
AUTH_HEADER='Bearer your-token-here' \
npx @eliware/openai-balance --summary
```

Use the `.env` file guide to store values outside command history.
Do not put a valid token in source control, examples, screenshots, or logs.
