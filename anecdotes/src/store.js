import { create } from "zustand";
import anecdoteService from "./services/anecdotes";

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: "",
  actions: {
    vote: async (id) => {
      const anecdote = get().anecdotes.find((a) => a.id === id);
      const updated = await anecdoteService.update(id, {
        ...anecdote,
        votes: anecdote.votes + 1,
      });
      set((state) => ({
        anecdotes: state.anecdotes
          .map((anecdote) => (anecdote.id === id ? updated : anecdote))
          .toSorted((a, b) => b.votes - a.votes),
      }));
    },
    add: async (anecdote) => {
      const newAnecdote = await anecdoteService.create(anecdote);
      set((state) => ({
        anecdotes: [...state.anecdotes.concat(newAnecdote)],
      }));
    },
    remove: async (id) => {
      await anecdoteService.remove(id);
      set((state) => ({
        anecdotes: state.anecdotes.filter((a) => a.id !== id),
      }));
    },
    setFilter: (filter) => set({ filter }),
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll();
      set({
        anecdotes: anecdotes.toSorted((a, b) => b.votes - a.votes),
      });
    },
  },
}));

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes);
export const useFilter = () => useAnecdoteStore((state) => state.filter);
export const useAnecdoteActions = () =>
  useAnecdoteStore((state) => state.actions);
