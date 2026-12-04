import { useEffect, useState } from "react";

// A custom hook: a function whose name starts with "use" and which calls
// other hooks. It holds the three things every request needs (the data, an
// error, and whether it is still loading) so components do not repeat them.
export function useFetch(url) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((response) => {
        // fetch only fails by itself when the network does. A 404 or a 500
        // is still "a response", so the status has to be checked by hand.
        if (response.status >= 400) {
          throw new Error("server error");
        }
        return response.json();
      })
      .then((json) => {
        setData(json);
        setError(null);
      })
      .catch((problem) => {
        if (problem.name !== "AbortError") setError(problem);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [url]);

  return { data, error, loading };
}
