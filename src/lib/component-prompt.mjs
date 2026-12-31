// 元件 Prompt 頁用到的純文字邏輯：填空、組出要複製的 Prompt、把愛心帶到別的地方。
// 寫成 .mjs 是為了讓 tests/ 的 node --test 可以直接載入測試，頁面也直接 import 這裡。

export const REPO = "christinekao/frontend-design-library";

/** 模板裡的變數名稱（［名稱］），依出現順序、不重複。 @param {string} template */
export function templateKeys(template) {
  return [...new Set([...template.matchAll(/［([^］]+)］/g)].map((m) => m[1]))];
}

/**
 * 把填好的值放進［變數］；沒填（或只有空白）的保持原樣。
 * @param {string} template
 * @param {Record<string, string>} [values]
 */
export function fillTemplate(template, values = {}) {
  return template.replace(/［([^］]+)］/g, (whole, key) => {
    const value = values[key]?.trim();
    return value ? value : whole;
  });
}

/** 還沒填的變數。 @param {string} template @param {Record<string, string>} [values] */
export function unfilledKeys(template, values = {}) {
  return templateKeys(template).filter((key) => !values[key]?.trim());
}

/**
 * 按「複製 Prompt」時複製的全文：填好的模板，加上每次都要守的要求。
 * 還有空格沒填時，開頭先提醒 AI 先問，不要自己編。
 * @param {{ promptTemplate: string }} entry
 * @param {string[]} rules
 * @param {Record<string, string>} [values]
 */
export function buildPrompt(entry, rules, values = {}) {
  const missing = unfilledKeys(entry.promptTemplate, values);
  const notice = missing.length
    ? `注意：下面［］括起來的地方我還沒填（${missing.join("、")}）。動手前先問我這些要填什麼，不要自己編內容。\n\n`
    : "";
  return `${notice}${fillTemplate(entry.promptTemplate, values)}\n\n每次都要守的要求：\n${rules.map((r) => "- " + r).join("\n")}`;
}

/**
 * 「複製給 AI」：喜歡的元件連同完整 Prompt，貼給任何 AI 都看得懂，不用讀過這個 repo。
 * @param {{ id: string, name: string, description: string, promptTemplate: string }[]} liked
 * @param {string[]} rules
 */
export function likedForAi(liked, rules) {
  const parts = liked.map((c) => `## ${c.id} ${c.name}\n${c.description}\n\nPrompt：\n${c.promptTemplate}`);
  return `以下是我喜歡的前端元件（共 ${liked.length} 個）。之後我說「照 COMP-xxx 做」，就是指這裡對應的那一個，照它的 Prompt 做。\n\n${parts.join("\n\n---\n\n")}\n\n每次都要守的要求：\n${rules.map((r) => "- " + r).join("\n")}`;
}

/**
 * 「請 Claude 存進 repo」：把喜歡的元件寫進 JSON 的 liked，之後所有 AI 和裝置讀 repo 都看得到。
 * @param {{ id: string, name: string }[]} liked
 */
export function likedForRepo(liked) {
  const list = liked.map((c) => `${c.id}（${c.name}）`).join("、");
  return `請在 GitHub repo ${REPO} 開一個 claude/ 開頭的分支和 draft PR：把 src/data/components/ 裡 ${list} 的 "liked" 改成 true、"status" 改成 "confirmed"，其他不要動。這是我自己標的喜歡。`;
}

/** 喜歡清單放進網址：#likes=COMP-001,COMP-003。 @param {string[]} ids */
export function likesHash(ids) {
  return `#likes=${ids.join(",")}`;
}

/**
 * 從網址的 #likes=… 讀出元件編號；只收認得的編號，不重複。
 * @param {string} hash
 * @param {string[]} knownIds
 */
export function parseLikesHash(hash, knownIds) {
  const match = /^#likes=([^&]*)$/.exec(hash);
  if (!match) return [];
  const known = new Set(knownIds);
  return [...new Set(decodeURIComponent(match[1]).split(",").map((s) => s.trim()))].filter((id) => known.has(id));
}

/**
 * 分頁列要顯示哪些格子：目前頁在頭尾三頁內時顯示「頭三頁 … 最後三頁」，
 * 否則顯示「1 … 前一頁 目前頁 後一頁 … 最後一頁」，目前頁一定看得到。
 * @param {number} current
 * @param {number} total
 * @returns {(number | "gap")[]}
 */
export function pageItems(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 3 || current > total - 3) return [1, 2, 3, "gap", total - 2, total - 1, total];
  return [1, "gap", current - 1, current, current + 1, "gap", total];
}
