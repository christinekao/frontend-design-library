// 元件 Prompt 頁的文字邏輯：填空、複製內容、把愛心帶到別處、分頁列一定看得到目前頁。
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { buildPrompt, fillTemplate, likedForAi, likedForRepo, likesHash, pageItems, parseLikesHash, unfilledKeys } from "../src/lib/component-prompt.mjs";

const dir = "src/data/components";
const entries = readdirSync(dir).filter((n) => n.endsWith(".json")).map((n) => JSON.parse(readFileSync(join(dir, n), "utf8")));
const { rules } = JSON.parse(readFileSync("src/data/component-rules.json", "utf8"));

test("全部填好時，複製的 Prompt 沒有任何［空格］，也沒有「先問我」提醒，後面接上每條要求", () => {
  for (const entry of entries) {
    const values = Object.fromEntries(entry.templateVariables.map((v) => [v.key, `填好的${v.key}`]));
    const text = buildPrompt(entry, rules, values);
    assert.ok(!/［[^］]+］/.test(text), `${entry.id} 還有沒換掉的空格`);
    assert.ok(!text.startsWith("注意："), `${entry.id} 全填了卻還有提醒`);
    for (const rule of rules) assert.ok(text.includes(`- ${rule}`), `${entry.id} 少了要求：${rule}`);
  }
});

test("沒填的空格保留原樣，開頭提醒 AI 先問、不要自己編，並列出是哪些", () => {
  const entry = entries[0];
  const [first, ...rest] = entry.templateVariables.map((v) => v.key);
  const text = buildPrompt(entry, rules, { [first]: "首頁第二段" });
  assert.ok(text.startsWith("注意："));
  assert.ok(text.includes("不要自己編"));
  for (const key of rest) assert.ok(text.includes(`［${key}］`) && text.split("\n")[0].includes(key));
  assert.ok(!text.includes(`［${first}］`) && text.includes("首頁第二段"));
  assert.deepEqual(unfilledKeys(entry.promptTemplate, { [first]: "  " }), [first, ...rest], "只有空白不算填");
  assert.equal(fillTemplate("［甲］和［甲］", { 甲: "A" }), "A和A", "同一個空格出現兩次都要換");
});

test("複製給 AI 的喜歡清單含每個元件的完整 Prompt；請 Claude 存檔的文字點名 repo 和每個編號", () => {
  const liked = entries.slice(0, 2);
  const forAi = likedForAi(liked, rules);
  for (const c of liked) assert.ok(forAi.includes(c.promptTemplate) && forAi.includes(c.id));
  const forRepo = likedForRepo(liked);
  assert.ok(forRepo.includes("christinekao/frontend-design-library") && forRepo.includes("draft PR"));
  for (const c of liked) assert.ok(forRepo.includes(c.id));
});

test("帶到其他裝置的連結：寫進去的編號讀得回來，不認得或重複的丟掉", () => {
  const ids = entries.map((e) => e.id);
  assert.equal(likesHash(["COMP-001", "COMP-003"]), "#likes=COMP-001,COMP-003");
  assert.deepEqual(parseLikesHash(likesHash(["COMP-003", "COMP-001"]), ids), ["COMP-003", "COMP-001"]);
  assert.deepEqual(parseLikesHash("#likes=COMP-001,COMP-999,COMP-001,<x>", ids), ["COMP-001"]);
  assert.deepEqual(parseLikesHash("#other", ids), []);
});

test("分頁列：每一頁都看得到目前頁，頭尾頁一定在", () => {
  for (let current = 1; current <= 10; current++) {
    const items = pageItems(current, 10);
    assert.ok(items.includes(current), `第 ${current} 頁看不到`);
    assert.equal(items[0], 1);
    assert.equal(items.at(-1), 10);
  }
  assert.deepEqual(pageItems(5, 10), [1, "gap", 4, 5, 6, "gap", 10]);
  assert.deepEqual(pageItems(2, 10), [1, 2, 3, "gap", 8, 9, 10]);
});
