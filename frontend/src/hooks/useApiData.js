import { useEffect, useState } from "react";

/**
 * useApiData — fetches once and refetches whenever `deps` changes
 * (typically the global filters object). Returns { data, loading, error }
 * so every chart component follows the same loading/error pattern.
 *
 * fetcher: () => Promise<AxiosResponse>  — must return { data: { data: ... } }
 */
export default function useApiData(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetcher()
      .then((res) => {
        if (!cancelled) setData(res.data.data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Failed to load data");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
}
