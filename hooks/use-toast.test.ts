import { describe, expect, test } from "bun:test";
import { reducer, toast } from "./use-toast";

describe("use-toast reducer", () => {
  const initialState = { toasts: [] };

  test("ADD_TOAST adds a new toast to the state", () => {
    const action = {
      type: "ADD_TOAST",
      toast: { id: "1", title: "Test Toast", description: "Description" },
    } as const;

    const newState = reducer(initialState, action);

    expect(newState.toasts).toHaveLength(1);
    expect(newState.toasts[0]).toEqual(action.toast);
  });

  test("ADD_TOAST respects TOAST_LIMIT (1)", () => {
    const stateWithToast = {
      toasts: [{ id: "1", title: "Existing Toast" }],
    };

    const action = {
      type: "ADD_TOAST",
      toast: { id: "2", title: "New Toast" },
    } as const;

    const newState = reducer(stateWithToast, action);

    expect(newState.toasts).toHaveLength(1);
    expect(newState.toasts[0].id).toBe("2");
  });

  test("UPDATE_TOAST updates an existing toast", () => {
    const state = {
      toasts: [{ id: "1", title: "Original Title", description: "Original Description" }],
    };

    const action = {
      type: "UPDATE_TOAST",
      toast: { id: "1", title: "Updated Title" },
    } as const;

    const newState = reducer(state, action);

    expect(newState.toasts).toHaveLength(1);
    expect(newState.toasts[0].title).toBe("Updated Title");
    expect(newState.toasts[0].description).toBe("Original Description");
  });

  test("DISMISS_TOAST sets open to false for a specific toast", () => {
    const state = {
      toasts: [
        { id: "1", open: true },
        { id: "2", open: true },
      ],
    };

    const action = {
      type: "DISMISS_TOAST",
      toastId: "1",
    } as const;

    const newState = reducer(state, action);

    expect(newState.toasts.find((t) => t.id === "1")?.open).toBe(false);
    expect(newState.toasts.find((t) => t.id === "2")?.open).toBe(true);
  });

  test("DISMISS_TOAST sets open to false for all toasts if no id provided", () => {
    const state = {
      toasts: [
        { id: "1", open: true },
        { id: "2", open: true },
      ],
    };

    const action = {
      type: "DISMISS_TOAST",
    } as const;

    const newState = reducer(state, action);

    expect(newState.toasts.every((t) => t.open === false)).toBe(true);
  });

  test("REMOVE_TOAST removes a toast by id", () => {
    const state = {
      toasts: [
        { id: "1", title: "Toast 1" },
        { id: "2", title: "Toast 2" },
      ],
    };

    const action = {
      type: "REMOVE_TOAST",
      toastId: "1",
    } as const;

    const newState = reducer(state, action);

    expect(newState.toasts).toHaveLength(1);
    expect(newState.toasts[0].id).toBe("2");
  });

  test("REMOVE_TOAST removes all toasts if no id provided", () => {
     const state = {
      toasts: [
        { id: "1", title: "Toast 1" },
        { id: "2", title: "Toast 2" },
      ],
    };

    const action = {
      type: "REMOVE_TOAST",
    } as const;

    const newState = reducer(state, action);

    expect(newState.toasts).toHaveLength(0);
  });

  test("toast() helper returns correct object structure", () => {
    const result = toast({ title: "Helper Toast" });
    expect(typeof result.id).toBe("string");
    expect(typeof result.dismiss).toBe("function");
    expect(typeof result.update).toBe("function");
  });
});
