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
  ["src/data/components", "src/app/components/page.tsx"],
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

test("Prompt 圖片都指向 public/ 裡存在的檔案", () => {
  const dir = "src/data/drawing-prompts";
  for (const name of jsonFiles(dir)) {
    const entry = readJson(join(dir, name));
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
  const onSite = [...readFileSync("src/data/styles.ts", "utf8").matchAll(/\bid: "(STYLE-\d+)"/g)].map((m) => m[1]);
  assert.deepEqual(items.map((item) => item.id).sort(), folders.sort());
  assert.deepEqual(onSite.sort(), folders.sort());
  for (const item of items) {
    for (const key of ["directory", "masterPrompt", "componentBoard", "variantMapping"]) {
      assert.ok(existsSync(item[key]), `${item.id} ${key} 找不到 ${item[key]}`);
    }
  }
});

test("元件 Prompt：欄位齊全，模板用到的變數都有說明，擁有者還沒挑的不會被填上", () => {
  const dir = "src/data/components";
  for (const name of jsonFiles(dir)) {
    const entry = readJson(join(dir, name));
    for (const key of ["title", "author", "sourceUrl", "kindLabel", "ownerStatusNote", "license", "promptTemplate", "traitsCheckedAt"]) {
      assert.ok(typeof entry[key] === "string" && entry[key].trim(), `${name} 缺 ${key}`);
    }
    assert.ok(entry.sourceUrl.startsWith("https://"), `${name} 來源不是 https`);
    assert.ok(Array.isArray(entry.verifiedTraits) && entry.verifiedTraits.length, `${name} 沒有已查證的特徵`);
    assert.ok(Array.isArray(entry.pickedComponents), `${name} pickedComponents 要是陣列`);
    const used = [...entry.promptTemplate.matchAll(/［([^］]+)］/g)].map((m) => m[1]);
    const described = entry.templateVariables.map((v) => v.key);
    assert.deepEqual([...new Set(used)].sort(), [...described].sort(), `${name} 模板變數和說明不一致`);
  }
  const { rules } = readJson("src/data/component-rules.json");
  assert.ok(rules.length > 0, "component-rules.json 沒有規則");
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
