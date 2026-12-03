// 每日任務規則：今天的任務有沒有達成
// 對應規則書：「每日任務與結算」；任務內容在 days.js
// 驗收：npm run check 的「每日任務規則」

import { GYOZA_IDS } from '../menu.js';

// 門檻，出自規則書「每日任務與結算」的表格
const GYOZA_SOLD_TARGET = 30; // 第 3 天：鍋貼合計賣出 30 份以上
const STARS_TARGET = 4; // 第 4 天：打烊後星等 4 顆以上
const PROFIT_TARGET = 800; // 第 5 天：單日淨利 800 元以上（不含獎金）

// 輸入：
//   task    今天的任務（days.js 裡的 { id, text, bonus }）
//   report  今天的營業結果，會用到的欄位：
//             report.wasteTotal  今天報廢的總份數
//             report.visits      每位客人的結果陣列，每筆有 outcome（'bought'、'sold_out'…）
//             report.sold        每樣菜賣出幾份，例如 { signature: 20, tea: 5 }
//             report.starsAfter  打烊後的星等
//             report.profit      今天的淨利（不含獎金）
// 回傳：'done'（達成）| 'failed'（沒達成）| 'wip'（施工中）
export function checkTask(task, report) {
  let passed;
  switch (task.id) {
    case 'zero-waste':
      passed = report.wasteTotal === 0;
      break;
    case 'no-soldout-leave':
      passed = !report.visits.some((v) => v.outcome === 'sold_out');
      break;
    case 'gyoza-30': {
      const gyozaSold = GYOZA_IDS.reduce((sum, id) => sum + (report.sold[id] ?? 0), 0);
      passed = gyozaSold >= GYOZA_SOLD_TARGET;
      break;
    }
    case 'stars-4':
      passed = report.starsAfter >= STARS_TARGET;
      break;
    case 'profit-800':
      passed = report.profit >= PROFIT_TARGET;
      break;
    default:
      return 'wip';
  }
  return passed ? 'done' : 'failed';
}
