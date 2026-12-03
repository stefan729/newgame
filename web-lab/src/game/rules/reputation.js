// 口碑規則：打烊時星等怎麼變
// 對應規則書：「來客數與口碑星等」
// 驗收：npm run check 的「口碑規則」

import { MIN_STARS, MAX_STARS } from '../config.js';

// 門檻（%），出自規則書「星等怎麼變」的表格
const UP_ONE_SATISFIED = 75; // 滿意 ≥ 75% → +1
const UP_HALF_SATISFIED = 60; // 滿意 ≥ 60% → +0.5
const DOWN_ONE_SATISFIED = 15; // 滿意 < 15% → −1
const DOWN_ONE_UNSATISFIED = 40; // 或不滿 ≥ 40% → −1
const DOWN_HALF_SATISFIED = 30; // 滿意 < 30% → −0.5
const DOWN_HALF_UNSATISFIED = 25; // 或不滿 ≥ 25% → −0.5

// 輸入：
//   stars        今天開店時的星等
//   satisfied    滿意的客人數
//   neutral      普通的客人數
//   unsatisfied  不滿的客人數
// 回傳：打烊後的新星等
export function updateStars({ stars, satisfied, neutral, unsatisfied }) {
  const total = satisfied + neutral + unsatisfied;
  if (total === 0) {
    return stars;
  }

  // 用整數相乘比較比例，避免「剛好 60%」這類邊界被小數誤差算錯
  const sat = satisfied * 100;
  const unsat = unsatisfied * 100;

  // 由上往下看，符合就停
  let change = 0;
  if (sat >= UP_ONE_SATISFIED * total) {
    change = 1;
  } else if (sat >= UP_HALF_SATISFIED * total) {
    change = 0.5;
  } else if (sat < DOWN_ONE_SATISFIED * total || unsat >= DOWN_ONE_UNSATISFIED * total) {
    change = -1;
  } else if (sat < DOWN_HALF_SATISFIED * total || unsat >= DOWN_HALF_UNSATISFIED * total) {
    change = -0.5;
  }

  return Math.min(MAX_STARS, Math.max(MIN_STARS, stars + change));
}
