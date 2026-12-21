<p align="center">
  <a href="https://awesome-dsh-plugin.com/p/HimLeoing/dsh-progress/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
  <a href="https://www.npmjs.com/package/@himleoing/dsh-progress"><img src="https://img.shields.io/npm/v/%40himleoing%2Fdsh-progress/rc?label=npm&amp;color=C3A251" alt="npm RC version"></a>
  <a href="https://www.npmjs.com/package/@himleoing/dsh-progress"><img src="https://img.shields.io/npm/dm/%40himleoing%2Fdsh-progress?color=C3A251" alt="npm monthly downloads"></a>
  <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/Harness-%E2%89%A50.2.2--rc.1-C3A251" alt="Harness ≥0.2.2-rc.1"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/HimLeoing/dsh-progress?color=C3A251" alt="MIT license"></a>
  <a href="https://github.com/HimLeoing/dsh-progress/stargazers"><img src="https://img.shields.io/github/stars/HimLeoing/dsh-progress?style=flat&amp;color=C3A251" alt="GitHub stars"></a>
</p>

<p align="center"><img src="docs/assets/hero-zh.png" width="960" alt="dsh-progress：本地估算与 AI 辅助的主界面和任务详情四宫格"></p>

<p align="center"><a href="#安装">安装</a> · <a href="#两种评估方式">两种评估方式</a> · <a href="#界面结构">界面结构</a> · <a href="README.md">English</a> · <span>简体中文</span> · <a href="https://github.com/HimLeoing/dsh-progress/releases">发布记录</a></p>

**dsh-progress** 是 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) Web 端与 Desktop 端任务进度插件。查看总体进度、当前工作、剩余时间和每位队友的进展；选择本地估算或 AI 辅助，按需要展开细节。

## 本轮结束，项目还有多少没做？

如需查看计划，在「插件 → 更多 → 时间线」中开启宿主的实验功能。关闭时仍能查看本轮执行记录、检查结果与估算。

上方显示本轮执行情况。下方的「计划参考」读取 Harness 的跨轮任务树，按各组内的工作量权重计算。图中本轮已结束，计划完成了 3 个末级任务中的 1 个，加上正在进行的工作，加权进度为 **60%**。桌面端验收仍有阻塞。

**检查结果单独追踪。** 修改后再跑测试，面板会更新复测记录。如果测试期间又有改动，旧结果会标为待复核。失败或待复核时暂停倒计时。打开详情可筛选阻塞与暂停项，也可直接跳转到原生时间线。

**多代理协作。** 5 位及以上子代理默认显示为紧凑列表，点击某一行可查看详情，点击「切换卡片」可恢复环形进度。清单仍显示 0/8 时，也能看到各自的估算与当前操作。

![Harness 0.3.0-rc.4](docs/assets/harness-030.png)

隔离 Web 会话实拍，使用示例事件，未调用模型。

## 两种评估方式

<table>
<tr><th width="50%">本地估算</th><th width="50%">AI 辅助</th></tr>
<tr><td align="center"><img src="docs/assets/panel-dark.png" width="360" alt="关闭 AI 辅助的真实运行截图"></td><td align="center"><img src="docs/assets/ai-assistance.png" width="360" alt="开启 AI 辅助的真实运行截图"><br><sub>评估用量与趋势（完成后）</sub><br><img src="docs/assets/ai-diagnostics.png" width="360" alt="真实探针费用与进度趋势"></td></tr>
<tr><td>依据执行证据、任务阶段与清单权重估算；没有历史记录也能使用。</td><td>按执行节点使用模型评估，结合清单权重与队友进展更新估算。</td></tr>
<tr><td>不发送额外模型请求；展示估算百分比与按分钟显示的剩余时间。</td><td>显示估算百分比、按秒变化的剩余时间，并汇总主代理与队友的探针费用。</td></tr>
</table>

两种模式都支持任务清单、独立队友进度和运行中切换。AI 辅助默认关闭，开启后可能产生提供方费用；百分比与剩余时间都属于估计，实际返工可以回退。以下图片均来自真实任务运行。

## 界面结构

<p align="center"><img src="docs/assets/annotated-panel-zh.png" width="900" alt="真实界面截图与七处引线标注：总体进度、当前工作、主进度条、最近操作与用时、队友进度、AI辅助和任务详情"></p>

## 任务详情与开发者模式

<table>
<tr><th width="50%">任务详情</th><th width="50%">开发者模式</th></tr>
<tr><td align="center" valign="top"><a href="docs/assets/task-details.png"><img src="docs/assets/task-details.png" width="340" alt="真实只读复核任务：清单、探针用量、费用与进度趋势"></a></td><td align="center" valign="top"><a href="docs/assets/developer-mode.png"><img src="docs/assets/developer-mode.png" width="340" alt="同一真实任务的开发者面板：评估节奏、辅助范围与固定高度的可滚动日志"></a></td></tr>
<tr><td>一次展开查看清单、进度曲线和探针用量；费用统计已内置。</td><td>开启后记录调用时间、完整输入与输出；日志只保存在本机，可查看或下载。</td></tr>
</table>

这两张截图来自同一轮实际复核：三项清单、97 项测试通过、5 次评估。点击图片可查看原尺寸；开发者模式默认关闭。

## 从开始到完成

<table><tr><th>开始</th><th>进行中</th><th>完成</th></tr><tr><td><img src="docs/assets/turn-start.png" width="240" alt="真实任务开始"></td><td><img src="docs/assets/turn-mid.png" width="240" alt="真实任务进行中"></td><td><img src="docs/assets/turn-complete.png" width="240" alt="真实任务完成"></td></tr></table>

<details><summary>深浅色对比</summary>

<table><tr><th>深色</th><th>浅色</th></tr><tr><td><img src="docs/assets/panel-dark.png" width="360" alt="深色面板"></td><td><img src="docs/assets/panel-light.png" width="360" alt="浅色面板"></td></tr></table>

</details>

## 如何工作

<p align="center"><img src="docs/assets/how-it-works-zh.png" width="900" alt="执行证据、本地与AI评估、主任务及队友进度之间的数据关系"></p>

## 安装

**0.2.0-rc1** 已在 Harness **0.3.0-rc.4 Web** 验证。该宿主要求 Node.js `^24.22.3 || >=26.13.1`。插件保留对 Harness >=0.2.2-rc.1 的兼容声明。

从 GitHub 安装本次候选版，或下载 [安装包](https://github.com/HimLeoing/dsh-progress/releases/download/v0.2.0-rc1/dsh-progress-0.2.0-rc1.tgz)。

```sh
dsh plugin --profile web add "github:HimLeoing/dsh-progress#v0.2.0-rc1"
```

启用插件、重启 Harness 并刷新页面。旧版数据只在目标文件不存在时迁移，原文件保留。上方 npm 徽章独立显示 npm 渠道的版本。

普通模式检查更新的 RC；开发者模式同时检查更新的 Alpha。符合条件的新版本出现时，任务详情底部版本号旁显示圆形更新按钮。

## 更多说明

[使用与估算说明](docs/guide.zh-CN.md) · [更新记录](CHANGELOG.md) · [反馈问题](https://github.com/HimLeoing/dsh-progress/issues) · [参与贡献](CONTRIBUTING.md)

任务详情提供清单、趋势和内置探针计价；开发者模式提供评估观察与日志。只有宿主确认成功完成才显示 100%。最低宿主版本范围允许后续版本安装，未来若有破坏性接口变更仍可能需要适配。

## 项目统计

<table><tr><th width="50%">npm 累计下载量</th><th width="50%">Star 记录</th></tr><tr><td><img src="docs/assets/npm-downloads-zh.svg?v=6853c8cdcef6" width="420" alt="按 UTC 日期展示 @himleoing/dsh-progress 的累计 npm 下载量"></td><td><img src="docs/assets/stars-zh.svg?v=74819b534a13" width="420" alt="当前 Star 数与历史采样状态"></td></tr></table>

每 15 分钟检查公开 API，有变化时更新图表；GitHub Actions 排队和图片缓存仍可能带来延迟。npm 图统计 `@himleoing/dsh-progress` 自发布以来所有版本的累计下载量：横轴为 UTC 日期，纵轴为累计下载次数。npm 统计发布存在延迟，因此图中分别标注数据截止日和图表刷新日；Star 从首次采样起记录，不补造过去的曲线。

[MIT 许可证](LICENSE) · [第三方许可说明](THIRD_PARTY_NOTICES.md)
