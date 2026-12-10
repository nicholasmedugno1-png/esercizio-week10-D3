import { OMDB_URL, OMDB_API_KEY } from "./config";

export const fetchOmdb = async (endpoint) => {
  if (!endpoint) {
    throw new Error("Endpoint mancante");
  }


  const normalizedBase = OMDB_URL.endsWith("/") ? OMDB_URL : `${OMDB_URL}/`;
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint.slice(1) : endpoint;
  const separator = cleanEndpoint.includes("?") ? "&" : "?";

  const url = `${normalizedBase}${cleanEndpoint}${separator}apikey=${OMDB_API_KEY}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Errore HTTP: ${response.status}`);
  }

 const data = await response.json();

  if (data.Response === "False") {
    const isNotFound =
      typeof data.Error === "string" &&
      data.Error.toLowerCase().includes("movie not found");

    const message =
      data.Error === "Too many results."
        ? "inserisci almeno 3 caratteri per affinare la ricerca."
        : isNotFound
          ? "Nessun Risultato trovato per la ricerca effettuata"
          : data.Error || "Nessun risultato trovato";

    throw new Error(message);
  }

  return data;
};