# Wallet History CSV

Summarise incoming Bitcoin by month from an exported Electrum or Sparrow CSV or a Bitcoin Receipt Log file. Keep the records offline.

[Instructions](skills/wallet-history-csv/SKILL.md) · [Project demo](https://sabre-coder.github.io/bitcoin-statement-kit/) · [Original skill](https://github.com/sabre-coder/bitcoin-statement-kit/tree/1d76823f767751ae425f7ab0fb5ef7d68f550e8f/skills/wallet-history-csv)

## Try a local example

Node.js 22 or later. The scripts work offline. The agent host can see prompts, commands and tool output. Use the bundled examples in a chat. For private records, review and run the command on your own machine. Do not send wallet files, keys, addresses, transaction IDs or personal records to an agent.

Run these commands from this plugin folder in a working copy. Read the scripts first.

```sh
cd skills/wallet-history-csv
node scripts/summary.mjs --month 2026-03 < assets/sparrow.csv
```

The example has five incoming rows worth 101,300 sats in March. Two incoming entries fall outside the month and two rows are skipped. Incoming amounts can include transfers to yourself.

## Try it with an agent

In Claude Code, the following command installs this plugin from the Sabre Tools marketplace. For Codex and local setup, see the [catalogue](https://github.com/sabre-coder/sabre-coder.github.io/blob/main/PLUGINS.md).

```text
/plugin install wallet-history-csv --marketplace sabre-coder/sabre-coder.github.io
```

After enabling this plugin, ask it to help with this task.

> Summarise the five incoming entries in the fictional Sparrow CSV for March 2026. Use only the bundled example.

Check the proposed commands and output locations. The package has no startup commands, external account, payment code, hooks or MCP server. It does not start a background process.

[Code licence](skills/wallet-history-csv/LICENSE) · [Catalogue](https://github.com/sabre-coder/sabre-coder.github.io/blob/main/PLUGINS.md)
