import { mock } from "bun:test";

mock.module("react", () => {
  return {
    useState: () => [],
    useEffect: () => {},
    // add other exports if necessary
  };
});
