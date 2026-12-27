import { describe, test, expect, vi, beforeEach } from "vitest";
import { renderHook, act, render } from "@testing-library/react";
import { useAnecdotes, useAnecdoteActions } from "./store";
import anecdoteService from "./services/anecdotes";
import AnecdoteList from "./components/AnecdoteList";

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

  test("renders anecdotes sorted by votes in descending order", async () => {
    const unsortedAnecdotes = [
      { id: "1", content: "Lowest votes anecdote", votes: 1 },
      { id: "2", content: "Highest votes anecdote", votes: 10 },
      { id: "3", content: "Middle votes anecdote", votes: 5 },
    ];

    anecdoteService.getAll.mockResolvedValue(unsortedAnecdotes);

    const { result } = renderHook(() => useAnecdoteActions());
    await act(async () => {
      await result.current.initialize();
    });

    const { getAllByText } = render(<AnecdoteList />);

    const voteTexts = getAllByText(/has \d+/).map((el) => el.textContent);

    expect(voteTexts[0]).toContain("has 10");
    expect(voteTexts[1]).toContain("has 5");
    expect(voteTexts[2]).toContain("has 1");
  });
});
