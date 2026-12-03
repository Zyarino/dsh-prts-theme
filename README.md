# PRTS 主题 · @local/prts-theme

把 [prts-design](https://mooncellwiki.github.io/prts-design/storybook/)（明日方舟 PRTS wiki 的设计系统）的配色带进 DeepSeek Harness。注册两个真主题：

| 主题 id | 名称 | 对应设计系统 | 气质 |
| --- | --- | --- | --- |
| `prts-dark` | PRTS 主题 · 终端（暗） | Storybook 工具栏「主题 终端（暗）」 | 近黑画布 `#0f0f10` + 官网青 `#18d1ff`，游戏内终端界面 |

装上即生效：插件启用期间只有终端一套配色，设置里没有可切换的选项，内置的「外观：浅色 / 深色 / 跟随系统」整块会被隐藏。想回到内置外观，在插件管理里停用本插件即可（样式表随之卸载）。

> 1.0.2 起只保留「终端（暗）」这一套皮肤：日间亮色与内置浅色外观叠加时容易互相覆盖，已移除；切换入口也一并去掉，避免两套开关打架。

## 目录

```
prts-theme/
├─ package.json      # bundle + client 声明
├─ cordis.patch.yml  # 插入 prts-theme 插件行
├─ index.js          # Host half（空实现）
├─ client.js         # 主题注册 + 设置行（Web）
├─ locale/{zh,en}.json
├─ icon.svg
└─ preview.html      # 离线令牌预览，直接双击看
```

## 设计取值

全部取自仓库 `packages/tokens` 的语义令牌，不自己调色：

- **画布/表面**：`bg-canvas` → `bg-layer-1/2/3` 四级递减，卡片靠 1px 描边和阴影分层，不靠大圆角。
- **唯一强调色**：暗色用 `brand.cyan-500 #18d1ff`（PRTS 官网青），亮色用 `brand.blue-500 #0098dc`（游戏内蓝）。强调色只落在可交互元素上；`accent-2` 保留 PRTS 的警示黄 `#ffd800`。
- **描边**：`border-l1 #262729 / #e8eaeb` 最轻、`border-l2 #2f3133 / #d9dbdc` 常规，`border-l4` 收紧到近乎发丝。
- **状态色**：success `#4fd18f / #1f8f5f`、warning `#ffb340 / #b86f00`、error `#ff5c5c / #c8102e`、idle `#5b5d60 / #8d8d8d`。
- **圆角**：PRTS 是方正界面 —— 主题把 `--dsw-radius-xs…panel` 压到 `2/2/3/4/4/6px`，仅保留给开关、头像之类的小件。
- **焦点/选中**：`--dsw-elevation-stroke-color` 染成 20% 青，选中文本 `rgba(24,209,255,.28)`。
- **稀有度**：1–6 星的橙/紫/蓝/黄梯度保留在令牌里给 markdown/富文本用。

字体不归主题管（DSH 另行设置）：想更接近 PRTS，可在设置里把界面字体设成 `Source Han Sans SC, PingFang SC, Microsoft YaHei`，等宽设成 `Cascadia Mono`，标题字重交给系统字体即可。

## 整皮重绘（不只是换色）

DSH 的 CSS module 编译后类名形如 `_newSession_<hash>_<line>`。主题用 `[class*='newSession']` 这类「局部名包含」选择器，配合 `data-slot` 槽位做钩子——不绑哈希、不依赖布局结构，升级后大概率仍命中。

| 控件 | 处理 |
| --- | --- |
| 侧栏「新会话」 | 9px 斜切角 + 青色渐变板 + 1px 青描边 + 顶边 2×52px 青色刻度，标签字距 `.14em` |
| 发送键 | 斜切角、实心青底、深色前景 `#04161c`，悬停加青晕 |
| 输入区「＋」 | 发丝方框，悬停转青边 |
| 图标键（侧栏折叠、头部工具） | 方正 2px，悬停 1px 青描边 |
| 面板行 / 选中项 | 悬停 6% 青晕，选中 inset 2px 青条 |
| 页签 | 选中态青字 + inset 2px 青底条 |
| 菜单 / 选项 | 悬停青晕，圆角 0–2px |
| 滚动条 | 方形滑块，悬停转青 |
| 全局圆角 | `--dsw-radius-*` 压到 2–6px；卡片/弹层/提示再兜一层 `border-radius: 2px` |
| 时间线进度条 | 按 `components/progress.css`：8px 平轨 + 方形两端 + accent 实心填充；未完成段 `-45°` 条纹；分段 1px 缝；百分比 label 字体 + tabular-nums |

只覆盖视觉属性（色值、描边、圆角、字距、阴影、伪元素），不动布局与交互；暗亮各一套，按 `html[data-prts-theme='dark'|'light']` 分流。

改完 `client.js` 用 `plugin_manager action=remove_bundle target="@local/prts-theme"` 再 `install_bundle target=E:\Codes\prts-theme` 重装即可热应用，不必刷新页面。（对已装包直接 `install_bundle` 会返回 `already-installed`，中间必须摘一次。）

验证方式：宿主窗口不允许外部注入按键、浏览器通道也拒绝打开宿主地址，所以只能截图取色 + 人眼确认——已核对新会话板底 `rgb(22,49,57)`、青描边、发送键 `#18d1ff`，以及时间线 dock 进度条的方形平轨、绿/青分段、pending 条纹与 `60.00%` 百分比排版（对照图 `docs/progress-before-after.png`）；设置行、亮色皮肤、各控件悬停态必须人工点一下。

## 进度条（移植 Storybook 的 Progress）

`@deepseek-ai/dsh-timeline` 的进度条由 `src/client/Progress.tsx` 渲染成 `.timeline-progress`（`data-segmented` 时按 done / active / pending / blocked 切段），样式写在同包 `src/client/timeline.css`：6–8px 高、`border-radius: 8px`、0.5px 描边、活动段带流动光泽。主题按 `prts-design/packages/css/src/components/progress.css` 重写：

| PRTS `progress.css` | 本主题落地 |
| --- | --- |
| `.ak-progress` 8px 平轨、`--ak-bg-surface-3`、无圆角 | `.timeline-progress` → 8px、`--prts-meter-track`、`border-radius: 0`；0.5px 描边换成 inset 1px 发丝 |
| `.ak-progress::before` 实心 accent 填充 | 非分段条 `> span` 用 `--dsw-alias-brand-primary` 实心，过渡 320ms |
| `.ak-progress--stripes` 的 `-45deg` 条纹 | pending 段 = 条纹 reserve；blocked 段 = 警示色条纹 |
| `.ak-progress--segmented > i` 的 2px 间隙 | 分段之间改用 1px inset 缝，避免间隙把 100% 宽度撑破 |
| `.ak-progress-label` 600 / xs label 字体、静默色 | dock 标题 600 + `.04em`；百分比 11px label 字体 + `.08em` + `tabular-nums`，青灰混合色 |
| `.ak-progress--sm` 4px | 任务行内的迷你条 4px |
| `.ak-ring`（环形） | 未移植：DSH 没有环形进度场景 |

流动光泽改成窄扫描线（`rgba(255,255,255,.18)`），保留「正在跑」的暗示但不带高光质感。

## 安装（已在本机完成）

```powershell
# 在 DSH 里
plugin_manager action=install_bundle target=E:\Codes\prts-theme
```

包以 `link:E:/Codes/prts-theme` 挂进 `profiles/desktop`，改完文件后重装一次（或重载页面）即生效；不需要发布 npm。

## 实现要点

- `client.js` 通过 `ctx.theme.register({ id, colorScheme, tokens })` 注册，`tokens` 是 `--dsw-alias-*` / `--dsw-specific-*` 变量名 → 色值，暗色 152 项、亮色 154 项，即 `design-platform.css` 里出现的全部 alias（人工真值 134 项 + 自动映射补齐的 18 项系统件）。
- 注册 `prts-dark` 后用 `ctx.theme.setTheme('prts-dark')` 把服务快照对齐（尽力而为，配色不依赖它）；不再提供选择器，也不再把偏好交还 `system`。
- 监听 `theme/change`：无论服务把偏好改成什么，都立刻按皮肤重新着色，并同步 `data-ds-dark-theme` / `data-ds-theme-source`，让内置快照翻不回浅色。
- 样式覆盖（圆角/焦点/选中/角标）由 `ctx.effect` 注册一份全局 `<style>`，卸载时自动清理。
- 内置「外观」块是宿主 slot，无法注销，改成运行时隐藏：不认标题文案（切到英文/日文就失效），而是找「三个主题按钮」——按 `Light/Dark/System`、`浅色/深色/跟随系统`、`ライト/ダーク/システム` 等标签分组，命中同一父级的三个按钮后，向上爬到「只包这三个按钮」的最大容器（`cubeZone`），连同左侧标题列一起盖上 `data-prts-hidden`；MutationObserver 60ms 去抖跟随设置面板开合。
- 开关按 prts-design `form.css` 重绘：40×22 直角轨道、16×16 白色方块扣手贴边 3px、选中时右移 18px；关=`neutral-500`、开=`blue-600`（#0075a9）。旋钮是子元素（`[role='switch'] > *`）或伪元素两种实现都覆盖。

## 开关与外观块（1.0.4）

- 开关（`[role='switch']`）按 `form.css` 重绘，规格见上节最后一条。
- 内置「外观」块按**按钮标签**识别，不依赖界面语言，因此在英文 / 日文 / 韩文界面下同样会被隐藏；标签全不命中时退回「Appearance / 外观 / 外観 / 表示 / 모양」标题匹配。
- 视觉对照页：`docs/switch-harness.html`（左＝未隐藏 + 原始开关，右＝隐藏后的英文与中文两套对话框）。

## 与已装插件的冲突

`profiles/desktop/cordis.patch.yml` 里有一条陈旧的 `theme-prts`（`@ash-qw/dsh-theme-prts`），该包并未安装，属于悬空引用、不参与加载；本主题用独立 id `prts-theme` / `prts-dark`，不与之冲突。若要清理可直接删掉那条 patch 行。

## 许可

配色与令牌来自 MooncellWiki/prts-design（MIT）。本包为独立实现，不含其代码与素材，图标为自绘。
