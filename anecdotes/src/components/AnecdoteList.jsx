import { useNotificationActions } from "../notificationStore";
import { useAnecdoteActions, useAnecdotes, useFilter } from "../store";

const AnecdoteList = () => {
  const anecdotes = useAnecdotes();
  const filter = useFilter();
  const { vote } = useAnecdoteActions();
  const { notify } = useNotificationActions();

  const handleVote = (anecdote) => {
    vote(anecdote.id);
    notify(`you voted '${anecdote.content}'`);
  };

  const visiableAnecdotes = anecdotes.filter((anecdote) =>
    anecdote.content.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div>
      {visiableAnecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}{" "}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  );
};
export default AnecdoteList;
