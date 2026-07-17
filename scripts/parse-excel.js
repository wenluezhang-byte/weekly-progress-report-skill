#!/usr/bin/env node
/**
 * parse-excel.js — 解析进度文档 Excel，自动识别列、清洗数据、输出 JSON
 * Usage: node parse-excel.js <excel-file-path>
 */
const XLSX = require('xlsx');
const path = require('path');

// ─── 1. 读取 Excel ──────────────────────────────────────────
const filePath = process.argv[2];
if (!filePath) { console.error('Usage: node parse-excel.js <file.xlsx>'); process.exit(1); }

const wb = XLSX.readFile(filePath);
const ws = wb.Sheets[wb.SheetNames[0]];
const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
if (rows.length < 2) { console.error('Excel 数据不足'); process.exit(1); }

// ─── 2. 表头识别 ─────────────────────────────────────────────
const header = rows[0].map(h => String(h).trim());

// 固定列名匹配
const COL_BIZ   = header.findIndex(h => h === '业务模块');
const COL_TASK  = header.findIndex(h => h === '任务名称');
const COL_OWNER = header.findIndex(h => h === '责任人');

if (COL_BIZ < 0 || COL_TASK < 0 || COL_OWNER < 0) {
  console.error(`缺少必要列: 业务模块=${COL_BIZ}, 任务名称=${COL_TASK}, 责任人=${COL_OWNER}`);
  console.error('表头:', JSON.stringify(header));
  process.exit(1);
}

// ─── 3. 最新日期列识别 ────────────────────────────────────────
// 日期列格式: "7月16日进展" / "0716进展" / "7.16进展" 等，取最右=最新
const DATE_COL_RE = /(\d{1,2})[月.\/\\-](\d{1,2})[日号]?\s*(进展|进度)/;
const dateCols = [];

header.forEach((h, i) => {
  const m = h.match(DATE_COL_RE);
  if (m) {
    const month = parseInt(m[1], 10);
    const day   = parseInt(m[2], 10);
    dateCols.push({ idx: i, header: h, month, day });
  }
});

if (dateCols.length === 0) {
  console.error('未找到任何日期进展列，表头:', JSON.stringify(header));
  process.exit(1);
}

// 按日期排序取最新（月份大优先，月份同则日大优先）
dateCols.sort((a, b) => b.month * 100 + b.day - (a.month * 100 + a.day));
const latestCol = dateCols[0];

// ─── 4. 责任人清洗 ───────────────────────────────────────────
function cleanOwner(raw) {
  if (!raw || !String(raw).trim()) return '—';
  let s = String(raw);
  // 去 @ 前缀（含连写 @A@B）
  s = s.replace(/@/g, ' ');
  // 去 -数字 后缀
  s = s.replace(/-?\d{5,}/g, '');
  // 统一分隔符: 空格、换行、顿号 → 顿号
  s = s.replace(/[\s]+/g, '、');
  // 去多余顿号
  s = s.replace(/、{2,}/g, '、').replace(/^、|、$/g, '').trim();
  return s || '—';
}

// ─── 5. 进展文本清洗 ──────────────────────────────────────────
function cleanProgress(raw) {
  if (!raw || !String(raw).trim()) return '';
  let s = String(raw);

  // 去除内部文档链接，保留链接前文字
  s = s.replace(/https?:\/\/docs\.vivo\.xyz\/\S*/g, '');
  s = s.replace(/https?:\/\/\S+/g, '');

  // 去除每行开头的日期戳: "0604" "06.03" "6.3" "7.2" + 可选 ":/update/Updated/更新"
  s = s.split(/\n/).map(line => {
    return line.replace(
      /^\s*\d{1,4}[.\/\\-]?\d{0,2}\s*[:：]?\s*(update[d]?|Updated|更新)?\s*[:：]?\s*/i,
      ''
    ).trim();
  }).filter(l => l).join('\n');

  return s.trim();
}

// ─── 6. 数据提取与清洗 ───────────────────────────────────────
const dataRows = rows.slice(1);
const data = [];
const filtered = [];

// 业务模块前向填充（合并单元格场景：空值继承上一行）
let lastBiz = '';

dataRows.forEach((row, idx) => {
  let biz  = String(row[COL_BIZ]  || '').trim();
  const task  = String(row[COL_TASK]  || '').trim();
  const owner = String(row[COL_OWNER] || '').trim();
  const progress = String(row[latestCol.idx] || '').trim();

  // 跳过全空行
  if (!biz && !task && !owner && !progress) return;

  // 业务模块前向填充
  if (biz) lastBiz = biz; else biz = lastBiz;

  const cleanedProgress = cleanProgress(progress);
  if (!cleanedProgress) {
    filtered.push({ task: task || '(未命名)', biz, reason: '进展为空' });
    return;
  }

  data.push({
    biz,
    task: task || '(未命名)',
    owner: cleanOwner(owner),
    progress: cleanedProgress,
    rawProgress: progress
  });
});

// ─── 7. 输出 JSON ───────────────────────────────────────────
const cutoffDate = `${latestCol.month}月${latestCol.day}日`;
const output = {
  cutoffDate,
  latestColumnHeader: latestCol.header,
  totalTasks: data.length,
  filteredTasks: filtered,
  data
};

console.log(JSON.stringify(output, null, 2));
