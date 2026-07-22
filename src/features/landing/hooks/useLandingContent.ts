import { useState, useEffect } from "react";

export function useLandingContent() {
  const [data, setData] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    // TODO: implement data fetching or computation
    setLoading(false);
  }, []);

  return { data, loading, error };
}
