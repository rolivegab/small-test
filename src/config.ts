export const SIZES = {
  small: 100,
  medium: 175,
  large: 250,
};

export const CREAMER = {
  none: 0,
  dairy: 25,
  "non-dairy": 50,
};

export const CATEGORY_MAP = {
  size: SIZES,
  creamer: CREAMER,
} as const;
