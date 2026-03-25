import { CREAMER, SIZES } from "./config.js";
import type { Category, CategoryMap, Option, Price, Pricer } from "./types.js";
import { validate } from "./validation.js";

export const createPricer = (initialState?: {
  size: keyof CategoryMap["size"] | null;
  creamer: keyof CategoryMap["creamer"] | null;
}): Pricer => {
  let state: {
    size: keyof CategoryMap["size"] | null;
    creamer: keyof CategoryMap["creamer"] | null;
  } = initialState ?? {
    size: null,
    creamer: null,
  };

  /**
   * We explicitly called this "MUTATE" to highlight that this function is responsible for mutating the state of the order.
   * It takes in the next state and assigns it to the current state variable.
   */
  function mutateState(nextState: typeof state) {
    state = nextState;
  }

  /**
   * This calculates the price based on the current state of the order. It looks up the price for the selected size and creamer from the configuration and sums them up.
   * The total price is then divided by 100 to convert it from cents to dollars.
   */
  function calculatePrice() {
    const sizePrice = state.size ? SIZES[state.size] : 0;
    const creamerPrice = state.creamer ? CREAMER[state.creamer] : 0;

    return (sizePrice + creamerPrice) / 100;
  }

  /**
   * This function takes in a category and an option, validates the input, updates the state of the order based on the category, and then calculates and returns the latest price.
   * If the category is "size", it updates the size and resets the creamer to null. If the category is "creamer", it updates the creamer while keeping the size unchanged.
   * After updating the state, it calls calculatePrice to get the current price of the order.
   */
  return (category: Category, option: Option): Price => {
    const selection = validate(category, option);

    if (selection.category === "size") {
      mutateState({
        size: selection.option,
        creamer: null,
      });
    } else {
      mutateState({
        ...state,
        creamer: selection.option,
      });
    }

    return calculatePrice();
  };
};
