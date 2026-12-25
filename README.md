<p align="center">
  <a href="https://awesome-dsh-plugin.com/p/HimLeoing/dsh-progress/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
  <a href="https://github.com/HimLeoing/dsh-progress/releases"><img src="https://img.shields.io/github/v/release/HimLeoing/dsh-progress?include_prereleases&amp;label=GitHub&amp;color=C3A251" alt="GitHub Release"></a>
  <a href="https://www.npmjs.com/package/@himleoing/dsh-progress"><img src="https://img.shields.io/npm/v/%40himleoing%2Fdsh-progress/rc?label=npm&amp;color=C3A251" alt="npm RC version"></a>
  <a href="https://www.npmjs.com/package/@himleoing/dsh-progress"><img src="https://img.shields.io/npm/dm/%40himleoing%2Fdsh-progress?color=C3A251" alt="npm monthly downloads"></a>
  <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/Harness-0.3.0--rc.4-C3A251" alt="Harness 0.3.0-rc.4"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/HimLeoing/dsh-progress?color=C3A251" alt="MIT license"></a>
  <a href="https://github.com/HimLeoing/dsh-progress/stargazers"><img src="https://img.shields.io/github/stars/HimLeoing/dsh-progress?style=flat&amp;color=C3A251" alt="GitHub stars"></a>
</p>

<p align="center"><img src="docs/assets/hero-en.png" width="960" alt="dsh-progress: local and AI modes, overview and task details, shown in four real screenshots"></p>

<p align="center"><a href="#install">Install</a> · <a href="#two-assessment-modes">Assessment modes</a> · <a href="#panel-layout">Panel layout</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="https://github.com/HimLeoing/dsh-progress/releases">Releases</a></p>

**dsh-progress** is a draggable panel for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) Web and Desktop. Follow the current step, see what each subagent is doing, and check the latest test result.

## Two assessment modes

<table>
<tr><th width="50%">Local estimation</th><th width="50%">AI assistance</th></tr>
<tr><td align="center" valign="top"><a href="docs/assets/panel-dark.png"><img src="docs/assets/panel-dark.png" width="350" alt="Sales report and subagents"></a></td><td align="center" valign="top"><a href="docs/assets/ai-assistance.png"><img src="docs/assets/ai-assistance.png" width="350" alt="Task with AI assistance enabled"></a><br><br><img src="docs/assets/ai-diagnostics.png" width="340" alt="Probe usage and trend at completion"></td></tr>
<tr><td>Uses operations, checklist weights and subagent activity by default. No extra model calls.</td><td>Enable model assessments to refine progress and time estimates. Details show probe usage and estimated cost.</td></tr>
</table>

Switch modes during a run. AI assistance is off by default and may incur provider charges. Both estimates can drop after rework. Only a successful finish reported by Harness marks the turn 100% complete.

## Panel layout

<p align="center"><img src="docs/assets/annotated-panel-en.png" width="900" alt="Turn progress, current operation, plan, subagents, AI switch and details"></p>

## From start to finish

A coffee shop sales report in DSH. Two subagents implement category totals and checks in parallel. The lead runs the tests and verifies the report.

<table><tr><th>Start</th><th>In progress</th><th>Complete</th></tr><tr><td><img src="docs/assets/turn-start.png" width="240" alt="A real task starting"></td><td><img src="docs/assets/turn-mid.png" width="240" alt="A real task in progress"></td><td><img src="docs/assets/turn-complete.png" width="240" alt="A real task completed"></td></tr></table>

The report was written after the first test run, so the panel flagged a recheck. The next turn added a repeated-category test and passed all five tests.

<details><summary>Dark and light appearances</summary>

<table><tr><th>Dark</th><th>Light</th></tr><tr><td><img src="docs/assets/turn-complete.png" width="360" alt="Dark panel"></td><td><img src="docs/assets/panel-light.png" width="360" alt="Light panel"></td></tr></table>

</details>

## Parallel operations

<img align="right" width="310" src="docs/assets/parallel.png" alt="Seven background checks and one foreground operation">

Seven checks run in the background while the lead waits for results. All eight operations appear in one panel.

- **Track work** by status and elapsed time. A percentage appears when progress can be measured or estimated.
- **Inspect details** with **Full labels**. Select the heading to collapse the list or the last action to see its outcome and duration.
- **Find open tasks** with **Unfinished only** on checklists of five or more items that include both finished and unfinished work.

<br clear="right">

## Plan and activity

Enable **Plugins → More → Timeline** and select the plan in the panel to see tasks across turns. The top bar follows the current turn. The plan weighs work across tasks and can stay open after a turn finishes.

<p align="center"><a href="docs/assets/harness-030.png"><img src="docs/assets/harness-030.png" width="390" alt="Sales report task tree and activity"></a></p>

- **Checks** pause the ETA after a failure or a change that needs verification. Rerun the affected check to update its status.
- **Subagents** have individual estimates. Groups of five or more start in a compact list. Select a row for details or switch back to cards.

## Task details and developer mode

<table>
<tr><th width="50%">Task details</th><th width="50%">Developer mode</th></tr>
<tr><td align="center" valign="top"><a href="docs/assets/task-details.png"><img src="docs/assets/task-details.png" width="350" alt="Task details"></a></td><td align="center" valign="top"><a href="docs/assets/developer-mode.png"><img src="docs/assets/developer-mode.png" width="350" alt="Developer mode"></a></td></tr>
<tr><td>Review tasks, progress history and estimated probe costs.</td><td>Inspect recent assessments and adjust frequency and scope.</td></tr>
</table>

Developer mode is off by default. Local logs may contain conversation and file excerpts when enabled. Costs cover progress probes only and exclude the task itself.

## How it works

<p align="center"><img src="docs/assets/how-it-works-en.png" width="900" alt="Execution evidence, local and AI assessment, main task and teammate progress data flow"></p>

## Install

**0.2.0-rc2** was tested on Harness **0.3.0-rc.4 Web**. This host requires Node.js `^24.22.3 || >=26.13.1`. The plugin retains its Harness >=0.2.2-rc.1 minimum.

Install this candidate from GitHub or download the [archive](https://github.com/HimLeoing/dsh-progress/releases/download/v0.2.0-rc2/dsh-progress-0.2.0-rc2.tgz).

```sh
dsh plugin --profile web add "github:HimLeoing/dsh-progress#v0.2.0-rc2"
```

Enable the plugin, restart Harness and reload the page. Eligible legacy data is copied only when destination files are absent. The originals remain intact. The npm badge tracks the separate npm channel.

Normal mode checks newer RC releases. Developer mode also checks newer Alpha releases. A circular update button appears beside the version in task details when an eligible release is available.

## Learn more

[Usage and estimation guide](docs/guide.en.md) · [Changelog](CHANGELOG.md) · [Report an issue](https://github.com/HimLeoing/dsh-progress/issues) · [Contribute](CONTRIBUTING.md)

Task details include checklists, trends, and built-in probe pricing. Developer mode adds observations and logs. Only authoritative successful completion establishes 100%. The minimum host range permits later versions; future breaking APIs can still require adaptation.

## Project activity

<table><tr><th width="50%">npm cumulative downloads</th><th width="50%">Star observations</th></tr><tr><td><img src="docs/assets/npm-downloads.svg?v=d99a9cffabce" width="420" alt="Cumulative npm downloads for @himleoing/dsh-progress by UTC date"></td><td><img src="docs/assets/stars.svg?v=a71ba00d013c" width="420" alt="Current stars and history sampling status"></td></tr></table>

Checked every 15 minutes; charts update when public API data changes. GitHub Actions scheduling and image caching can add a delay. The npm chart shows cumulative downloads of all versions of `@himleoing/dsh-progress` since publication: UTC date on the x-axis and total downloads on the y-axis. npm publishes statistics with a delay; the chart labels the data cutoff separately from its refresh date. Star history starts with the first observation; earlier values are not reconstructed.

[MIT license](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
