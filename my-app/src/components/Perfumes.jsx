import { useState } from "react";
import { Link } from "react-router-dom";
import { productKey } from "../products.js";

const defaults = {
  brand: "all",
  price: "all",
  family: "all",
  concentration: "all",
  sort: "featured",
};

export default function Perfumes({ perfumes = [], loading, error, wishlistItems = [], onToggleWishlist }) {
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
      (filters.brand === "all" || (p.brandKey || p.brand) === filters.brand) &&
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
      <section className="bg-[#F3E3CE] border border-[#D5BE9F] rounded-xl p-5 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            ["brand", "BRAND / HOUSE", "All Houses", [...new Map(perfumes.filter(p => p.brandKey || p.brand).map(p => [p.brandKey || p.brand, p.brand || p.brandKey])).entries()]],
            ["price", "PRICE RANGE (₪)", "All Prices", [["0-199", "₪0–199"], ["200-399", "₪200–399"], ["400-599", "₪400–599"], ["600+", "₪600+"]]],
            ["family", "FRAGRANCE FAMILY", "All Families", [...new Set(perfumes.map(p => p.family).filter(Boolean))].map(v => [v, v])],
            ["concentration", "CONCENTRATION", "All Concentrations", [...new Set(perfumes.map(p => p.concentration).filter(Boolean))].map(v => [v, String(v).toUpperCase()])],
            ["sort", "SORT BY", "Featured", [["price-low", "Price: Low to High"], ["price-high", "Price: High to Low"], ["name-az", "Name: A-Z"], ["name-za", "Name: Z-A"]]],
          ].map(([key, label, placeholder, options]) => (
            <label key={key} className="block text-[10px] font-bold tracking-wider text-[#45202D]">
              {label}
              <select value={filters[key]} onChange={e => setFilters(old => ({ ...old, [key]: e.target.value }))} className="mt-2 w-full bg-[#FBF7F0] border border-[#D5BE9F] rounded-lg px-3 py-3 text-xs">
                <option value={defaults[key]}>{placeholder}</option>
                {options.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
              </select>
            </label>
          ))}
        </div>
        <div className="flex justify-between mt-5 text-xs text-[#806D68]">
          <p>Showing {visible.length} perfumes</p>
          <button type="button" onClick={() => setFilters(defaults)} className="underline cursor-pointer">Reset All Filters</button>
        </div>
      </section>
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visible.map((perfume) => (
            <article key={perfume.id} className="bg-[#45202D] rounded-xl overflow-hidden shadow-lg border border-[#67404A] text-[#F4E5CE] relative flex flex-col">
              <button type="button" aria-label={`Toggle favorite ${perfume.name}`} aria-pressed={wishlistItems.some(item => productKey(item) === productKey(perfume))} onClick={() => onToggleWishlist(perfume)} className="absolute top-3 right-3 text-2xl text-[#D4AE65] z-10 cursor-pointer">
                {wishlistItems.some(item => productKey(item) === productKey(perfume)) ? "♥" : "♡"}
              </button>
              <Link to={`/perfumes/${perfume.id}`} className="bg-[#FBF7F0] h-56 sm:h-60 p-4 flex items-center justify-center">
                <img src={perfume.image} alt={perfume.name} referrerPolicy="no-referrer" className="w-full h-full object-contain mix-blend-multiply" />
              </Link>
              <div className="p-4 text-center flex flex-col flex-1">
                <p className="text-[10px] tracking-[0.2em] text-[#D4AE65] mb-2">{perfume.brand}</p>
                <h2 className="font-serif text-xl font-semibold mb-2">{perfume.name}</h2>
                <p className="text-xs text-[#D8C5BC] leading-5 mb-4">{perfume.description}</p>
                <p className="text-xs text-[#D4AE65] mb-4">{perfume.size || perfume.volume}</p>
                <div className="border-t border-[#67404A] pt-4 mt-auto flex items-center justify-between">
                  <p className="text-xl font-bold text-[#D4AE65]">₪{perfume.price}</p>
                  <Link to={`/perfumes/${perfume.id}`} className="bg-[#D4AE65] text-[#45202D] px-5 py-2.5 rounded-full text-xs font-bold">DETAILS</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        {visible.length === 0 && (
          <p className="text-center py-10 text-[#806D68]">No perfumes found.</p>
        )}
      </section>
    </main>
  );
}
