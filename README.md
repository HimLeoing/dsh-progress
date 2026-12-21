<p align="center">
  <a href="https://awesome-dsh-plugin.com/p/HimLeoing/dsh-progress/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
  <a href="https://www.npmjs.com/package/@himleoing/dsh-progress"><img src="https://img.shields.io/npm/v/%40himleoing%2Fdsh-progress/rc?label=npm&amp;color=C3A251" alt="npm RC version"></a>
  <a href="https://www.npmjs.com/package/@himleoing/dsh-progress"><img src="https://img.shields.io/npm/dm/%40himleoing%2Fdsh-progress?color=C3A251" alt="npm monthly downloads"></a>
  <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/Harness-%E2%89%A50.2.2--rc.1-C3A251" alt="Harness ≥0.2.2-rc.1"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/HimLeoing/dsh-progress?color=C3A251" alt="MIT license"></a>
  <a href="https://github.com/HimLeoing/dsh-progress/stargazers"><img src="https://img.shields.io/github/stars/HimLeoing/dsh-progress?style=flat&amp;color=C3A251" alt="GitHub stars"></a>
</p>

<p align="center"><img src="docs/assets/hero-en.png" width="960" alt="dsh-progress: local and AI modes, overview and task details, shown in four real screenshots"></p>

<p align="center"><a href="#install">Install</a> · <a href="#two-assessment-modes">Assessment modes</a> · <a href="#panel-layout">Panel layout</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="https://github.com/HimLeoing/dsh-progress/releases">Releases</a></p>

**dsh-progress** adds task progress to [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) Web and Desktop. See overall progress, current work, estimated remaining time, and each teammate's progress. Choose local estimation or AI assistance, and open details when needed.

## The turn ended. What is still open?

Enable **Plugins → More → Timeline** for the optional plan view. Turn tracking, checks and estimates work with Timeline off.

The top bar tracks this turn. The plan below it spans turns and uses the relative weights within each group. Here, one of three leaf tasks is complete. Partial work brings the plan to **60%**, with desktop validation still blocked.

**Check results are tracked separately.** A successful retry clears the matching failure. Changes made during or after a check require another run. Unresolved checks pause the ETA. Open details to filter blocked or paused work, or jump to the native timeline.

**Parallel work.** Five or more workers start in a compact list. Select a row for details or switch to cards for progress rings. Even when the board still says 0/8, each worker has an independent estimate and current action.

![Harness 0.3.0-rc.4](docs/assets/harness-030.png)

Captured in an isolated Web session with sample events and no model calls.

## Two assessment modes

<table>
<tr><th width="50%">Local estimation</th><th width="50%">AI assistance</th></tr>
<tr><td align="center"><img src="docs/assets/panel-dark.png" width="360" alt="A real task with AI assistance off"></td><td align="center"><img src="docs/assets/ai-assistance.png" width="360" alt="A real task with AI assistance on"><br><sub>Assessment usage and trend after completion</sub><br><img src="docs/assets/ai-diagnostics.png" width="360" alt="Actual probe costs and progress trend"></td></tr>
<tr><td>Estimates informed by execution evidence, task stages, and checklist weights. Works without prior history.</td><td>Model assessments at execution boundaries, informed by checklist weights and teammate progress.</td></tr>
<tr><td>No additional model requests. Approximate percentages and remaining time shown in minutes.</td><td>Approximate percentages, remaining time counting in seconds, and combined lead/teammate probe cost estimates.</td></tr>
</table>

Both modes support checklists, independent teammate progress, and switching during a run. AI assistance is off by default and can incur provider charges when enabled. Percentages and remaining time are estimates; rework can reduce progress. All product images below come from real task execution.

## Panel layout

<p align="center"><img src="docs/assets/annotated-panel-en.png" width="900" alt="A real product screenshot annotated with overall progress, current work, main bar, recent operation and elapsed time, teammates, AI switch, and task details"></p>

## Task details and developer mode

<table>
<tr><th width="50%">Task details</th><th width="50%">Developer mode</th></tr>
<tr><td align="center" valign="top"><a href="docs/assets/task-details.png"><img src="docs/assets/task-details.png" width="340" alt="Real read-only verification: checklist, probe usage, estimated cost, and progress trend"></a></td><td align="center" valign="top"><a href="docs/assets/developer-mode.png"><img src="docs/assets/developer-mode.png" width="340" alt="Developer panel from the same run: assessment cadence, scope, and fixed-height scrollable logs"></a></td></tr>
<tr><td>Open the checklist, progress trend, and probe usage together. Cost estimates are built in.</td><td>Record call times and full inputs and outputs while enabled. Logs stay on your machine and can be viewed or downloaded.</td></tr>
</table>

Both screenshots come from one real verification run: three checklist items, 97 passing tests, and five assessments. Click an image for its original size. Developer mode is off by default.

## From start to finish

<table><tr><th>Start</th><th>In progress</th><th>Complete</th></tr><tr><td><img src="docs/assets/turn-start.png" width="240" alt="A real task starting"></td><td><img src="docs/assets/turn-mid.png" width="240" alt="A real task in progress"></td><td><img src="docs/assets/turn-complete.png" width="240" alt="A real task completed"></td></tr></table>

<details><summary>Dark and light appearances</summary>

<table><tr><th>Dark</th><th>Light</th></tr><tr><td><img src="docs/assets/panel-dark.png" width="360" alt="Dark panel"></td><td><img src="docs/assets/panel-light.png" width="360" alt="Light panel"></td></tr></table>

</details>

## How it works

<p align="center"><img src="docs/assets/how-it-works-en.png" width="900" alt="Execution evidence, local and AI assessment, main task and teammate progress data flow"></p>

## Install

**0.2.0-rc1** was tested on Harness **0.3.0-rc.4 Web**. This host requires Node.js `^24.22.3 || >=26.13.1`. The plugin retains its Harness >=0.2.2-rc.1 minimum.

Install this candidate from GitHub or download the [archive](https://github.com/HimLeoing/dsh-progress/releases/download/v0.2.0-rc1/dsh-progress-0.2.0-rc1.tgz).

```sh
dsh plugin --profile web add "github:HimLeoing/dsh-progress#v0.2.0-rc1"
```

Enable the plugin, restart Harness and reload the page. Eligible legacy data is copied only when destination files are absent. The originals remain intact. The npm badge tracks the separate npm channel.

Normal mode checks newer RC releases. Developer mode also checks newer Alpha releases. A circular update button appears beside the version in task details when an eligible release is available.

## Learn more

[Usage and estimation guide](docs/guide.en.md) · [Changelog](CHANGELOG.md) · [Report an issue](https://github.com/HimLeoing/dsh-progress/issues) · [Contribute](CONTRIBUTING.md)

Task details include checklists, trends, and built-in probe pricing. Developer mode adds observations and logs. Only authoritative successful completion establishes 100%. The minimum host range permits later versions; future breaking APIs can still require adaptation.

## Project activity

<table><tr><th width="50%">npm cumulative downloads</th><th width="50%">Star observations</th></tr><tr><td><img src="docs/assets/npm-downloads.svg?v=6853c8cdcef6" width="420" alt="Cumulative npm downloads for @himleoing/dsh-progress by UTC date"></td><td><img src="docs/assets/stars.svg?v=74819b534a13" width="420" alt="Current stars and history sampling status"></td></tr></table>

Checked every 15 minutes; charts update when public API data changes. GitHub Actions scheduling and image caching can add a delay. The npm chart shows cumulative downloads of all versions of `@himleoing/dsh-progress` since publication: UTC date on the x-axis and total downloads on the y-axis. npm publishes statistics with a delay; the chart labels the data cutoff separately from its refresh date. Star history starts with the first observation; earlier values are not reconstructed.

[MIT license](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
