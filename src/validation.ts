import { CATEGORY_MAP } from "./config.js";
import type { CategoryMap } from "./types.js";

/**
 * Ok... That's a bit fancy, but it was required in order to no change interface types, if this was a strictly requirement, so here is the solution
 * Basically, this function takes in a category and an option, checks if the option is valid for the given category, and if it is, it returns an object with the category and option.
 * If the option is not valid, it throws an error.
 */
export function validate<K extends keyof CategoryMap>(
  category: K,
  option: string,
): { category: K; option: Extract<keyof CategoryMap[K], string> } {
  const options = CATEGORY_MAP[category];

  const isValidOption = (
    opt: string,
  ): opt is Extract<keyof CategoryMap[K], string> => {
    return opt in options;
  };

  if (isValidOption(option)) {
    return { category, option };
  }

  throw new Error(`Invalid option ${option} for ${category}`);
}
