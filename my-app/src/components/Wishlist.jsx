import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import usePerfumes from "../hooks/usePerfumes";
import useGiftSets from "../hooks/useGiftSets";

function Wishlist({ favorites, onToggle }) {
  const {
    perfumes,
    loading: perfumesLoading,
    error: perfumesError,
  } = usePerfumes();
  const {
    giftSets,
    loading: giftSetsLoading,
    error: giftSetsError,
  } = useGiftSets();
  const [addedId, setAddedId] = useState(null);

  const favoritePerfumes = perfumes.filter((perfume) =>
    favorites.some((id) => String(id) === String(perfume.id)),
  );

  if (perfumesLoading || giftSetsLoading) return <p>Loading...</p>;

  if (perfumesError || giftSetsError)
    return <p>{perfumesError || giftSetsError}</p>;

  function addToCart(perfume) {
    let cart;

    try {
      cart = JSON.parse(localStorage.getItem("auraCart"));
    } catch {
      cart = [];
    }

    if (!Array.isArray(cart)) {
      cart = [];
    }

    const volume = perfume.size.split("·")[1].trim();

    const existingItem = cart.find(
      (item) => item.id === perfume.id && item.size === volume,
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: perfume.id,
        name: perfume.name,
        brand: perfume.brand,
        image: perfume.image,
        size: volume,
        price: perfume.price,
        quantity: 1,
      });
    }

    localStorage.setItem("auraCart", JSON.stringify(cart));

    setAddedId(perfume.id);
  }

  return (
    <main className="max-w-7xl w-full mx-auto px-5 py-12 flex-1 text-[#45202D]">
      {/* Page Title */}

      <section className="text-center mb-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#9B7955] mb-3">
          CURATED FAVORITES
        </p>

        <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold">
          Your Wishlist
        </h1>
      </section>

      {/* Wishlist Items */}

      {favoritePerfumes.length > 0 ? (
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {favoritePerfumes.map((perfume) => (
              <article
                key={perfume.id}
                className="bg-[#45202D] rounded-xl overflow-hidden shadow-lg border border-[#67404A] text-[#F4E5CE] relative flex flex-col"
              >
                {/* Remove from Wishlist */}

                <button
                  type="button"
                  aria-label={`Remove ${perfume.name} from wishlist`}
                  title="Remove from Wishlist"
                  onClick={() => onToggle(perfume.id)}
                  className="absolute top-3 right-3 text-2xl text-[#D4AE65] z-10 cursor-pointer hover:text-[#B18B50]"
                >
                  ♥
                </button>

                {/* Perfume Image */}

                <div className="bg-[#FBF7F0] h-56 sm:h-60 p-4 flex items-center justify-center">
                  <img
                    src={perfume.image}
                    referrerPolicy="no-referrer"
                    alt={perfume.alt}
                    className={`w-full h-full ${perfume.imageWidth} object-contain object-center mix-blend-multiply`}
                  />
                </div>

                {/* Perfume Information */}

                <div className="p-4 text-center flex flex-col flex-1">
                  <p className="text-[10px] tracking-[0.2em] text-[#D4AE65] mb-2">
                    {perfume.brand}
                  </p>

                  <h2 className="font-serif text-xl font-semibold mb-2">
                    {perfume.name}
                  </h2>

                  <p className="text-xs text-[#D8C5BC] leading-5 mb-4">
                    {perfume.description}
                  </p>

                  <div className="flex items-center justify-center gap-3 mb-5">
                    <span className="border border-[#67404A] rounded-full px-3 py-1 text-[10px] text-[#D4AE65]">
                      {perfume.concentration === "edt"
                        ? "Eau De Toilette"
                        : "Eau De Parfum"}
                    </span>

                    <Link
                      to={`/perfumes/${perfume.id}`}
                      className="text-xs text-[#D4AE65] underline hover:text-[#F4E5CE]"
                    >
                      Details
                    </Link>
                  </div>

                  {/* Price and Add to Cart */}

                  <div className="border-t border-[#67404A] pt-4 flex items-center justify-between mt-auto">
                    <div className="text-left">
                      <p className="text-[10px] tracking-wider text-[#D8C5BC]">
                        {perfume.size.split("·")[1].trim().toUpperCase()}
                      </p>

                      <p className="text-xl font-bold text-[#D4AE65]">
                        ₪{perfume.price}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(perfume)}
                      className="bg-[#D4AE65] text-[#45202D] px-5 py-2.5 rounded-full text-xs font-bold hover:bg-[#E8C986] cursor-pointer"
                    >
                      {addedId === perfume.id ? "✓ ADDED" : "+ ADD"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : (
        /* Empty Wishlist */

        <section className="text-center py-20">
          <p className="text-7xl text-[#B99A60] mb-5">♡</p>

          <h2 className="font-['Playfair_Display'] text-3xl font-bold mb-4">
            Your Wishlist is Empty
          </h2>

          <p className="text-sm text-[#806D68] mb-8">
            Save your favorite fragrances and find them here anytime.
          </p>

          <Link
            to="/perfumes"
            className="inline-block bg-[#45202D] text-[#F4E5CE] rounded-full px-8 py-3 text-xs font-semibold tracking-widest hover:bg-[#67404A]"
          >
            EXPLORE PERFUMES
          </Link>
        </section>
      )}
    </main>
  );
}

export default Wishlist;
