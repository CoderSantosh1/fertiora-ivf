import json from "./data.json";
import type { SiteData } from "./types";

// Single source of truth for all website content. Edit data.json.
export const data: SiteData = json;
export const { common, shared, pages } = data;
export type * from "./types";
