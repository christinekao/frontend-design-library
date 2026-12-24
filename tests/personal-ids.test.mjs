// 訪客自訂資料的編號不會和精選資料相撞，舊編號會換到自訂區段而且一筆都不少。
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { PERSONAL_ID_BASE, nextPersonalId, toPersonalId, withPersonalIds } from "../src/data/personal-ids.ts";

const ids = (entries) => entries.map((entry) => entry.id);

test("新的自訂編號從自訂區段開始並遞增", () => {
  assert.equal(nextPersonalId("DRAW", []), "DRAW-10001");
  assert.equal(nextPersonalId("STYLE", [{ id: "STYLE-10002" }]), "STYLE-10003");
});

test("舊編號固定換到自訂區段，重複執行結果不變", () => {
  assert.equal(toPersonalId("DRAW-007"), "DRAW-10007");
  const once = withPersonalIds([{ id: "DRAW-007", title: "舊資料" }, { id: "DRAW-10001" }]);
  assert.deepEqual(once, [{ id: "DRAW-10007", title: "舊資料" }, { id: "DRAW-10001" }]);
  assert.deepEqual(withPersonalIds(once), once);
});

test("舊編號換過去時撞到另一筆，兩筆都留著", () => {
  assert.deepEqual(ids(withPersonalIds([{ id: "DRAW-007" }, { id: "DRAW-10007" }])), ["DRAW-10008", "DRAW-10007"]);
  assert.deepEqual(ids(withPersonalIds([{ id: "DRAW-007" }, { id: "DRAW-7" }])), ["DRAW-10007", "DRAW-10008"]);
});

test("精選編號都在自訂區段之前", () => {
  const sources = ["src/data/illustration-prompts.ts", "src/data/styles.ts"].map((file) => readFileSync(file, "utf8"));
  const curated = [
    ...sources.flatMap((source) => [...source.matchAll(/\bid: "\w+-(\d+)"/g)].map((match) => match[1])),
    ...readdirSync("src/data/drawing-prompts").map((name) => name.match(/\d+/)[0]),
  ];
  assert.ok(curated.length > 0);
  for (const number of curated) assert.ok(Number(number) <= PERSONAL_ID_BASE, `編號 ${number} 進到自訂區段`);
});
