import { useState } from "react";
import Filters from "../components/Filters";
import PerfumeCard from "../components/PerfumeCard";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import usePerfumes from "../hooks/usePerfumes";

const defaults = {
  brand: "all",
  price: "all",
  family: "all",
  concentration: "all",
  sort: "featured",
};

export default function Perfumes({ favorites, onToggle }) {
  const { perfumes, loading, error } = usePerfumes();
  const [filters, setFilters] = useState(defaults);
  const visible = perfumes.filter((p) => {
    const priceMatches =
      filters.price === "all" ||
      (filters.price === "0-199" && p.price < 200) ||
      (filters.price === "200-399" && p.price >= 200 && p.price < 400) ||
      (filters.price === "400-599" && p.price >= 400 && p.price < 600) ||
      (filters.price === "600+" && p.price >= 600);
    return (
      priceMatches &&
      (filters.brand === "all" || p.brandKey === filters.brand) &&
      (filters.family === "all" || p.family === filters.family) &&
      (filters.concentration === "all" ||
        p.concentration === filters.concentration)
    );
  });
  if (filters.sort === "price-low") visible.sort((a, b) => a.price - b.price);
  if (filters.sort === "price-high") visible.sort((a, b) => b.price - a.price);
  if (filters.sort === "name-az")
    visible.sort((a, b) => a.name.localeCompare(b.name));
  if (filters.sort === "name-za")
    visible.sort((a, b) => b.name.localeCompare(a.name));
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main className="max-w-7xl mx-auto px-5 py-10">
      <section className="text-center mb-10">
        <p className="text-xs tracking-[0.1em] text-[#9B7955] mb-3">
          OLFACTORY LIBRARY
        </p>

        <h1 className="font-serif text-4xl md:text-5xl text-[#45202D]">
          Perfumes
        </h1>

        <p className="text-sm text-[#806D68] mt-3">
          Filter by house, price range in ILS, fragrance family, or
          concentration.
        </p>
      </section>
      <Filters
        filters={filters}
        count={visible.length}
        onChange={(key, value) =>
          setFilters((old) => ({ ...old, [key]: value }))
        }
        onReset={() => setFilters(defaults)}
      />
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visible.map((perfume) => (
            <PerfumeCard
              key={perfume.id}
              perfume={perfume}
              isFavorite={favorites.includes(perfume.id)}
              onToggle={onToggle}
            />
          ))}
        </div>
        {visible.length === 0 && (
          <p className="text-center py-10 text-[#806D68]">No perfumes found.</p>
        )}
      </section>
    </main>
  );
}
