const baseUrl = "http://localhost:3001/anecdotes";

const getAll = async () => {
  const res = await fetch(baseUrl);

  if (!res.ok) {
    throw new Error("Failed to fetch anecdotes");
  }

  return await res.json();
};

const create = async (content) => {
  const options = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content, votes: 0 }),
  };

  const res = await fetch(baseUrl, options);

  if (!res.ok) {
    throw new Error("Failed to create anecdote");
  }

  return await res.json();
};

const update = async (id, anecdote) => {
  const options = {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(anecdote),
  };

  const res = await fetch(`${baseUrl}/${id}`, options);

  if (!res.ok) {
    throw new Error("Failed to update anecdote");
  }

  return await res.json();
};

const remove = async (id) => {
  const res = await fetch(`${baseUrl}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete anecdote");
  }

  return await res.json();
};

export default { getAll, create, update, remove };
