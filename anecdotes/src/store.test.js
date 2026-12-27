import { describe, test, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useAnecdotes, useAnecdoteActions } from "./store";
import anecdoteService from "./services/anecdotes";

vi.mock("./services/anecdotes");

describe("anecdoteStore", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("initializes state with anecdotes returned by the backend", async () => {
    const backendAnecdotes = [
      { id: "1", content: "First anecdote", votes: 2 },
      { id: "2", content: "Second anecdote", votes: 5 },
    ];

    anecdoteService.getAll.mockResolvedValue(backendAnecdotes);

    const { result } = renderHook(() => ({
      anecdotes: useAnecdotes(),
      actions: useAnecdoteActions(),
    }));

    await act(async () => {
      await result.current.actions.initialize();
    });

    expect(result.current.anecdotes).toHaveLength(2);
    expect(result.current.anecdotes).toEqual([
      { id: "2", content: "Second anecdote", votes: 5 },
      { id: "1", content: "First anecdote", votes: 2 },
    ]);
  });
});
