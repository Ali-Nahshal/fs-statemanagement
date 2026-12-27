import { useNotificationActions } from "../notificationStore";
import { useAnecdoteActions } from "../store";

const AnecdoteForm = () => {
  const { add } = useAnecdoteActions();
  const { notify } = useNotificationActions();

  const addAnecdote = (e) => {
    e.preventDefault();
    const content = e.target.anecdote.value;
    add(content);
    e.target.reset();
    notify(`successfully added new anecdote ${content}`);
  };

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addAnecdote}>
        <div>
          <input data-testid="new" name="anecdote" />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  );
};
export default AnecdoteForm;
