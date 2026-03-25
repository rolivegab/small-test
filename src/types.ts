import type { CATEGORY_MAP } from "./config.js";

export type Category = "size" | "creamer";

export type Option =
  | "small"
  | "medium"
  | "large"
  | "none"
  | "dairy"
  | "non-dairy";

export type Price = number;

export interface Pricer {
  (category: Category, option: Option): Price;
}

export type CategoryMap = typeof CATEGORY_MAP;
