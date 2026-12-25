"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Archive, Blocks, BookImage, Check, Copy, Heart, ShieldCheck, SwatchBook } from "lucide-react";
import comp001 from "@/data/components/COMP-001.json";
import comp002 from "@/data/components/COMP-002.json";
import comp003 from "@/data/components/COMP-003.json";
import comp004 from "@/data/components/COMP-004.json";
import comp005 from "@/data/components/COMP-005.json";
import comp006 from "@/data/components/COMP-006.json";
import comp007 from "@/data/components/COMP-007.json";
import comp008 from "@/data/components/COMP-008.json";
import comp009 from "@/data/components/COMP-009.json";
import comp010 from "@/data/components/COMP-010.json";
import comp011 from "@/data/components/COMP-011.json";
import componentRules from "@/data/component-rules.json";
import componentSources from "@/data/component-sources.json";
import { ComponentPreview } from "@/components/component-previews/ComponentPreview";
import "../resources/resources.css";
import "./components.css";

/** 小元件收藏：每個元件一個 JSON（src/data/components/COMP-*.json），附即時預覽和可複製的 Prompt 模板。 */
type ComponentEntry = {
  id: string;
  name: string;
  type: string;
  typeLabel: string;
  sourceId: string;
  status: string;
  liked: boolean;
  basedOn: string;
  description: string;
  keep: string[];
  useWhen: string[];
  previewKey: string;
  promptTemplate: string;
  templateVariables: { key: string; description: string }[];
  createdAt: string;
  updatedAt?: string;
};
type Source = { id: string; title: string; author: string; url: string; demoUrl?: string; kind: string; license: string; licenseUrl: string; licenseDeedUrl?: string; attribution: string; ownerLiked: boolean };

const components: ComponentEntry[] = [comp001, comp002, comp003, comp004, comp005, comp006, comp007, comp008, comp009, comp010, comp011];
const sources: Source[] = componentSources.sources;
const sourceOf = (id: string) => sources.find(s => s.id === id);
/** 瀏覽器本機的「喜歡」標記；只存在這個瀏覽器，改名會讓標記消失。 */
const LIKES_KEY = "design-archive-component-likes-v1";

function fullPrompt(entry: ComponentEntry): string {
  return `${entry.promptTemplate}\n\n每次都要守的要求：\n${componentRules.rules.map(r => "- " + r).join("\n")}`;
}

export default function ComponentPromptsPage() {
  const [copied, setCopied] = useState("");
  const [likes, setLikes] = useState<string[]>([]);
  const [filter, setFilter] = useState("all");
  useEffect(() => {
    try { const saved = JSON.parse(window.localStorage.getItem(LIKES_KEY) || "[]"); if (Array.isArray(saved)) setLikes(saved.filter((x): x is string => typeof x === "string")); }
    catch { setLikes([]); }
  }, []);
  function toggleLike(id: string) {
    setLikes(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try { window.localStorage.setItem(LIKES_KEY, JSON.stringify(next)); } catch { /* 存不進去時只留在畫面上 */ }
      return next;
    });
  }
  const isLiked = (c: ComponentEntry) => c.liked || likes.includes(c.id);
  async function copy(key: string, text: string) {
    try { await navigator.clipboard.writeText(text); setCopied(key); window.setTimeout(() => setCopied(""), 2200); }
    catch { setCopied(""); }
  }
  const types = useMemo(() => [...new Map(components.map(c => [c.type, c.typeLabel])).entries()], []);
  const visible = components.filter(c => filter === "all" || (filter === "liked" ? isLiked(c) : c.type === filter));
  const likedIds = components.filter(isLiked).map(c => `${c.id} ${c.name}`);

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
        <div className="res-headline"><div><h1>Point at one.<br/><em>Say &ldquo;like this&rdquo;.</em></h1><p>從網站範本裡拆出來的小元件：按鈕、卡片、導覽、表單。每個都能直接試，附一段可以複製給 AI 的 Prompt。按愛心標出喜歡的，之後就指著它說「照這個做」。</p></div><div className="res-collection-count">{String(components.length).padStart(2, "0")}<small>COMPONENTS</small></div></div>
      </header>
      <section className="cmp-rules" aria-label="每次都要守的要求">
        <strong>每次都要守的要求</strong>
        <ul>{componentRules.rules.map(rule => <li key={rule}><Check size={13}/>{rule}</li>)}</ul>
        <p>複製任何一個 Prompt 時，這幾條會自動接在後面。</p>
      </section>
      <section className="res-controls cmp-controls" aria-label="篩選元件">
        <div className="res-filters">
          <button type="button" className={filter === "all" ? "active" : ""} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>全部</button>
          <button type="button" className={filter === "liked" ? "active" : ""} aria-pressed={filter === "liked"} onClick={() => setFilter("liked")}>我喜歡的 {likedIds.length}</button>
          {types.map(([key, label]) => <button type="button" key={key} className={filter === key ? "active" : ""} aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>)}
        </div>
        <button type="button" className="cmp-copy-likes" disabled={!likedIds.length} onClick={() => void copy("likes", `我喜歡的元件：${likedIds.join("、")}`)}><Copy size={13}/> {copied === "likes" ? "已複製" : "複製我喜歡的清單"}</button>
      </section>
      <section className="cmp-grid" aria-label="元件">
        {visible.map(entry => { const src = sourceOf(entry.sourceId); const liked = isLiked(entry); return <article key={entry.id} id={entry.id} className="cmp-card">
          <ComponentPreview previewKey={entry.previewKey}/>
          <div className="cmp-card-body">
            <div className="res-item-kicker"><span>{entry.id} · {entry.typeLabel}</span><span>{entry.status === "candidate" ? "候選" : "已收錄"}</span></div>
            <div className="cmp-card-title"><h2>{entry.name}</h2><button type="button" className={`cmp-like ${liked ? "is-liked" : ""}`} aria-pressed={liked} aria-label={liked ? "取消喜歡" : "標記喜歡"} onClick={() => toggleLike(entry.id)} disabled={entry.liked}><Heart size={17}/></button></div>
            <p className="cmp-desc">{entry.description}</p>
            <p className="cmp-use"><strong>適合</strong>{entry.useWhen.join("、")}</p>
            {src && <p className="cmp-source">來自 <a href={src.demoUrl || src.url} target="_blank" rel="noopener noreferrer">{src.author}・{src.title} <ArrowUpRight size={12}/></a></p>}
            <p className="cmp-basis">{entry.basedOn}</p>
            <details className="cmp-prompt">
              <summary>Prompt 模板</summary>
              <pre>{entry.promptTemplate}</pre>
              <dl>{entry.templateVariables.map(v => <div key={v.key}><dt>［{v.key}］</dt><dd>{v.description}</dd></div>)}</dl>
            </details>
            <button type="button" className="cmp-copy" onClick={() => void copy(entry.id, fullPrompt(entry))}><Copy size={13}/> {copied === entry.id ? "已複製" : "複製 Prompt"}</button>
          </div>
        </article>; })}
        {visible.length === 0 && <div className="res-empty">還沒有標記喜歡的元件。<button type="button" onClick={() => setFilter("all")}>看全部</button></div>}
      </section>
      <section className="cmp-sources" aria-label="學習用的網站範本">
        <h2>學習用的網站範本</h2>
        <p>元件是從這些範本拆出來的。預覽和 Prompt 都是本站自己寫的，沒有複製它們的原始碼或圖片。照著做出成品時，記得放上下面的署名（HTML5 UP 的範本是 CC BY 3.0，一定要署名）。</p>
        <ul>{sources.map(s => <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.author}・{s.title} <ArrowUpRight size={12}/></a><span>{s.ownerLiked ? "你說過喜歡" : "新找來學習"}</span><small><ShieldCheck size={12}/> {s.license} <a href={s.licenseUrl} target="_blank" rel="noopener noreferrer">授權頁</a>{s.licenseDeedUrl && <> · <a href={s.licenseDeedUrl} target="_blank" rel="noopener noreferrer">CC BY 3.0 條款</a></>}</small><small className="cmp-attribution">署名：{s.attribution}</small></li>)}</ul>
        <small className="cmp-checked">授權和描述在 {componentSources.checkedAt} 查過官方頁面。</small>
      </section>
      <footer>DESIGN ARCHIVE <span>COMPONENT PROMPTS / 小元件與 Prompt 模板 · GitHub JSON · 部分元件設計參考 <a href="https://html5up.net" target="_blank" rel="noopener noreferrer">HTML5 UP</a>（CC BY 3.0）</span><span>2026</span></footer>
    </main>
  </div>;
}
