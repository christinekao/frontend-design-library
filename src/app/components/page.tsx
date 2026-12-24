"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Archive, Blocks, BookImage, Check, Copy, ShieldCheck, SwatchBook } from "lucide-react";
import comp001 from "@/data/components/COMP-001.json";
import comp002 from "@/data/components/COMP-002.json";
import comp003 from "@/data/components/COMP-003.json";
import comp004 from "@/data/components/COMP-004.json";
import comp005 from "@/data/components/COMP-005.json";
import comp006 from "@/data/components/COMP-006.json";
import componentRules from "@/data/component-rules.json";
import "../resources/resources.css";
import "./components.css";

/** 擁有者喜歡的元件來源與可重用的 Prompt 模板。資料在 src/data/components/*.json。 */
type ComponentEntry = {
  id: string;
  title: string;
  author: string;
  sourceUrl: string;
  kind: string;
  kindLabel: string;
  ownerStatus: string;
  ownerStatusNote: string;
  pickedComponents: string[];
  verifiedTraits: string[];
  traitsCheckedAt: string;
  fitsFor: string[];
  fitsForNote: string;
  license: string;
  promptTemplate: string;
  templateVariables: { key: string; description: string }[];
  createdAt: string;
};

const components: ComponentEntry[] = [comp001, comp002, comp003, comp004, comp005, comp006];

function fullPrompt(entry: ComponentEntry): string {
  const picked = entry.pickedComponents.length ? `\n\n我挑過要保留的元件：\n${entry.pickedComponents.map(c => "- " + c).join("\n")}` : "";
  return `${entry.promptTemplate}${picked}\n\n每次都要守的要求：\n${componentRules.rules.map(r => "- " + r).join("\n")}`;
}

export default function ComponentPromptsPage() {
  const [copiedId, setCopiedId] = useState("");
  async function copy(entry: ComponentEntry) {
    try { await navigator.clipboard.writeText(fullPrompt(entry)); setCopiedId(entry.id); window.setTimeout(() => setCopiedId(""), 2200); }
    catch { setCopiedId(""); }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <Link href="/" className="brand" aria-label="返回 Design Archive"><span className="brand-logo">D<span>.</span></span><span>DESIGN<br/>ARCHIVE</span></Link>
      <div className="sidebar-group">
        <span className="sidebar-label">YOUR LIBRARY</span>
        <Link className="side-link" href="/"><Archive size={18}/> 前端風格收藏</Link>
        <Link className="side-link current" href="/components/" aria-current="page"><Blocks size={18}/> 元件 Prompt <span className="side-count">{components.length}</span></Link>
        <Link className="side-link" href="/prompts/"><BookImage size={18}/> AI 繪圖 Prompt</Link>
        <Link className="side-link" href="/resources/"><SwatchBook size={18}/> 設計資源</Link>
      </div>
    </aside>
    <main className="main-content res-main">
      <div className="topbar"><Link className="res-back" href="/"><ArrowLeft size={16}/> 返回收藏首頁</Link><span className="topbar-status"><span className="status-dot"/> GITHUB VERSIONED</span></div>
      <header className="res-heading">
        <span className="eyebrow">DESIGN ARCHIVE / COMPONENT PROMPTS</span>
        <div className="res-headline"><div><h1>Point at one.<br/><em>Say &ldquo;like this&rdquo;.</em></h1><p>喜歡過的版型和元件庫，每個都附一段可以直接複製給 AI 的 Prompt 模板。換掉［ ］裡的內容，就不用每次從頭描述想要的樣子。</p></div><div className="res-collection-count">{String(components.length).padStart(2, "0")}<small>SOURCES</small></div></div>
      </header>
      <section className="cmp-rules" aria-label="每次都要守的要求">
        <strong>每次都要守的要求</strong>
        <ul>{componentRules.rules.map(rule => <li key={rule}><Check size={13}/>{rule}</li>)}</ul>
        <p>複製任何一個 Prompt 時，這幾條會自動接在後面。</p>
      </section>
      <section className="res-list" aria-label="元件 Prompt 收藏">
        {components.map(entry => <article key={entry.id} className="res-item cmp-item" id={entry.id}>
          <div className="res-info">
            <div className="res-item-kicker"><span>{entry.id}</span><span>{entry.kindLabel}</span></div>
            <h2>{entry.title}</h2>
            <h3>{entry.author}</h3>
            <div className="cmp-picked">
              <strong>你挑的元件</strong>
              {entry.pickedComponents.length
                ? <ul>{entry.pickedComponents.map(c => <li key={c}>{c}</li>)}</ul>
                : <p>還沒挑。{entry.ownerStatusNote}</p>}
            </div>
            <div className="res-features"><strong>來源已知的特徵（{entry.traitsCheckedAt} 查官方頁面）</strong><ul>{entry.verifiedTraits.map(t => <li key={t}><Check size={13}/>{t}</li>)}</ul></div>
            <div className="res-tags">{entry.fitsFor.map(f => <span key={f}>{f}</span>)}<span className="cmp-note">{entry.fitsForNote}</span></div>
            <div className="res-cli cmp-prompt">
              <div><strong>Prompt 模板</strong><button type="button" onClick={() => void copy(entry)}><Copy size={12}/> {copiedId === entry.id ? "已複製" : "複製 Prompt"}</button></div>
              <pre>{entry.promptTemplate}</pre>
              <dl>{entry.templateVariables.map(v => <div key={v.key}><dt>［{v.key}］</dt><dd>{v.description}</dd></div>)}</dl>
            </div>
            <div className="res-item-actions"><a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer" className="res-open">看原始來源 <ArrowUpRight size={15}/></a></div>
          </div>
          <div className="res-rights"><ShieldCheck size={17}/><span>授權：{entry.license}只參考設計語言，用自己的程式重做，不複製原始碼、圖片或文案。</span></div>
        </article>)}
      </section>
      <footer>DESIGN ARCHIVE <span>COMPONENT PROMPTS / 元件與 Prompt 模板 · GitHub JSON</span><span>2026</span></footer>
    </main>
  </div>;
}
