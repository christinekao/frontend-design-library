// 資料與文件的一致性：網站和 AI 讀的檔案都存在，連結沒有斷。
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";

const SITE = "https://christinekao.github.io/frontend-design-library/";
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const jsonFiles = (dir) => readdirSync(dir).filter((name) => name.endsWith(".json"));

for (const [dir, loader] of [
  ["src/data/drawing-prompts", "src/data/illustration-prompts.ts"],
  ["src/data/resources", "src/app/resources/page.tsx"],
  ["src/data/style-entries", "src/data/styles.ts"],
]) {
  test(`${dir}：ID 等於檔名，而且網站有載入並使用`, () => {
    const source = readFileSync(loader, "utf8");
    for (const name of jsonFiles(dir)) {
      assert.equal(`${readJson(join(dir, name)).id}.json`, name);
      const variable = source.match(new RegExp(`import (\\w+) from "[^"]*/${name}"`))?.[1];
      assert.ok(variable, `${loader} 沒有載入 ${name}`);
      const uses = source.match(new RegExp(`\\b${variable}\\b`, "g")).length;
      assert.ok(uses > 1, `${loader} 載入了 ${name} 卻沒有放進清單`);
    }
  });
}

test("有上傳範例圖的 Prompt，圖片都指向 public/ 裡存在的檔案", () => {
  const dir = "src/data/drawing-prompts";
  for (const name of jsonFiles(dir)) {
    const entry = readJson(join(dir, name));
    if (entry.preview !== "uploaded") continue; // DRAW-001～003 用本站自繪的 SVG 預覽，沒有圖片檔
    for (const key of ["imageDataUrl", "imageFullUrl"]) {
      assert.ok(entry[key]?.startsWith(SITE), `${name} ${key} 不是本站網址`);
      const file = join("public", entry[key].slice(SITE.length));
      assert.ok(existsSync(file), `${name} ${key} 找不到 ${file}`);
    }
  }
});

test("網站、styles/index.json 與資料夾的風格一致，路徑都存在", () => {
  const { items } = readJson("styles/index.json");
  const folders = readdirSync("styles", { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  const onSite = jsonFiles("src/data/style-entries").map((name) => readJson(join("src/data/style-entries", name)).id);
  assert.deepEqual(items.map((item) => item.id).sort(), folders.sort());
  assert.deepEqual(onSite.sort(), folders.sort());
  for (const item of items) {
    for (const key of ["directory", "masterPrompt", "componentBoard", "variantMapping"]) {
      assert.ok(existsSync(item[key]), `${item.id} ${key} 找不到 ${item[key]}`);
    }
  }
});

test("Markdown 的相對連結都存在", () => {
  const files = ["README.md", "AGENTS.md"];
  for (const dir of ["docs", "styles"]) {
    for (const name of readdirSync(dir, { recursive: true })) {
      if (name.endsWith(".md")) files.push(join(dir, name));
    }
  }
  for (const file of files) {
    for (const [, target] of readFileSync(file, "utf8").matchAll(/\]\((?!https?:|#)([^)#\s]+)/g)) {
      assert.ok(existsSync(join(dirname(file), target)), `${file} 的連結 ${target} 不存在`);
    }
  }
});
