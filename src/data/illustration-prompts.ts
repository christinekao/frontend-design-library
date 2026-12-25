import draw001 from "./drawing-prompts/DRAW-001.json";
import draw002 from "./drawing-prompts/DRAW-002.json";
import draw003 from "./drawing-prompts/DRAW-003.json";
import draw004 from "./drawing-prompts/DRAW-004.json";
import draw005 from "./drawing-prompts/DRAW-005.json";
import draw006 from "./drawing-prompts/DRAW-006.json";

/** Prompt-collection records：資料在 drawing-prompts/*.json。DRAW-001～003 的預覽是本站自繪的 SVG，不是 AI 生成的圖。 */
export type IllustrationPreview = "pastel-cat" | "paper-cafe" | "isometric-desk" | "white-doodle" | "uploaded";
export type IllustrationPromptEntry = {
  id: string;
  title: string;
  description: string;
  prompt: string;
  negativePrompt: string;
  tags: string[];
  model: string;
  aspectRatio: string;
  notes: string;
  imageDataUrl: string;
  imageFullUrl?: string;
  imageOriginalDimensions?: string;
  previewQualityNote?: string;
  promptType?: "template" | "prompt";
  templateVariables?: {key: string; description: string}[];
  preview: IllustrationPreview;
  sourceUrl: string;
  createdAt: string;
  origin: "example" | "local";
};
export const ILLUSTRATION_EXAMPLES: IllustrationPromptEntry[] = [
  { ...draw001, preview: draw001.preview as IllustrationPreview, origin: "example" },
  { ...draw002, preview: draw002.preview as IllustrationPreview, origin: "example" },
  { ...draw003, preview: draw003.preview as IllustrationPreview, origin: "example" },
  { ...draw004, preview: "uploaded", origin: "example" },
  { ...draw005, preview: "uploaded", origin: "example" },
  { ...draw006, preview: "uploaded", origin: "example", promptType: "template" }
];
