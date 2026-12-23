<p align="center">
  <a href="https://awesome-dsh-plugin.com/p/HimLeoing/dsh-progress/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
  <a href="https://github.com/HimLeoing/dsh-progress/releases"><img src="https://img.shields.io/github/v/release/HimLeoing/dsh-progress?include_prereleases&amp;label=GitHub&amp;color=C3A251" alt="GitHub Release"></a>
  <a href="https://www.npmjs.com/package/@himleoing/dsh-progress"><img src="https://img.shields.io/npm/v/%40himleoing%2Fdsh-progress/rc?label=npm&amp;color=C3A251" alt="npm RC version"></a>
  <a href="https://www.npmjs.com/package/@himleoing/dsh-progress"><img src="https://img.shields.io/npm/dm/%40himleoing%2Fdsh-progress?color=C3A251" alt="npm monthly downloads"></a>
  <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/Harness-0.3.0--rc.4-C3A251" alt="Harness 0.3.0-rc.4"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/HimLeoing/dsh-progress?color=C3A251" alt="MIT license"></a>
  <a href="https://github.com/HimLeoing/dsh-progress/stargazers"><img src="https://img.shields.io/github/stars/HimLeoing/dsh-progress?style=flat&amp;color=C3A251" alt="GitHub stars"></a>
</p>

<p align="center"><img src="docs/assets/hero-zh.png" width="960" alt="dsh-progress：本地估算与 AI 辅助的主界面和任务详情四宫格"></p>

<p align="center"><a href="#安装">安装</a> · <a href="#两种评估方式">两种评估方式</a> · <a href="#界面结构">界面结构</a> · <a href="README.md">English</a> · <span>简体中文</span> · <a href="https://github.com/HimLeoing/dsh-progress/releases">发布记录</a></p>

**dsh-progress** 为 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) Web 和 Desktop 提供可拖动的进度面板。主任务进行到哪一步、子代理在忙什么、最近一次检查有没有通过，都能在面板里看到。

## 两种评估方式

<table>
<tr><th width="50%">本地估算</th><th width="50%">AI 辅助</th></tr>
<tr><td align="center" valign="top"><a href="docs/assets/panel-dark.png"><img src="docs/assets/panel-dark.png" width="350" alt="销售日报的主任务与子代理"></a></td><td align="center" valign="top"><a href="docs/assets/ai-assistance.png"><img src="docs/assets/ai-assistance.png" width="350" alt="开启 AI 辅助的任务面板"></a><br><br><img src="docs/assets/ai-diagnostics.png" width="340" alt="本轮完成时的评估用量和进度曲线"></td></tr>
<tr><td>默认开启。根据操作记录、清单权重和子代理状态估算进度，无需额外模型请求。</td><td>按需开启。结合模型评估更新进度和剩余时间，详情中可查探针用量与估算费用。</td></tr>
</table>

运行中可随时切换。AI 辅助默认关闭，开启后可能产生模型调用费用。两种模式的估算都可能随返工回退，只有宿主确认本轮成功结束才显示 100%。

## 界面结构

<p align="center"><img src="docs/assets/annotated-panel-zh.png" width="900" alt="本轮进度、当前操作、计划参考、子代理、AI 辅助和详情入口"></p>

## 从开始到完成

在 DSH 里生成一份咖啡店销售日报。两位子代理并行实现分类汇总和数据校验，主代理运行测试并核对日报。

<table><tr><th>开始</th><th>进行中</th><th>完成</th></tr><tr><td><img src="docs/assets/turn-start.png" width="240" alt="真实任务开始"></td><td><img src="docs/assets/turn-mid.png" width="240" alt="真实任务进行中"></td><td><img src="docs/assets/turn-complete.png" width="240" alt="真实任务完成"></td></tr></table>

第一轮测试后又写入了日报，面板提示待复核。第二轮补充重复类别测试并重新验收，5 项测试全部通过。

<details><summary>深浅色对比</summary>

<table><tr><th>深色</th><th>浅色</th></tr><tr><td><img src="docs/assets/turn-complete.png" width="360" alt="深色面板"></td><td><img src="docs/assets/panel-light.png" width="360" alt="浅色面板"></td></tr></table>

</details>

## 并行操作

<img align="right" width="310" src="docs/assets/parallel.png" alt="1 条前台操作和 7 条后台校验同时运行">

这轮销售日报复核同时运行了七条后台校验。前台等待结果时，八条操作都在同一个面板里。

- **看进展**　每行显示操作、状态和用时。有可测进度时显示百分比。
- **看细节**　点击「展开描述」查看长任务名和计数，点击「并行操作」收起列表。点击最近操作可查看结果和耗时。
- **找待办**　五项及以上的清单同时包含已完成和未完成项时，点「只看未完成」即可聚焦剩余工作。

<br clear="right">

## 计划与执行记录

在「插件 → 更多 → 时间线」开启时间线后，点击「计划参考」查看跨轮任务树。面板上方显示本轮执行进度，下方按工作量汇总计划进度。两者分别计算，完成一轮对话后仍能继续跟踪未完成的计划。

<p align="center"><a href="docs/assets/harness-030.png"><img src="docs/assets/harness-030.png" width="390" alt="咖啡店销售日报的任务树和执行记录"></a></p>

- **检查结果**　测试失败或代码改动后待复核时，面板暂停估时。重新运行相应检查后，结果随之更新。
- **多代理协作**　主任务和分工分别估算。五位及以上子代理默认以紧凑列表显示，点击可看详情，随时可切回卡片。

## 任务详情与开发者模式

<table>
<tr><th width="50%">任务详情</th><th width="50%">开发者模式</th></tr>
<tr><td align="center" valign="top"><a href="docs/assets/task-details.png"><img src="docs/assets/task-details.png" width="350" alt="任务详情"></a></td><td align="center" valign="top"><a href="docs/assets/developer-mode.png"><img src="docs/assets/developer-mode.png" width="350" alt="开发者模式"></a></td></tr>
<tr><td>查看任务清单、进度变化和本轮探针费用。</td><td>查看最近的评估，调整评估节奏和辅助范围。</td></tr>
</table>

开发者模式默认关闭。开启后，本地日志可能包含对话和文件片段。费用仅统计进度评估，不含执行任务本身的费用。

## 如何工作

<p align="center"><img src="docs/assets/how-it-works-zh.png" width="900" alt="执行证据、本地与AI评估、主任务及队友进度之间的数据关系"></p>

## 安装

**0.2.0-rc2** 已在 Harness **0.3.0-rc.4 Web** 验证。该宿主要求 Node.js `^24.22.3 || >=26.13.1`。插件保留对 Harness >=0.2.2-rc.1 的兼容声明。

从 GitHub 安装本次候选版，或下载 [安装包](https://github.com/HimLeoing/dsh-progress/releases/download/v0.2.0-rc2/dsh-progress-0.2.0-rc2.tgz)。

```sh
dsh plugin --profile web add "github:HimLeoing/dsh-progress#v0.2.0-rc2"
```

启用插件、重启 Harness 并刷新页面。旧版数据只在目标文件不存在时迁移，原文件保留。上方 npm 徽章独立显示 npm 渠道的版本。

普通模式检查更新的 RC；开发者模式同时检查更新的 Alpha。符合条件的新版本出现时，任务详情底部版本号旁显示圆形更新按钮。

## 更多说明

[使用与估算说明](docs/guide.zh-CN.md) · [更新记录](CHANGELOG.md) · [反馈问题](https://github.com/HimLeoing/dsh-progress/issues) · [参与贡献](CONTRIBUTING.md)

任务详情提供清单、趋势和内置探针计价；开发者模式提供评估观察与日志。只有宿主确认成功完成才显示 100%。最低宿主版本范围允许后续版本安装，未来若有破坏性接口变更仍可能需要适配。

## 项目统计

<table><tr><th width="50%">npm 累计下载量</th><th width="50%">Star 记录</th></tr><tr><td><img src="docs/assets/npm-downloads-zh.svg?v=15fc691d13cb" width="420" alt="按 UTC 日期展示 @himleoing/dsh-progress 的累计 npm 下载量"></td><td><img src="docs/assets/stars-zh.svg?v=925b3151be5e" width="420" alt="当前 Star 数与历史采样状态"></td></tr></table>

每 15 分钟检查公开 API，有变化时更新图表；GitHub Actions 排队和图片缓存仍可能带来延迟。npm 图统计 `@himleoing/dsh-progress` 自发布以来所有版本的累计下载量：横轴为 UTC 日期，纵轴为累计下载次数。npm 统计发布存在延迟，因此图中分别标注数据截止日和图表刷新日；Star 从首次采样起记录，不补造过去的曲线。

[MIT 许可证](LICENSE) · [第三方许可说明](THIRD_PARTY_NOTICES.md)
