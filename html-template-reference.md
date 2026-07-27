# HTML 模板参考

本文档包含周报 HTML 的完整模板结构和样式参考，供生成 HTML 时直接套用。

---

## 完整模板结构

### 通用版（飞书 / 语雀 / Notion）

```html
<div style="max-width:1080px;margin:0 auto;font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;color:#1f2d3d;line-height:1.7;background:#f4f7fb;padding:16px;">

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
```

### BPM 兼容版

BPM 等内部编辑器会忽略 `max-width`，且 block 元素默认撑满父容器。粘贴到 BPM 时需使用以下结构：

```html
<table width="1080" style="width:1080px;border-collapse:collapse;margin:0 auto;table-layout:fixed;" cellpadding="0" cellspacing="0"><tr><td style="width:1080px;min-width:1080px;">

  <div style="display:inline-block;width:1080px;box-sizing:border-box;font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;color:#1f2d3d;line-height:1.7;background:#f4f7fb;padding:16px;">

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
```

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
