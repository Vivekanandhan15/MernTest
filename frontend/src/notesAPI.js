import BASE_URL from "./config";

export const fetchNotes = async () => {
  const res = await fetch(`${BASE_URL}/notes`);
  return res.json();
};

export const createNote = async (title, content) => {
  await fetch(`${BASE_URL}/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, content }),
  });
};