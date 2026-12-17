# Sabre Tools for coding agents

A release audit, a wallet CSV summary and a set of game sounds. Each plugin
contains one skill with a working example. You can try the scripts on your
machine before you decide whether to use a plugin.

| Plugin | Example result | Requirements |
| --- | --- | --- |
| <img width="40" alt="" src="plugins/release-check/assets/icon.png"> [Release Check](plugins/release-check/) | Explain three extra file requests with a single possible scan | Node.js 22+ |
| <img width="40" alt="" src="plugins/wallet-history-csv/assets/icon.png"> [Wallet History CSV](plugins/wallet-history-csv/) | Find the 101,300 incoming sats in a fictional month | Node.js 22+ |
| <img width="40" alt="" src="plugins/card-table-sounds/assets/icon.png"> [Card Table Sounds](plugins/card-table-sounds/) | Pick six effects for drawing and scoring, with credits | Python 3.9+ |

## Before you add anything

Inspect the plugin and run its example in a working copy if you like. Each
folder includes a [portable manifest](https://agent-plugins.org/specification),
a Codex compatibility file, a Claude Code manifest and a self-contained
`skills/` directory. There are no hooks, background services or MCP servers.
You choose which plugin to install.

The bundled examples run offline. Installation from GitHub requires network
access, and your agent host may process prompts, files and tool output. Use
the fictional examples in a chat. For sensitive work, run the scripts
yourself in a private local folder. Never give an agent private keys,
wallet files or recovery words.

## Codex

The [catalogue](.agents/plugins/marketplace.json) uses local paths inside
this repository. With a compatible [Codex client](https://developers.openai.com/plugins/build/plugins),
add this source, then check the available plugins.

```sh
codex plugin marketplace add sabre-coder/sabre-coder.github.io
codex plugin list --marketplace sabre-tools --available --json
```

To install only Release Check in the CLI, use the command below. You can
substitute `wallet-history-csv` or `card-table-sounds` for `release-check`.

```sh
codex plugin add release-check@sabre-tools
```

## Claude Code

The [Claude Code catalogue](.claude-plugin/marketplace.json) points to the
same three folders. You can [add the source](https://code.claude.com/docs/en/discover-plugins)
and review the available entries.

```sh
claude plugin marketplace add sabre-coder/sabre-coder.github.io
```

Or choose a plugin directly. For example, in a compatible Claude Code session
the following command installs only Card Table Sounds.

```text
/plugin install card-table-sounds --marketplace sabre-coder/sabre-coder.github.io
```

## What to try

- **Release Check** · “Use the built-in snapshots. Which requests could be
  explained by a complete scan?” A live public lookup sends the selected
  project or release to the GitHub API. No token is needed.
- **Wallet History CSV** · “Use only the bundled Sparrow example. How many
  incoming entries fell in March 2026?” The script does not query a blockchain,
  connect to a wallet or classify income.
- **Card Table Sounds** · “Put three takes each of draw and score in a new
  folder, with credits.” It creates a folder and verifies the audio it copies.

## Scope and licences

The three scripts and their instructions are MIT licensed. The audio in
Card Table Sounds is separately licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
Retain [the attribution](plugins/card-table-sounds/skills/card-table-sounds/assets/CREDITS.txt)
and note changes. No purchase is required for these examples. The three
plugin folders contain the same skill files as the [standalone archives](README.md#agent-skills).
Split Shop has separate terms and is available only as a standalone skill here.

We checked the local catalogue with Codex CLI 0.163.0, validated the
manifests using Claude Code 2.1.316 and tested each script directly. We
have not tested full installation or a live agent session. This is an
independent, self-hosted catalogue. It carries no vendor endorsement.
