import { useState, useEffect } from "react";
import { normalizeProduct } from "../products.js";

function useGiftset() {
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("https://6b1133701d9340df4e96925f.mockapi.io/giftSet", { signal: controller.signal });
        if (!response.ok) throw new Error("Could not load gifts.");
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("Invalid catalog response.");
        if (!controller.signal.aborted) setGifts(data.map(item => normalizeProduct(item, "giftSet")));
      } catch (err) {
        if (!controller.signal.aborted) setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);
  return { gifts, loading, error };
}
export default useGiftset;
