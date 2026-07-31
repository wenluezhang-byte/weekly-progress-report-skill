# HTML 模板参考

本文档包含周报 HTML 的完整模板结构和样式参考，供生成 HTML 时直接套用。

---

## 完整模板结构

### 通用版（飞书 / 语雀 / Notion）

> 注意：以下为"独立 .html 文件"完整模板，已内置保存按钮。
> 若仅用于粘贴到飞书/语雀/Notion，去掉 `<!DOCTYPE>` ~ `<body>` 外壳、保存按钮栏和 `<script>`，直接从 `<div>` 开始。

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>游戏产品组周重点事项同步 - {cutoffDate}</title>
</head>
<body>

<div style="max-width:1080px;margin:0 auto;font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;color:#1f2d3d;line-height:1.7;background:#f4f7fb;padding:16px;" contenteditable="true" outline="none">

  <!-- ═══ 标题栏 ═══ -->
  <div style="background:linear-gradient(135deg,#1e5fbf 0%,#3a7bd5 100%);color:#fff;border-radius:10px 10px 0 0;padding:36px 40px;">
    <div style="font-size:28px;font-weight:600;letter-spacing:2px;margin-bottom:10px;">游戏产品组周重点事项同步</div>
    <div style="font-size:14px;opacity:0.92;">
      <span style="margin-right:28px;">● 截止日期：{cutoffDate}</span>
      <span>● 本次跟进任务：{totalTasks} 个</span>
    </div>
  </div>

  <!-- ═══ 一、重点事项简报 ═══ -->
  <div style="background:#fff;border:1px solid #e3ebf6;border-top:none;padding:28px 40px;">
    <div style="font-size:20px;font-weight:600;color:#1e5fbf;border-left:4px solid #1e5fbf;padding-left:12px;margin-bottom:20px;">一、重点事项简报</div>

    <!-- ── 上线 & 即将上线 ── -->
    <div style="margin-bottom:18px;">
      <div style="margin-bottom:10px;">
        <span style="display:inline-block;font-size:12px;padding:3px 10px;border-radius:12px;background:#e6f0ff;color:#1e5fbf;border:1px solid #b8d2ff;margin-right:10px;">上线 & 即将上线</span>
        <span style="font-size:14px;color:#506478;">交付 <b style="color:#1e5fbf;">{N}</b> 项</span>
      </div>
      <ul style="list-style:none;padding-left:14px;border-left:2px dashed #cfddf0;margin:0;">
        <li style="padding:5px 0;font-size:14px;list-style:none;">
          <span style="font-weight:600;color:#1e5fbf;">{任务名}</span>
          <span style="color:#4a5d72;"> — <b>{时间+状态}</b>，{简要背景}</span>
        </li>
        <!-- 更多条目... -->
      </ul>
    </div>

    <!-- ── 需关注 ── -->
    <div style="margin-bottom:18px;">
      <div style="margin-bottom:10px;">
        <span style="display:inline-block;font-size:12px;padding:3px 10px;border-radius:12px;background:#fdecec;color:#c0392b;border:1px solid #f5c6c6;margin-right:10px;">需关注</span>
        <span style="font-size:14px;color:#506478;">关注 <b style="color:#c0392b;">{N}</b> 项</span>
      </div>
      <ul style="list-style:none;padding-left:14px;border-left:2px dashed #f5c6c6;margin:0;">
        <li style="padding:5px 0;font-size:14px;list-style:none;">
          <span style="font-weight:600;color:#c0392b;">{任务名}</span>
          <span style="color:#4a5d72;"> — <b>{对上线/灰度/对外的影响}</b>，因 {原因}</span>
        </li>
      </ul>
    </div>

    <!-- ── 正常推进 ── -->
    <div style="margin-bottom:0;">
      <div style="margin-bottom:10px;">
        <span style="display:inline-block;font-size:12px;padding:3px 10px;border-radius:12px;background:#eef2f7;color:#506478;border:1px solid #d6dee8;margin-right:10px;">正常推进</span>
        <span style="font-size:14px;color:#506478;">{N} 项</span>
      </div>
      <div style="padding-left:14px;">
        <!-- 每个任务用胶囊样式 -->
        <span style="display:inline-block;background:#f0f5fb;border:1px solid #dde8f5;color:#1e5fbf;padding:3px 10px;border-radius:12px;margin:3px 5px 3px 0;font-size:12.5px;">{任务名1}</span>
        <span style="display:inline-block;background:#f0f5fb;border:1px solid #dde8f5;color:#1e5fbf;padding:3px 10px;border-radius:12px;margin:3px 5px 3px 0;font-size:12.5px;">{任务名2}</span>
      </div>
    </div>

  </div>

  <!-- ═══ 二、重点事项进度详情 ═══ -->
  <div style="background:#fff;border:1px solid #e3ebf6;border-top:none;border-radius:0 0 10px 10px;padding:28px 40px;">
    <div style="font-size:20px;font-weight:600;color:#1e5fbf;border-left:4px solid #1e5fbf;padding-left:12px;margin-bottom:20px;">二、重点事项进度详情</div>

    <!-- ── 业务模块大框（按固定顺序遍历 6 个模块）── -->
    <div style="border:1.5px solid #b8d2ff;border-radius:10px;margin-bottom:18px;overflow:hidden;background:#fafcff;">
      <div style="background:linear-gradient(90deg,#1e5fbf 0%,#4a8de0 100%);color:#fff;padding:10px 18px;font-size:16px;font-weight:600;">
        {模块名}
        <span style="font-size:12px;background:rgba(255,255,255,0.2);padding:2px 9px;border-radius:10px;font-weight:400;margin-left:6px;">{N} 个任务</span>
      </div>
      <div style="padding:14px 18px;">

        <!-- 任务卡片 -->
        <div style="background:#fff;border:1px solid #e3ebf6;border-radius:8px;margin-bottom:10px;">
          <div style="background:#f0f5fb;padding:9px 14px;border-bottom:1px solid #e3ebf6;overflow:hidden;">
            <span style="font-size:14.5px;font-weight:600;">{任务名}</span>
            <span style="font-size:13px;color:#506478;float:right;">👤 {责任人}</span>
          </div>
          <div style="padding:10px 14px;font-size:13px;color:#3e4f63;">
            <ul style="padding-left:18px;margin:0;">
              <li>{todo 1}</li>
              <li>{todo 2}</li>
            </ul>
          </div>
        </div>
        <!-- 更多任务卡片... -->

      </div>
    </div>
    <!-- 更多模块... -->

  </div>
</div>

<!-- ═══ 保存按钮栏（独立 .html 文件强制内置） ═══ -->
<div id="saveBar" style="position:fixed;top:0;left:0;right:0;z-index:9999;background:rgba(255,255,255,0.95);border-bottom:1px solid #d0d7e2;padding:8px 20px;display:flex;align-items:center;gap:12px;backdrop-filter:blur(6px);">
  <button id="saveBtn" style="background:linear-gradient(135deg,#1e5fbf 0%,#3a7bd5 100%);color:#fff;border:none;border-radius:6px;padding:8px 22px;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:6px;transition:opacity 0.2s;">💾 保存</button>
  <span id="saveStatus" style="font-size:13px;color:#506478;"></span>
  <span style="font-size:12px;color:#98a4b3;margin-left:auto;">点击内容可编辑，编辑后点击「保存」直接覆盖本地文件</span>
</div>
<div style="height:48px;"></div>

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
          suggestedName: '周报-游戏产品组-{cutoffDate}.html',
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

</body>
</html>
```

### BPM 兼容版

BPM 等内部编辑器会忽略 `max-width`，且 block 元素默认撑满父容器。粘贴到 BPM 时需使用以下结构：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>游戏产品组周重点事项同步 - {cutoffDate}</title>
</head>
<body>

<table width="1080" style="width:1080px;border-collapse:collapse;margin:0 auto;table-layout:fixed;" cellpadding="0" cellspacing="0"><tr><td style="width:1080px;min-width:1080px;">

  <div style="display:inline-block;width:1080px;box-sizing:border-box;font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;color:#1f2d3d;line-height:1.7;background:#f4f7fb;padding:16px;" contenteditable="true" outline="none">

    <!-- ═══ 标题栏 ═══ -->
    <div style="width:1080px;box-sizing:border-box;background:linear-gradient(135deg,#1e5fbf 0%,#3a7bd5 100%);color:#fff;border-radius:10px 10px 0 0;padding:36px 40px;">
      <div style="font-size:28px;font-weight:600;letter-spacing:2px;margin-bottom:10px;">游戏产品组周重点事项同步</div>
      <div style="font-size:14px;opacity:0.92;">
        <span style="margin-right:28px;">● 截止日期：{cutoffDate}</span>
        <span>● 本次跟进任务：{totalTasks} 个</span>
      </div>
    </div>

    <!-- ═══ 一、重点事项简报 ═══ -->
    <div style="width:1080px;box-sizing:border-box;background:#fff;border:1px solid #e3ebf6;border-top:none;padding:28px 40px;">
      <!-- 简报内容同上 -->
    </div>

    <!-- ═══ 二、重点事项进度详情 ═══ -->
    <div style="width:1080px;box-sizing:border-box;background:#fff;border:1px solid #e3ebf6;border-top:none;border-radius:0 0 10px 10px;padding:28px 40px;">
      <!-- 业务模块大框也需要 width:1080px;box-sizing:border-box; -->
      <div style="width:1080px;box-sizing:border-box;border:1.5px solid #b8d2ff;border-radius:10px;margin-bottom:18px;overflow:hidden;background:#fafcff;">
        <!-- 模块内容同上 -->
      </div>
    </div>

  </div>

</td></tr></table>

<!-- ═══ 保存按钮栏（独立 .html 文件强制内置，放在 table 兜底之外） ═══ -->
<div id="saveBar" style="position:fixed;top:0;left:0;right:0;z-index:9999;background:rgba(255,255,255,0.95);border-bottom:1px solid #d0d7e2;padding:8px 20px;display:flex;align-items:center;gap:12px;backdrop-filter:blur(6px);">
  <button id="saveBtn" style="background:linear-gradient(135deg,#1e5fbf 0%,#3a7bd5 100%);color:#fff;border:none;border-radius:6px;padding:8px 22px;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:6px;transition:opacity 0.2s;">💾 保存</button>
  <span id="saveStatus" style="font-size:13px;color:#506478;"></span>
  <span style="font-size:12px;color:#98a4b3;margin-left:auto;">点击内容可编辑，编辑后点击「保存」直接覆盖本地文件</span>
</div>
<div style="height:48px;"></div>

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
          suggestedName: '周报-游戏产品组-{cutoffDate}.html',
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

</body>
</html>
```

> 注意：BPM 兼容版也内置保存按钮。保存按钮栏放在 `</table>` 之后、`</body>` 之前，不参与 BPM 粘贴区域（粘贴到 BPM 时只需复制 `<table>...</table>` 内部即可）。

---

## 关键样式细节

### 易错点

1. **`overflow:hidden`** 必须加在每张任务卡片头的 `<div>` 上，否则 `float:right` 的责任人会撑破布局
2. 每个 `<ul>` 必须显式 `padding-left:18px;margin:0;`，否则飞书/语雀会清空默认缩进
3. 简报列表的 `<li>` 需要 `list-style:none`；任务详情的 `<li>` 保留默认小圆点
4. **推荐搜索是最后一个模块**，其大框不需要 `margin-bottom`
5. 每个模块内的**最后一张任务卡片**去掉 `margin-bottom:10px`
6. 简报文案的时间和影响关键词用 `<b>` 加粗
7. **BPM 兼容版**：最外层容器一定要用 `display:inline-block;width:1080px;box-sizing:border-box;`，且标题栏、简报、详情、每个业务模块大框都要加 `width:1080px;box-sizing:border-box;`，否则编辑器会把周报拉伸成全宽
8. **保存按钮位置**：保存按钮栏 + `<script>` 必须放在周报内容之后、`</body>` 之前；BPM 版放在 `</table>` 之后，不要放进 `<table>` 内部
9. **文件编码**：必须 UTF-8（无 BOM），`<head>` 必须含 `<meta charset="UTF-8">`，否则浏览器打开中文乱码
10. **`contenteditable`**：通用版加在最外层 `<div>`；BPM 版加在 `<table><td>` 内的最外层 `<div>`（不要加在 `<table>` 或 `<td>` 上）
11. **模块大框必须 `width:100%`（不要设固定宽度）**：简报和详情 `<div>` 都有 `width:1080px; padding:20px 28px;`，内 padding 区只有 1024px。模块大框若也写 `width:1080px` 会比详情内 padding 区宽 56px（左右各 28px），导致模块头蓝条超出详情区、简报和详情右边缘对不齐。**模块大框只能写 `box-sizing:border-box; border:1.5px solid #b8d2ff; ...`，不写 width，让它自适应撑满父级内 padding 区**
12. **行间距和 padding 必须保持宽松**（不要调窄）：
    - 外层 `line-height:1.7`（不要用 1.5）
    - 标题栏 `padding:36px 40px`；简报/详情 `padding:28px 40px`
    - 简报段 `margin-bottom:18px`；badge 行 `margin-bottom:10px`
    - 简报 `<li> padding:5px 0`（不要用 3px）
    - 模块头 `padding:10px 18px`；模块内 `padding:14px 18px`
    - 卡片头 `padding:9px 14px`；卡片体 `padding:10px 14px`
    - 历史教训：曾把以上全部调窄过（1.5/20px 28px/14px/3px/9px 16px/12px 16px/7px 12px/8px 12px），用户反馈窄版不好看，调宽回去后确认保持原宽版规格，不再改动

### 完整色板

| 元素 | 样式 |
|---|---|
| 主蓝渐变标题 | `background:linear-gradient(135deg,#1e5fbf 0%,#3a7bd5 100%);color:#fff` |
| 模块头渐变 | `background:linear-gradient(90deg,#1e5fbf 0%,#4a8de0 100%);color:#fff` |
| 卡片头浅蓝 | `background:#f0f5fb` |
| 卡片白底 | `background:#fff;border:1px solid #e3ebf6;border-radius:8px` |
| 模块大框蓝边 | `border:1.5px solid #b8d2ff;border-radius:10px;background:#fafcff` |
| 上线徽章 | `background:#e6f0ff;color:#1e5fbf;border:1px solid #b8d2ff` |
| 需关注徽章 | `background:#fdecec;color:#c0392b;border:1px solid #f5c6c6` |
| 正常推进徽章 | `background:#eef2f7;color:#506478;border:1px solid #d6dee8` |
| 正常推进胶囊 | `background:#f0f5fb;border:1px solid #dde8f5;color:#1e5fbf;padding:3px 10px;border-radius:12px;margin:3px 5px 3px 0;font-size:12.5px` |
| 正文文字 | `color:#3e4f63;font-size:13px;line-height:1.7` |
| 任务标题文字 | `color:#1e2d3f;font-size:14.5px;font-weight:600` |
| 责任人文字 | `color:#506478;font-size:13px` |
| 无进展斜体 | `color:#98a4b3;font-style:italic` |
| 简报关键字加粗 | `<b>{时间/影响}</b>` |
| 需关注虚线 | `border-left:2px dashed #f5c6c6` |
