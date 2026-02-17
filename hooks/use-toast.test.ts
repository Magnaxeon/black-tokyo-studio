import { expect, test, describe } from "bun:test";
import { reducer, type State, type Action } from "./use-toast";

// We can infer ToasterToast from State
type ToasterToast = State["toasts"][0];

// Mocking the toast object
const mockToast: ToasterToast = {
  id: "1",
  title: "Test Toast",
  description: "This is a test toast",
  open: true,
};

describe("useToast reducer", () => {
  test("should add a toast", () => {
    const initialState: State = { toasts: [] };
    const action: Action = { type: "ADD_TOAST", toast: mockToast };
    const newState = reducer(initialState, action);
    expect(newState.toasts).toHaveLength(1);
    expect(newState.toasts[0]).toEqual(mockToast);
  });

  test("should update a toast", () => {
    const initialState: State = { toasts: [mockToast] };
    const action: Action = {
      type: "UPDATE_TOAST",
      toast: { id: "1", title: "Updated Title" },
    };
    const newState = reducer(initialState, action);
    expect(newState.toasts).toHaveLength(1);
    expect(newState.toasts[0].title).toBe("Updated Title");
    expect(newState.toasts[0].description).toBe("This is a test toast");
  });

  test("should dismiss a toast", () => {
    const initialState: State = { toasts: [mockToast] };
    const action: Action = { type: "DISMISS_TOAST", toastId: "1" };
    const newState = reducer(initialState, action);
    expect(newState.toasts[0].open).toBe(false);
  });

  test("should dismiss all toasts if no id provided", () => {
    const toast1 = { ...mockToast, id: "1", open: true };
    const toast2 = { ...mockToast, id: "2", open: true };
    const initialState: State = { toasts: [toast1, toast2] };
    const action: Action = { type: "DISMISS_TOAST" };
    const newState = reducer(initialState, action);
    expect(newState.toasts[0].open).toBe(false);
    expect(newState.toasts[1].open).toBe(false);
  });

  test("should remove a toast", () => {
    const initialState: State = { toasts: [mockToast] };
    const action: Action = { type: "REMOVE_TOAST", toastId: "1" };
    const newState = reducer(initialState, action);
    expect(newState.toasts).toHaveLength(0);
  });

  test("should remove all toasts if no id provided", () => {
    const toast1 = { ...mockToast, id: "1" };
    const toast2 = { ...mockToast, id: "2" };
    const initialState: State = { toasts: [toast1, toast2] };
    const action: Action = { type: "REMOVE_TOAST" };
    const newState = reducer(initialState, action);
    expect(newState.toasts).toHaveLength(0);
  });

  test("should respect toast limit", () => {
    const toast1 = { ...mockToast, id: "1" };
    const toast2 = { ...mockToast, id: "2" };
    const initialState: State = { toasts: [toast1] };
    const action: Action = { type: "ADD_TOAST", toast: toast2 };
    const newState = reducer(initialState, action);
    expect(newState.toasts).toHaveLength(1);
    expect(newState.toasts[0].id).toBe("2");
  });
});
