# Card Table Sounds

Choose original card game sound effects for draws, deals and scores. Export WAV clips or an audio sprite with the required credit.

[Instructions](skills/card-table-sounds/SKILL.md) · [Project demo](https://sabre-coder.github.io/card-table-sounds/) · [Original skill](https://github.com/sabre-coder/card-table-sounds/tree/2e68f31845fa06c5c94a4a0298be40e7d62a3dc5/skills/card-table-sounds)

## Try a local example

Python 3.9 or later. Use a fresh output folder. The code is MIT licensed. The 80 original sound effects are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Keep [the credit](skills/card-table-sounds/assets/CREDITS.txt) and describe modifications.

Run these commands from this plugin folder in a working copy. Read the scripts first.

```sh
cd skills/card-table-sounds
python3 -I -B scripts/pick.py ./new-card-audio draw score --takes 3
```

The new folder contains six WAV files, a machine-readable index and credits. Check the results before including them in a game.

## Try it with an agent

In Claude Code, the following command installs this plugin from the Sabre Tools marketplace. For Codex and local setup, see the [catalogue](https://github.com/sabre-coder/sabre-coder.github.io/blob/main/PLUGINS.md).

```text
/plugin install card-table-sounds --marketplace sabre-coder/sabre-coder.github.io
```

After enabling this plugin, ask it to help with this task.

> Pick three takes each for draw and score in a new project folder. Include the audio credits.

Check the proposed commands and output locations. The package has no startup commands, external account, payment code, hooks or MCP server. It does not start a background process.

[Code licence](skills/card-table-sounds/LICENSE) · [Catalogue](https://github.com/sabre-coder/sabre-coder.github.io/blob/main/PLUGINS.md)
