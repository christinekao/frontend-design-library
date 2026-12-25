"use client";

import { useState } from "react";

/** 元件 Prompt 頁的即時預覽：全部是本站自己寫的 HTML／CSS，沒有複製來源的原始碼或圖片。圖片位置用漸層色塊代替。 */
const PHOTO = ["cmpv-photo-a", "cmpv-photo-b", "cmpv-photo-c", "cmpv-photo-d", "cmpv-photo-e", "cmpv-photo-f"];

function Tile() {
  return <div className="cmpv-tiles">
    {["清晨", "海岸", "山徑"].map((t, i) => <a key={t} className={`cmpv-tile ${PHOTO[i]}`} href="#" onClick={e => e.preventDefault()}>
      <span className="cmpv-tile-veil"/><span className="cmpv-tile-text"><b>{t}</b><small>一句話說明這個作品</small></span>
    </a>)}
  </div>;
}

function Overlay() {
  const [open, setOpen] = useState(false);
  return <div className={`cmpv-depth ${open ? "is-open" : ""}`}>
    <div className="cmpv-depth-stage"><b>STUDIO</b><div>{["關於", "作品", "聯絡"].map(x => <button key={x} type="button" onClick={() => setOpen(true)}>{x}</button>)}</div></div>
    {open && <div className="cmpv-depth-panel" role="dialog" aria-label="浮層內容">
      <button type="button" className="cmpv-depth-close" onClick={() => setOpen(false)} aria-label="關閉">×</button>
      <span className={`cmpv-depth-photo ${PHOTO[3]}`}/>
      <b>關於</b><p>點選單後，內容從中央浮出，背景縮小變暗。</p>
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
  const [page, setPage] = useState(1);
  return <nav className="cmpv-pages" aria-label="分頁">{[1, 2, 3].map(n => <button key={n} type="button" className={page === n ? "is-current" : ""} onClick={() => setPage(n)}>{n}</button>)}<span>…</span>{[8, 9, 10].map(n => <button key={n} type="button" className={page === n ? "is-current" : ""} onClick={() => setPage(n)}>{n}</button>)}<button type="button" className="cmpv-pages-next" onClick={() => setPage(p => Math.min(10, p + 1))}>下一頁</button></nav>;
}

function Sidebar() {
  const [open, setOpen] = useState(true);
  const [group, setGroup] = useState("作品");
  return <div className={`cmpv-side ${open ? "" : "is-closed"}`}>
    <aside><input aria-label="搜尋" placeholder="搜尋"/><strong className="cmpv-side-title">選單</strong>{["作品", "文章"].map(g => <div key={g}><button type="button" onClick={() => setGroup(group === g ? "" : g)}>{g}<i className={group === g ? "is-open" : ""}>›</i></button>{group === g && <ul><li>第一項</li><li>第二項</li></ul>}</div>)}</aside>
    <div className="cmpv-side-main"><button type="button" onClick={() => setOpen(o => !o)}>{open ? "收起側欄" : "打開側欄"}</button><p>內容區</p></div>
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
