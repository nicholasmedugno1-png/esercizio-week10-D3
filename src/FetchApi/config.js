export const OMDB_URL = "https://www.omdbapi.com/";
export const OMDB_API_KEY = import.meta.env.VITE_API_KEY;

export const COMMENTS_URL =
  "https://striveschool-api.herokuapp.com/api/comments/";

export const COMMENTS_TOKEN = import.meta.env.VITE_API_TOKEN;

export const authHeaders = () => ({
    Authorization: `Bearer ${COMMENTS_TOKEN}`,                                                                  
});