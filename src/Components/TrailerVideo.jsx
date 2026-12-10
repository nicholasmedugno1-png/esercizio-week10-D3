import { useEffect, useState } from "react";

const YT_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const trailerCache = new Map();

function TrailerVideo({ title = "", year = "" }) {
  const [videoId, setVideoId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setVideoId(null);
      return;
    }

    const query = `${cleanTitle} ${year} trailer`.trim();
    const cacheKey = query.toLowerCase();

    if (trailerCache.has(cacheKey)) {
      setVideoId(trailerCache.get(cacheKey));
      setLoading(false);
      return;
    }

    if (!YT_API_KEY) {
      setVideoId(null);
      return;
    }

    let cancelled = false;

    const loadTrailer = async () => {
      try {
        setLoading(true);
        const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=1&q=${encodeURIComponent(
          query
        )}&key=${YT_API_KEY}`;
        const res = await fetch(url);
        const data = await res.json();
        const foundId = data.items?.[0]?.id?.videoId || null;

        trailerCache.set(cacheKey, foundId);

        if (!cancelled) {
          setVideoId(foundId);
        }
      } catch {
        if (!cancelled) {
          setVideoId(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadTrailer();

    return () => {
      cancelled = true;
    };
  }, [title, year]);

  if (!title.trim()) return null;

  if (loading) {
    return <p className="text-secondary mt-4">Caricamento trailer...</p>;
  }

  const searchQuery = encodeURIComponent(`${title} ${year} trailer`.trim());
  const embedSrc = videoId
    ? `https://www.youtube.com/embed/${videoId}`
    : `https://www.youtube.com/embed?listType=search&list=${searchQuery}`;

  return (
    <div className="mt-4">
      <h5 className="mb-3">Trailer</h5>
      <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow border border-secondary">
        <iframe
          src={embedSrc}
          title={`Trailer - ${title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default TrailerVideo;