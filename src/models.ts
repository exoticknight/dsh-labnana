export const ASPECT_RATIOS = ["1:1", "2:3", "3:2", "3:4", "4:3", "9:16", "16:9", "21:9", "1:4", "4:1", "1:8", "8:1"];
export const GPT_IMAGE_2_OFFICIAL = "gpt-image-2-official";

interface ModelMeta {
  provider: "google" | "openai" | "alibaba" | "bytedance";
  credits: Partial<Record<"1K" | "2K" | "4K", number>>;
  maxRef: number;
  sizes: string[];
  aspectRatios?: string[];
  refNo4k?: true;
}

// 模型元数据：provider 映射、积分（1K/2K/4K）、参考图上限、可用尺寸
const GPT_IMAGE_RATIOS = ["1:1", "2:3", "3:2", "3:4", "4:3", "4:5", "5:4", "9:16", "16:9", "21:9"];
const WAN_RATIOS = ["1:1", "3:4", "4:3", "9:16", "16:9"];
export const MODELS: Record<string, ModelMeta> = {
  "gemini-3-pro-image": { provider: "google", credits: { "1K": 15, "2K": 15, "4K": 30 }, maxRef: 14, sizes: ["1K", "2K", "4K"] },
  "gemini-3.1-flash-image": { provider: "google", credits: { "1K": 10, "2K": 10, "4K": 20 }, maxRef: 14, sizes: ["1K", "2K", "4K"] },
  "gpt-image-2": { provider: "openai", credits: { "1K": 4, "2K": 6, "4K": 10 }, maxRef: 4, sizes: ["1K", "2K", "4K"] },
  [GPT_IMAGE_2_OFFICIAL]: { provider: "openai", credits: {}, maxRef: 4, sizes: ["1K", "2K", "4K"], aspectRatios: GPT_IMAGE_RATIOS },
  "gpt-image-2.5-flare": { provider: "openai", credits: {}, maxRef: 4, sizes: ["1K", "2K", "4K"], aspectRatios: GPT_IMAGE_RATIOS },
  "gpt-image-2.5-sunburst": { provider: "openai", credits: {}, maxRef: 4, sizes: ["1K", "2K", "4K"], aspectRatios: GPT_IMAGE_RATIOS },
  "gpt-image-2.6": { provider: "openai", credits: { "1K": 4, "2K": 6, "4K": 10 }, maxRef: 4, sizes: ["1K", "2K", "4K"], aspectRatios: GPT_IMAGE_RATIOS },
  "wan2.7-image-pro": { provider: "alibaba", credits: { "1K": 6, "2K": 8, "4K": 12 }, maxRef: 9, sizes: ["1K", "2K", "4K"], aspectRatios: WAN_RATIOS, refNo4k: true },
  "wan2.7-image": { provider: "alibaba", credits: { "1K": 4, "2K": 6 }, maxRef: 9, sizes: ["1K", "2K"], aspectRatios: WAN_RATIOS },
  "seedream-5-0-pro": { provider: "bytedance", credits: { "1K": 6, "2K": 15 }, maxRef: 10, sizes: ["1K", "2K"] },
  "seedream-5-5": { provider: "bytedance", credits: { "1K": 6, "2K": 15 }, maxRef: 10, sizes: ["1K", "2K"], aspectRatios: ASPECT_RATIOS },
};

export const IMAGE_SIZES = ["1K", "2K", "4K"];

export function getModel(model: string): ModelMeta | undefined {
  return Object.prototype.hasOwnProperty.call(MODELS, model) ? MODELS[model] : undefined;
}

export const sizesFor = (model: string) => getModel(model)?.sizes ?? IMAGE_SIZES;
export const ratiosFor = (model: string) => getModel(model)?.aspectRatios ?? ASPECT_RATIOS;

// Older versions let Wan persist ratios its API rejects. Repair only the effective default.
export function effectiveDefaultRatio(model: string, ratio = "1:1"): string {
  return getModel(model)?.aspectRatios === WAN_RATIOS && ratio !== "auto" && !WAN_RATIOS.includes(ratio) ? "1:1" : ratio;
}
