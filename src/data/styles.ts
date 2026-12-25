import { makeStyle001Prompt } from "./style001-variants";
import style001 from "./style-entries/STYLE-001.json";

export type PaletteColor = { name: string; hex: string };
export type UiComponent = { name: string; summary: string; useCase: string };
export type StyleEntry = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  sourceName: string;
  sourceUrl: string;
  sourceVerified: boolean;
  tags: string[];
  palette: PaletteColor[];
  components: UiComponent[];
  features: string[];
  applications: string[];
  images: string[];
  notes: string;
  favoriteElements: string[];
  createdAt: string;
  origin: "curated" | "local";
};

// 精選風格的資料在 style-entries/*.json。參考截圖是使用者的私人素材，只在瀏覽器本機加入，
// 不要把第三方截圖 commit 進這個公開的 GitHub Pages repo（images 保持空陣列）。
export const exampleStyle: StyleEntry = { ...style001, origin: "curated" };

export const curatedStyles: StyleEntry[] = [exampleStyle];

export function getStylePrompt(style: StyleEntry): string {
  if (style.id === "STYLE-001") return makeStyle001Prompt("請先依我的專案需求決定全新主題", "依照正在開發的實際產品需求，轉譯這套設計語言；不要沿用旅遊原文案。");
  const colors = style.palette.map(c => `${c.name}: ${c.hex}`).join(", ");
  const components = style.components.map(c => `${c.name} (${c.summary})`).join("、");
  return `你是資深 Frontend Engineer 與 UI Designer。請參考我的 Design Archive 收藏 ${style.id}「${style.title}」，替目前專案設計合適的 UI。\n\n這是參考風格，不要求逐像素複製其他作者的作品，也不代表我已確認喜歡其中所有細節。\n\n特徵：${style.features.join("、") || style.description}\n建議色彩（若來自截圖則為推估）：${colors || "未提供"}\n可借用的 UI Pattern：${components || "未提供"}\n適合情境：${style.applications.join("、") || "請依需求判斷"}\n來源：${style.sourceName}（${style.sourceUrl || "未提供"}）\n\n請依專案目的挑選元件，重視資訊層級、響應式設計、可及性和效能。先提出頁面區塊與重用元件，再實作。不要擅自把整個專案都改為這種風格。`;
}
