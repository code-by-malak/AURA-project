
import { useState, useEffect } from "react";
function useGiftset() {
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getGifts() {
      try {
        const response = await fetch("https://6b1133701d9340df4e96925f.mockapi.io/giftSet");

        if (!response.ok) {
          throw new Error("Failed to load gifts");
        }

        const data = await response.json();
        setGifts(data.slice(0, 4));
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    getGifts();
  }, []);

  return { gifts, loading, error };
}

export default useGiftset;
