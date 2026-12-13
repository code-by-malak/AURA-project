import { useState, useEffect } from "react";
import { normalizeProduct } from "../products.js";

function usePerfumes() {
  const [perfumes, setPerfumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(
          "https://6b130c62fcefbeb981f3b9f5.mockapi.io/api/v1/perfumes",
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Could not load perfumes.");
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("Invalid catalog response.");
        if (!controller.signal.aborted)
          setPerfumes(data.map((item) => normalizeProduct(item, "perfume")));
      } catch (err) {
        if (!controller.signal.aborted) setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);
  return { perfumes, loading, error };
}
export default usePerfumes;
