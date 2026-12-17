# Release Check

Compare GitHub release counters and subtract your own tests. Check whether a complete pass over all files could explain the remaining requests.

[Instructions](skills/release-check/SKILL.md) · [Project demo](https://sabre-coder.github.io/buck/) · [Original skill](https://github.com/sabre-coder/buck/tree/05298f6df439e3600bc7ccf87eb94971b7777c80/skills/release-check)

## Try a local example

Node.js 22 or later. Run the example offline. Live lookups require a public repository or release and send a single anonymous request to the GitHub API. A saved snapshot is enough for a local comparison.

Run these commands from this plugin folder in a working copy. Read the scripts first.

```sh
cd skills/release-check
node scripts/check.mjs --demo --json
```

The three files have one extra request each. One complete pass could account for all three. This cannot identify a person, a bot or a sale.

## Try it with an agent

In Claude Code, the following command installs this plugin from the Sabre Tools marketplace. For Codex and local setup, see the [catalogue](https://github.com/sabre-coder/sabre-coder.github.io/blob/main/PLUGINS.md).

```text
/plugin install release-check --marketplace sabre-coder/sabre-coder.github.io
```

After enabling this plugin, ask it to help with this task.

> Compare the built-in Release Check snapshots and explain how much a scanner could account for.

Check the proposed commands and output locations. The package has no startup commands, external account, payment code, hooks or MCP server. It does not start a background process.

[Code licence](skills/release-check/LICENSE) · [Catalogue](https://github.com/sabre-coder/sabre-coder.github.io/blob/main/PLUGINS.md)
