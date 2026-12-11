import { useState, useEffect } from "react";

function usePerfumes() {
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchPerfumes() {
    try {
      const response = await fetch(
        "https://6b130c62fcefbeb981f3b9f5.mockapi.io/api/v1/perfumes",
      );

      if (!response.ok) {
        throw new Error("Failed to fetch perfumes");
      }

      const data = await response.json();
      setPerfumes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPerfumes();
  }, []);

  return { perfumes, loading, error };
}

export default usePerfumes;