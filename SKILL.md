---
name: weekly-progress-report
description: 从用户上传的 Excel 进度文档生成"游戏产品组周重点事项同步"HTML 周报。自动识别最新日期列、清洗责任人/进展文本、归类 6 大业务模块、状态三分类，纯内联样式输出。Use when user asks for 周报、进度报告、重点事项同步、事项进展，且附带 Excel 文件。
---

# 游戏产品组周报生成器（v1）

## 一、触发条件

用户提及"生成周报 / 进度报告 / 周重点事项同步 / 事项进展"，**且**附带上传了进度文档 Excel 文件。若用户提及但未上传文件，立即提示上传。

## 二、不适用

非事项进展数据（埋点、订单等）；要求 PPT/Word/Markdown；完全自定义视觉风格。

---

## 三、数据获取

### 3.1 输入方式（强制）

**必须接收用户上传的 Excel 文件（.xlsx）**。若用户未附带文件，直接提示：

> 请上传进度文档 Excel 文件（.xlsx），我才能帮你生成周报。

不做任何在线文档自动下载。

### 3.2 解析 Excel

```bash
node scripts/parse-excel.js "<xlsx文件路径>"
```

脚本自动完成：
- 按列名匹配：业务模块、任务名称、责任人
- **识别最新日期列**：扫描形如 `7月16日进展` 的列头，取最右（最新日期）
- 清洗责任人（§4）和进展文本（§5）
- 过滤空进展任务
- 输出 JSON：`{ cutoffDate, latestColumnHeader, totalTasks, filteredTasks, data[] }`

> 若 `xlsx` 未安装，先 `npm install xlsx --save`。

---

## 四、责任人清洗规则（由脚本自动执行）

| 规则 | 示例 |
|---|---|
| 去 `@` 前缀 | `@孔祥瑞` → `孔祥瑞` |
| 去 `-数字` 后缀 | `缪凯-11148071` → `缪凯` |
| 连写 `@` → 顿号 | `@管超@赵秀姝` → `管超、赵秀姝` |
| 空格/换行 → 顿号 | `郭诚栋\n窦志昊` → `郭诚栋、窦志昊` |
| 空值 → `—` | |

---

## 五、进展文本改写规则（由脚本执行基础清洗，agent 执行语义改写）

| 规则 | 处理 |
|---|---|
| 空进度 | 整条任务不展示（脚本已过滤） |
| 去日期戳 | `0604:` / `06.03 update` / `7.2` 等开头日期已去除 |
| 拆分多 todo | 用 `<ul><li>` 罗列，每个 todo 一行 |
| 保留关键数据 | 百分比、量级、上线日期、OKR 数字不可删 |
| "无进展更新" | 渲染为 `<span style="color:#98a4b3;font-style:italic;">本周无进展更新，按既定计划推进。</span>` |
| 去除内部链接 | `https://docs.vivo.xyz/...` 已去除，保留链接前文字描述 |

---

## 六、状态分类规则（简报用）

| 状态 | 关键词信号 | 时间窗 |
|---|---|---|
| 🔵 上线 & 即将上线 | 已上线/已全量/已应用/已发布/已交付/已灰度；上线日期 ∈ [截止日期±7天] | ±7天 |
| 🔴 需关注 | 延期/反复波动/不理想/收敛/排查/差距较大/无法验收/无法对外/Bug/方案待定/未达预期/暂无进展/合作方切换/关键决策待定 | — |
| ⚪ 正常推进 | 上述两类都不符合（含无进展更新） | — |

同一任务的多条 todo 可能分属不同状态，分别归类。

### 简报文案要求

**上线 & 即将上线**（每条必带时间）：
- 优先具体日期：`6.16 已全量上线`
- 格式：`任务名 — <b>{时间+状态}</b>，{简要背景}`

**需关注**（重点描述影响）：
- 必带影响关键词：`上线延后 / 灰度延期 / 无法对外发布` 等
- 格式：`任务名 — <b>{对上线/灰度/对外的影响}</b>，因 {原因}`

**正常推进**：仅列任务名，胶囊样式，不写描述。

---

## 七、业务模块归组（6 大模块）

| 模块 | 包含关键词 |
|---|---|
| **游戏中心** | 竞渠迁移/分发提效/主启活跃/三方活跃/AI趋势/Push/AI推荐（游戏中心侧）/新游相关/新游首发支持 |
| **游戏空间** | 手机+投屏/手机+PC游戏/手机+STEAM/系统级空间入口/对局复盘/游戏中心PC版 |
| **联运** | 联运资源带新游/悬浮球/新联运2.0/停服迁移/礼券成本管控/开发者渠道/**游戏伴侣** |
| **小游戏** | 小游戏引擎组件/直玩版本-AI/福利改版-AI/商店内混排（小游戏侧）/竞渠用户转化（小游戏侧）/重点游戏/重点游戏接入 |
| **游戏宝** | 攻略搜索/内容推荐/游戏节点系统/工具需求识别/工具拓展/工具品牌 |
| **推荐搜索** | AI搜索/商店混排专项（大盘）/流失用户判断专项/Pad专项/AI推荐（推荐侧） |

固定顺序：游戏中心 → 游戏空间 → 联运 → 小游戏 → 游戏宝 → 推荐搜索

⚠️ 易错点：
- 「游戏伴侣」→ **联运**（不是小游戏）
- 「AI推荐」责任人为管超/陈田颖 → **推荐搜索**（分发侧归游戏中心）

---

## 八、HTML 输出规范

### 8.1 强制规则

1. **纯内联样式**：禁止 `<style>` / `@media` / class 选择器
2. **单次完整输出**，禁止分段
3. 粘贴到飞书/语雀/Notion 等富文本编辑器时样式不变形

### 8.1.1 输出模式

**独立 .html 文件**（保存到本地 / 发给用户）：
- 必须加完整外层结构：`<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>...</title></head><body>` + 内容 div + `</body></html>`
- 最外层内容 `<div>` 加 `contenteditable="true"` + `outline:none`，使浏览器中可直接编辑文字，改完复制粘贴到飞书/语雀
- **必须内置保存按钮**（详见 §8.1.3），使本地编辑后可直接覆盖保存原文件，无需另存为
- **文件编码必须为 UTF-8（无 BOM）**，且 `<head>` 内必须声明 `<meta charset="UTF-8">`，否则中文乱码

**粘贴到富文本编辑器**（飞书 / 语雀 / Notion）：
- 不输出 `<!DOCTYPE>` / `<html>` / `<head>` / `<body>`，直接从 `<div>` 容器开始

### 8.1.2 BPM 等强格式化编辑器兼容

部分内部编辑器（如 BPM 文档/工单）会忽略 `max-width`，且 block 元素默认撑满父容器，导致周报被拉伸成全宽。粘贴到此类编辑器时，需在 HTML 代码里做以下加固：

1. **最外层容器**：把 `max-width:1080px;margin:0 auto;` 改为 `display:inline-block;width:1080px;box-sizing:border-box;`
2. **所有一级块级容器**（标题栏、简报、详情、每个业务模块大框）都加上 `width:1080px;box-sizing:border-box;`
3. **外层加 table 兜底**：`<table width="1080" style="width:1080px;border-collapse:collapse;margin:0 auto;table-layout:fixed;" cellpadding="0" cellspacing="0"><tr><td style="width:1080px;min-width:1080px;">...</td></tr></table>`

> 注意：BPM 兼容版只用于粘贴到 BPM 类编辑器；飞书/语雀/Notion 仍使用常规 `max-width` 版本。

### 8.1.3 可编辑保存按钮（独立 .html 文件强制内置）

独立 .html 文件场景下，用户需在浏览器中直接修改文字并**覆盖保存到原文件**。因此生成的 HTML 必须内置以下两块代码，放在 `</body>` 之前：

**1）固定顶部保存按钮栏**（直接复制，`suggestedName` 按实际周报日期替换）：

```html
<div id="saveBar" style="position:fixed;top:0;left:0;right:0;z-index:9999;background:rgba(255,255,255,0.95);border-bottom:1px solid #d0d7e2;padding:8px 20px;display:flex;align-items:center;gap:12px;backdrop-filter:blur(6px);">
  <button id="saveBtn" style="background:linear-gradient(135deg,#1e5fbf 0%,#3a7bd5 100%);color:#fff;border:none;border-radius:6px;padding:8px 22px;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:6px;transition:opacity 0.2s;">💾 保存</button>
  <span id="saveStatus" style="font-size:13px;color:#506478;"></span>
  <span style="font-size:12px;color:#98a4b3;margin-left:auto;">点击内容可编辑，编辑后点击「保存」直接覆盖本地文件</span>
</div>
<div style="height:48px;"></div>
```

**2）保存脚本**（File System Access API，直接复制，无需修改）：

```html
<script>
(function() {
  const saveBtn = document.getElementById('saveBtn');
  const statusEl = document.getElementById('saveStatus');
  let fileHandle = null;

  function showStatus(text, isError) {
    statusEl.textContent = text;
    statusEl.style.color = isError ? '#c0392b' : '#27ae60';
    setTimeout(() => { statusEl.textContent = ''; }, 3000);
  }

  async function saveFile() {
    try {
      saveBtn.textContent = '⏳ 保存中...';
      saveBtn.style.opacity = '0.7';
      const fullHtml = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
      const blob = new Blob(['\uFEFF' + fullHtml], { type: 'text/html;charset=utf-8' });
      if (!fileHandle) {
        fileHandle = await window.showSaveFilePicker({
          suggestedName: '周报-游戏产品组-{date}.html',
          types: [{ description: 'HTML 文件', accept: { 'text/html': ['.html'] } }]
        });
      }
      const writable = await fileHandle.createWritable();
      await writable.write(blob);
      await writable.close();
      showStatus('✅ 已保存');
    } catch (err) {
      if (err.name === 'AbortError' || (err.message && err.message.includes('user aborted'))) {
        showStatus('已取消保存', false);
      } else {
        console.error('保存失败:', err);
        showStatus('❌ 保存失败：' + err.message, true);
      }
    } finally {
      saveBtn.textContent = '💾 保存';
      saveBtn.style.opacity = '1';
    }
  }

  saveBtn.addEventListener('click', saveFile);
  document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); saveFile(); }
  });
})();
</script>
```

> 注意事项：
> - 保存按钮栏和脚本必须放在周报内容 **之后**、`</body>` **之前**
> - `{date}` 在生成时替换为实际截止日期（如 `7月23日`）
> - 脚本会在保存时把整页 DOM 序列化为 HTML 写回文件；首次保存弹出文件选择器（浏览器安全限制），选定后再次保存直接覆盖
> - 浏览器需支持 File System Access API（Chrome/Edge 86+）；不支持的浏览器点击保存会提示失败
> - **BPM 兼容版**（§8.1.2）同样内置保存按钮——保存按钮栏放在 `<table>` 兜底结构之外，脚本放 `</body>` 前

### 8.2 输出前自检

- ✅ 6 大业务模块全部出现
- ✅ 每个模块的所有任务卡片完整闭合
- ✅ 推荐搜索最后一个任务完整输出
- ✅ 最外层 `</div></div>` 完整闭合
- ✅ 任务计数正确
- ✅ 独立 .html 文件：保存按钮栏 + 保存脚本已内置在 `</body>` 前
- ✅ 文件编码为 UTF-8（无 BOM），`<head>` 含 `<meta charset="UTF-8">`

### 8.3 模板与色板

完整 HTML 模板见 [html-template-reference.md](html-template-reference.md)。

色板速查：

```
主蓝渐变标题： linear-gradient(135deg,#1e5fbf 0%,#3a7bd5 100%);color:#fff
模块头渐变：   linear-gradient(90deg,#1e5fbf 0%,#4a8de0 100%);color:#fff
上线徽章：     background:#e6f0ff;color:#1e5fbf;border:1px solid #b8d2ff
需关注徽章：   background:#fdecec;color:#c0392b;border:1px solid #f5c6c6
正常推进徽章： background:#eef2f7;color:#506478;border:1px solid #d6dee8
正文：         color:#3e4f63;font-size:13px;line-height:1.7
无进展斜体：   color:#98a4b3;font-style:italic
```

---

## 九、执行流程

```
[Step 1] 接收用户上传的 Excel 文件（未上传则提示）
    ↓
[Step 2] 运行 parse-excel.js 解析 → JSON
    ↓
[Step 3] 空进展任务已过滤（输出 filteredTasks 清单）
    ↓
[Step 4] 责任人 & 进展文本已由脚本清洗
    ↓
[Step 5] agent 按 §7 归组到 6 大业务模块
    ↓
[Step 6] agent 按 §6 分类 todo 到三状态，撰写简报文案
    ↓
[Step 7] 按 §8 模板生成纯内联 HTML（单次完整输出）
    ↓
[Step 8] 自检（模块完整性 / 卡片闭合 / 任务计数）
    ↓
[Step 9] 输出：数据处理总览 → HTML 代码块 → 自检确认表
```

---

## 十、输出格式

1. HTML 前：数据处理总览（截止日期 / 任务总数 / 状态分布 / 被过滤任务列表）
2. HTML 代码块：完整内联样式 HTML
3. HTML 后：6 模块自检表（模块名 × 任务数）
4. 若内容过长，精简 todo 描述而非分段输出

---

## 十一、使用示例

**用户：** "生成周报"（附带上传 Excel 文件）

**助手执行：**
1. 接收上传的 Excel 文件
2. 运行脚本解析，识别最新日期列
3. 自动完成清洗、分类、归组
4. 输出完整 HTML + 总览 + 自检表

**用户：** "生成周报"（未附带文件）

**助手回复：**
> 请上传进度文档 Excel 文件（.xlsx），我才能帮你生成周报。
