import { useNotificationActions } from "../notificationStore";
import { useAnecdoteActions, useAnecdotes, useFilter } from "../store";

const AnecdoteList = () => {
  const anecdotes = useAnecdotes();
  const filter = useFilter();
  const { vote, remove } = useAnecdoteActions();
  const { notify } = useNotificationActions();

  const handleVote = (anecdote) => {
    vote(anecdote.id);
    notify(`you voted '${anecdote.content}'`);
  };

  const handleDelete = (anecdote) => {
    remove(anecdote.id);
    notify(`${anecdote.content} deleted successfully`);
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
            <button onClick={() => handleVote(anecdote)}>vote</button>{" "}
            {anecdote.votes === 0 && (
              <button onClick={() => handleDelete(anecdote)}>delete</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
export default AnecdoteList;
