"use client";

import { useEffect, useRef, useState } from "react";
import { pageItems } from "@/lib/component-prompt.mjs";

/** 元件 Prompt 頁的即時預覽：全部是本站自己寫的 HTML／CSS，沒有複製來源的原始碼或圖片。圖片位置用漸層色塊代替。 */
const PHOTO = ["cmpv-photo-a", "cmpv-photo-b", "cmpv-photo-c", "cmpv-photo-d", "cmpv-photo-e", "cmpv-photo-f"];

function Tile() {
  return <div className="cmpv-tiles">
    {["清晨", "海岸", "山徑"].map((t, i) => <a key={t} className={`cmpv-tile ${PHOTO[i]}`} href="#" onClick={e => e.preventDefault()}>
      <span className="cmpv-tile-veil"/><span className="cmpv-tile-text"><b>{t}</b><small>一句話說明這個作品</small></span>
    </a>)}
  </div>;
}

const OVERLAY_ITEMS = [
  { label: "關於", text: "點選單後，內容從中央浮出，背景縮小變暗。" },
  { label: "作品", text: "每個選單項目打開自己的面板，可以放一張橫幅圖和幾段文字。" },
  { label: "聯絡", text: "按 Esc、點 ×、或點面板外面都能關掉，焦點會回到剛才按的按鈕。" },
];

function Overlay() {
  const [open, setOpen] = useState<number | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  function close() { setOpen(null); openerRef.current?.focus(); }
  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab" || !panelRef.current) return;
      // 焦點留在面板裡：面板只有關閉鈕可以按
      e.preventDefault(); closeRef.current?.focus();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  const item = open === null ? null : OVERLAY_ITEMS[open];
  return <div className={`cmpv-depth ${item ? "is-open" : ""}`} onClick={e => { if (item && !panelRef.current?.contains(e.target as Node)) close(); }}>
    <div className="cmpv-depth-stage" aria-hidden={item ? true : undefined}><b>STUDIO</b><div>{OVERLAY_ITEMS.map((x, i) => <button key={x.label} type="button" tabIndex={item ? -1 : undefined} onClick={e => { e.stopPropagation(); openerRef.current = e.currentTarget; setOpen(i); }}>{x.label}</button>)}</div></div>
    {item && <div ref={panelRef} className="cmpv-depth-panel" role="dialog" aria-modal="true" aria-labelledby="cmpv-depth-title">
      <button ref={closeRef} type="button" className="cmpv-depth-close" onClick={close} aria-label="關閉">×</button>
      <span className={`cmpv-depth-photo ${PHOTO[3]}`}/>
      <b id="cmpv-depth-title">{item.label}</b><p>{item.text}</p>
    </div>}
  </div>;
}

function Spotlight() {
  return <div className="cmpv-spot"><span className={`cmpv-spot-photo ${PHOTO[1]}`}/><div className="cmpv-spot-text"><b>把一件事說清楚</b><p>一半大圖、一半文字。圖片滿版到邊，文字留足呼吸空間。</p><span className="cmpv-btn-line">了解更多</span></div></div>;
}

function Gallery() {
  return <div className="cmpv-gallery">{[0, 1, 2, 3, 4, 5].map(i => <figure key={i}><span className={PHOTO[i]}/><figcaption><b>作品 {i + 1}</b><small>一行說明</small></figcaption></figure>)}</div>;
}

function Featured() {
  return <article className="cmpv-featured"><small>2026 年 12 月 24 日</small><b>一行很大的標題</b><span className={`cmpv-featured-photo ${PHOTO[0]}`}/><p>兩三行摘要，讓人決定要不要讀下去。</p><span className="cmpv-btn-line">閱讀全文</span></article>;
}

function PostCard() {
  return <div className="cmpv-posts">{[2, 4].map((n, i) => <article key={n}><small>12 月 {20 + i} 日</small><b>文章標題 {i + 1}</b><span className={PHOTO[n]}/><p>短摘要，最多兩行。</p><span className="cmpv-btn-line">閱讀全文</span></article>)}</div>;
}

function Pagination() {
  const total = 10;
  const [page, setPage] = useState(1);
  return <nav className="cmpv-pages" aria-label="分頁">
    {pageItems(page, total).map((n, i) => n === "gap"
      ? <span key={`gap-${i}`} aria-hidden="true">…</span>
      : <button key={n} type="button" className={page === n ? "is-current" : ""} aria-current={page === n ? "page" : undefined} aria-label={`第 ${n} 頁`} onClick={() => setPage(n)}>{n}</button>)}
    <button type="button" className="cmpv-pages-next" disabled={page === total} onClick={() => setPage(p => Math.min(total, p + 1))}>下一頁 ›</button>
  </nav>;
}

function Sidebar() {
  const [open, setOpen] = useState(true);
  const [group, setGroup] = useState("作品");
  return <div className={`cmpv-side ${open ? "" : "is-closed"}`}>
    <nav id="cmpv-side-nav" aria-label="側欄選單" inert={!open || undefined}><input aria-label="搜尋" placeholder="搜尋"/><strong className="cmpv-side-title">選單</strong>{["作品", "文章"].map(g => <div key={g}><button type="button" aria-expanded={group === g} aria-controls={`cmpv-side-${g}`} onClick={() => setGroup(group === g ? "" : g)}>{g}<i className={group === g ? "is-open" : ""} aria-hidden="true">›</i></button>{group === g && <ul id={`cmpv-side-${g}`}><li>第一項</li><li>第二項</li></ul>}</div>)}</nav>
    <div className="cmpv-side-main"><button type="button" aria-expanded={open} aria-controls="cmpv-side-nav" onClick={() => setOpen(o => !o)}>{open ? "收起側欄" : "打開側欄"}</button><p>內容區</p></div>
  </div>;
}

function BrutalButton() {
  return <div className="cmpv-brutal-row"><button type="button" className="cmpv-brutal">開始使用</button><button type="button" className="cmpv-brutal is-alt">看範例</button></div>;
}

function BrutalBadge() {
  return <div className="cmpv-brutal-row">{["新上架", "限時", "已完成"].map((t, i) => <span key={t} className={`cmpv-badge cmpv-badge-${i}`}>{t}</span>)}</div>;
}

function DoodleForm() {
  return <form className="cmpv-doodle" onSubmit={e => e.preventDefault()}><label>名字<input placeholder="你的名字"/></label><label className="cmpv-doodle-check"><input type="checkbox"/> 寄給我更新</label><button type="submit">送出</button></form>;
}

const PREVIEWS: Record<string, () => React.JSX.Element> = {
  tile: Tile, overlay: Overlay, spotlight: Spotlight, gallery: Gallery, featured: Featured, postcard: PostCard,
  pagination: Pagination, sidebar: Sidebar, brutalButton: BrutalButton, brutalBadge: BrutalBadge, doodleForm: DoodleForm,
};

export const PREVIEW_KEYS = Object.keys(PREVIEWS);

export function ComponentPreview({ previewKey }: { previewKey: string }) {
  const Preview = PREVIEWS[previewKey];
  return <div className="cmpv-frame">{Preview ? <Preview/> : <p className="cmpv-missing">這個元件還沒有預覽。</p>}</div>;
}
