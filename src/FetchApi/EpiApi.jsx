import { COMMENTS_URL, authHeaders } from "./config";

export const fetchComments = async () => {
  const res = await fetch(COMMENTS_URL, {
    headers: authHeaders(),
  });
  if (!res.ok) {
    throw new Error(`Errore nel caricamento dei commenti (${res.status})`);
  }
  return res.json();
};


export const postComment = async ({ comment, rate, elementId }) => {
  const res = await fetch(COMMENTS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify({
      comment,
      rate: Number(rate),
      elementId,
    }),
  });
  if (!res.ok) {
    throw new Error(`Errore nell'invio del commento (${res.status})`);
  }
  return res.json();
};


export const deleteComment = async (commentId) => {
  const res = await fetch(`${COMMENTS_URL}${commentId}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok) {
    throw new Error(`Errore nell'eliminazione del commento (${res.status})`);
  }
  return res.json();
};