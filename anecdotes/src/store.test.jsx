import { describe, test, expect, vi, beforeEach, afterEach } from "vitest";
import {
  renderHook,
  act,
  render,
  cleanup,
  fireEvent,
} from "@testing-library/react";
import { useAnecdotes, useAnecdoteActions } from "./store";
import anecdoteService from "./services/anecdotes";
import AnecdoteList from "./components/AnecdoteList";

vi.mock("./services/anecdotes");

describe("anecdoteStore", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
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

  test("displays only anecdotes matching the filter", async () => {
    const backendAnecdotes = [
      {
        id: "1",
        content: "Premature optimization is the root of all evil",
        votes: 5,
      },
      {
        id: "2",
        content: "Debugging is twice as hard as writing the code",
        votes: 3,
      },
      {
        id: "3",
        content: "Any fool can write code that a computer can understand",
        votes: 1,
      },
    ];

    anecdoteService.getAll.mockResolvedValue(backendAnecdotes);

    const { result } = renderHook(() => useAnecdoteActions());
    await act(async () => {
      await result.current.initialize();
      result.current.setFilter("code");
    });

    const { queryByText } = render(<AnecdoteList />);

    expect(
      queryByText("Debugging is twice as hard as writing the code"),
    ).not.toBeNull();
    expect(
      queryByText("Any fool can write code that a computer can understand"),
    ).not.toBeNull();
    expect(
      queryByText("Premature optimization is the root of all evil"),
    ).toBeNull();
  });

  test("voting increases the number of votes for an anecdote", async () => {
    const initialAnecdote = {
      id: "1",
      content: "Testing voting functionality",
      votes: 3,
    };

    anecdoteService.getAll.mockResolvedValue([initialAnecdote]);
    anecdoteService.update.mockResolvedValue({
      ...initialAnecdote,
      votes: 4,
    });

    const { result } = renderHook(() => useAnecdoteActions());
    await act(async () => {
      result.current.setFilter("");
      await result.current.initialize();
    });

    const { getByRole, findByText } = render(<AnecdoteList />);

    const voteButton = getByRole("button", { name: "vote" });
    fireEvent.click(voteButton);

    expect(await findByText(/has 4/)).toBeDefined();
    expect(anecdoteService.update).toHaveBeenCalledTimes(1);
  });
});
