# Sabre Tools

[Open the tool directory](https://sabre-coder.github.io/) or see the
[machine-readable index](docs/tools.json). Fifteen free browser demos
cover card game sound effects, [a daily card puzzle](https://sabre-coder.github.io/dollar-press/), [Godot sound variations](https://sabre-coder.github.io/card-table-sounds/godot/),
[grocery savings after travel](https://sabre-coder.github.io/second-stop/), EV memberships,
[kerbside charging costs](https://sabre-coder.github.io/ev-pass-check/kerbside/),
[wallet history exports](https://sabre-coder.github.io/bitcoin-statement-kit/#units),
[Sats Progress badges](https://sabre-coder.github.io/sats-progress/),
[a reading recap](https://sabre-coder.github.io/reading-shelf/),
[illustrated sleep calendars](https://sabre-coder.github.io/ink-calendar/),
[printable QR signs](https://sabre-coder.github.io/qr-sign/),
[sports schedules in local time](https://sabre-coder.github.io/fixture-sheet/),
[folding signs for musicians](https://sabre-coder.github.io/gig-sign/),
[e-ink icons](https://sabre-coder.github.io/ink-icons/)
and [GitHub release download counts](https://sabre-coder.github.io/buck/).

## Find a tool or follow releases

Jump to [schedules and signs](https://sabre-coder.github.io/#print),
[reading and e-ink](https://sabre-coder.github.io/#reading),
[payments and prices](https://sabre-coder.github.io/#costs)
or [developer tools](https://sabre-coder.github.io/#developer).

Subscribe to the [Atom feed](https://sabre-coder.github.io/feed.xml) in a feed reader.
It covers the free tools on this site. Each tool has one stable URL. Its update
time reflects a change to the published content. The [sitemap](docs/sitemap.xml)
includes the homepage, and [robots.txt](docs/robots.txt) points to both files.
The short hexadecimal text file at the site root is a public [IndexNow
verification file](https://www.indexnow.org/documentation). It lets participating
search engines check a notice about this site. It grants no account access.

## Plugins for Codex and Claude Code

[Try three agent plugins](PLUGINS.md) for reviewing GitHub release counts,
summarising wallet CSVs and picking card game audio. See the
[Codex catalogue](.agents/plugins/marketplace.json) and
[Claude Code catalogue](.claude-plugin/marketplace.json).
Each plugin includes an [Agent Plugins](https://agent-plugins.org/) manifest
and the same local scripts as the standalone skill archives. The scripts
have MIT licences. Card Table audio requires [CC BY 4.0 credit](plugins/card-table-sounds/skills/card-table-sounds/assets/CREDITS.txt).

## Offline Orca panels

[Dollar Press](https://github.com/sabre-coder/dollar-press) is a five-round print shop puzzle.
Choose three orders and see how sharing setup costs changes the result. Its
[web version](https://sabre-coder.github.io/dollar-press/) adds optional Card Table sounds.
[Release Downloads](https://github.com/sabre-coder/release-downloads) compares GitHub release
snapshots and exports a Markdown report. Both offline panels are free, have no worker
and request no host permissions.

## Browser tools

The index is static HTML, CSS and JavaScript. No build step, tracking
scripts or third-party packages. Audio loads on request from the separate
[Card Table project](https://github.com/sabre-coder/card-table-sounds)
under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The
waveforms use the first take of each cue. Audio and other linked files
keep their project licences. Code for this directory uses the
[MIT licence](LICENSE). The separate [Bookplate calendar](docs/ink-calendar/)
including its code and drawings is excluded and has its own
[personal-use terms](docs/ink-calendar/TERMS.md). [Counter Card](docs/qr-sign/)
has [separate terms for free personal and business signs](docs/qr-sign/TERMS.md).
[Gig Sign](docs/gig-sign/) folds into a table tent, with its own
[terms for one QR image on both sides](docs/gig-sign/TERMS.md).
Both editors lay out your images without uploading them.
[Fixture Sheet](docs/fixture-sheet/) converts pasted match times to a printable
schedule under [separate one-city terms](docs/fixture-sheet/TERMS.md).
The [reading recap](docs/reading-shelf/) has its own
[personal-use and sharing terms](docs/reading-shelf/TERMS.md).

[Sats Progress](docs/sats-progress/) makes an SVG or PNG with a Bitcoin goal
percentage and optional totals. It takes a manual amount or a fictional log.
[The MIT source](https://github.com/sabre-coder/bitcoin-receipt-log/tree/main/progress)
also builds an offline version that reads a local Markdown receipt log.

The charging example divides the pass fee by a constant discount in the same
units. It rounds up to a hundredth of a kWh. The full calculator supports
different prices at each stop. The CSV guide and examples are fictional.
The icon gallery previews all 131 drawings from the [Lamp & Leaf icon
pack](https://github.com/sabre-coder/lamp-and-leaf/releases/tag/v1.0.0).
Each individual SVG includes its own MIT notice. Projects were created
with AI assistance.

The public site is served from `docs/`. Its [sitemap](docs/sitemap.xml)
lists the directory and thirteen linked demo pages. The directory includes
five more projects on GitHub, including the offline
[Commit Letter editor](https://github.com/sabre-coder/commit-letter). No indexing or search ranking is guaranteed.

## Agent skills

[Read the discovery index](https://sabre-coder.github.io/.well-known/agent-skills/index.json).
Clients that support the [0.2.0 discovery proposal](https://github.com/cloudflare/agent-skills-discovery-rfc)
can find four independent ZIP archives here. No sign-in is needed.

| Skill and source | Local example | Terms |
| --- | --- | --- |
| [Card Table Sounds](https://github.com/sabre-coder/card-table-sounds/tree/main/skills/card-table-sounds) | Select WAVs or a timed sprite for a game using Python 3.9+ | MIT code and CC BY 4.0 audio |
| [Split Shop](https://github.com/sabre-coder/buck-split-shop/tree/main/skills/split-shop) | Minimise whole pack and travel costs with Node.js 22+ | Examples and one household trip free, licensed for further use |
| [Wallet History CSV](https://github.com/sabre-coder/bitcoin-statement-kit/tree/main/skills/wallet-history-csv) | Summarise fictional Electrum or Sparrow exports with Node.js 22+ | MIT |
| [Release Check](https://github.com/sabre-coder/buck/tree/main/skills/release-check) | Explain a three-file download pattern offline with Node.js 22+. Public lookups are optional. | MIT |

The first three ZIPs come from the projects' GitHub releases. The
[Release Check skill](https://sabre-coder.github.io/.well-known/agent-skills/release-check-v1.0.0.zip)
is here as a standalone copy for clients that expect a root SKILL.md.
The [Gemini CLI and Herdr edition](https://github.com/sabre-coder/buck/releases/tag/v1.0.0)
includes the extra manifests those hosts need. For a manual
check, choose its archive from the JSON, compare its SHA-256 with the
`digest` there and extract it into a fresh directory named for that skill.
The sources include `SKILL.md` and the scripts. Review them before deciding
whether to run anything. Each example runs offline. Always keep private
records on your own device. There is no need for a payment or a wallet
connection to try any example.
