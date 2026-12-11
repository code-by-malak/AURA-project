import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import usePerfumes from "../hooks/usePerfumes";

function PerfumeDetails({ wishlist, toggleWishlist }) {
  const { perfumes, loading, error } = usePerfumes();
  const { id } = useParams();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const perfume = perfumes.find((item) => Number(item.id) === Number(id));

  if (!perfume) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl mb-5">Perfume not found</h1>

        <Link to="/perfumes" className="underline">
          Back to perfumes
        </Link>
      </div>
    );
  }

  return (
    <PerfumeInformation
      key={perfume.id}
      perfumes={perfumes}
      perfume={perfume}
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
    />
  );
}

function PerfumeInformation({ perfumes, perfume, wishlist, toggleWishlist }) {
  const details = perfume;

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("large");
  const [addedToCart, setAddedToCart] = useState(false);

  const isFavorite = wishlist.includes(perfume.id);

  const selectedPrice =
    selectedSize === "small" ? details.smallPrice : perfume.price;

  const totalPrice = selectedPrice * quantity;

  const familyNames = {
    fresh: "Fresh",
    spicy: "Aromatic Spicy",
    amber: "Amber / Oriental",
    woody: "Woody",
    floral: "Floral",
  };

  function increaseQuantity() {
    setQuantity(quantity + 1);
    setAddedToCart(false);
  }

  function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity(quantity - 1);
      setAddedToCart(false);
    }
  }

  function changeSize(size) {
    setSelectedSize(size);
    setAddedToCart(false);
  }

  function addToCart() {
    let cart;

    try {
      cart = JSON.parse(localStorage.getItem("auraCart"));
    } catch {
      cart = [];
    }

    if (!Array.isArray(cart)) {
      cart = [];
    }

    const volume =
      selectedSize === "small"
        ? details.smallSize
        : perfume.size.split("·")[1].trim();

    const existingItem = cart.find(
      (item) => item.id === perfume.id && item.size === volume,
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: perfume.id,
        name: perfume.name,
        brand: perfume.brand,
        image: perfume.image,
        size: volume,
        price: selectedPrice,
        quantity: quantity,
      });
    }

    localStorage.setItem("auraCart", JSON.stringify(cart));

    setAddedToCart(true);
  }

  return (
    <main className="max-w-7xl mx-auto px-5 py-10 text-[#45202D]">
      {/* Navigation between perfumes */}

      <section className="flex items-center gap-5 border-b border-[#D5BE9F] pb-5 mb-8">
        <Link
          to="/perfumes"
          className="flex items-center gap-3 text-xs font-bold tracking-wider shrink-0 hover:text-[#9B7955]"
        >
          <span className="text-lg">←</span>

          <span>
            BACK TO
            <br />
            PERFUMES
          </span>
        </Link>

        <div className="flex items-center gap-3 overflow-x-auto pb-2 whitespace-nowrap">
          {perfumes.map((item) => (
            <Link
              key={item.id}
              to={`/perfumes/${item.id}`}
              className={
                Number(item.id) === Number(perfume.id)
                  ? "bg-[#45202D] text-[#D4AE65] rounded-full px-5 py-2 text-xs font-semibold"
                  : "bg-[#F3E3CE] rounded-full px-5 py-2 text-xs font-semibold hover:bg-[#45202D] hover:text-[#D4AE65]"
              }
            >
              {item.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side - Perfume Image */}

        <div className="lg:col-span-5">
          <div className="bg-[#45202D] rounded-2xl shadow-xl p-7 text-center text-[#F4E5CE]">
            <span className="inline-block border border-[#80604B] rounded-full px-5 py-2 text-[10px] font-semibold tracking-[0.2em] text-[#D4AE65]">
              {perfume.concentration === "edt"
                ? "EAU DE TOILETTE"
                : "EAU DE PARFUM"}
            </span>

            <div className="bg-[#FBF7F0] rounded-xl mt-6 h-[300px] sm:h-[350px] p-8 flex items-center justify-center">
              <img
                src={perfume.image}
                referrerPolicy="no-referrer"
                alt={perfume.name}
                className="w-full h-full max-w-[280px] object-contain mix-blend-multiply"
              />
            </div>

            <div className="grid grid-cols-2 border-t border-[#67404A] mt-7 pt-5">
              <div className="border-r border-[#67404A]">
                <p className="text-[10px] tracking-widest text-[#D4AE65] mb-2">
                  FAMILY
                </p>

                <p className="text-sm font-semibold">
                  {familyNames[perfume.family]}
                </p>
              </div>

              <div>
                <p className="text-[10px] tracking-widest text-[#D4AE65] mb-2">
                  IDEAL WEAR
                </p>

                <p className="text-sm font-semibold">{details.idealWear}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Perfume Information */}

        <div className="lg:col-span-7">
          <div className="flex items-center justify-between gap-3 mb-3">
            <p className="text-xs font-bold tracking-[0.25em] text-[#9B7955]">
              {perfume.brand}
            </p>

            <button
              type="button"
              aria-pressed={isFavorite}
              onClick={() => toggleWishlist(perfume.id)}
              className={
                isFavorite
                  ? "bg-[#45202D] text-[#D4AE65] border border-[#45202D] rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
                  : "border border-[#D5BE9F] rounded-full px-4 py-2 text-xs font-semibold hover:bg-[#45202D] hover:text-[#F4E5CE] cursor-pointer"
              }
            >
              {isFavorite ? "♥ Saved to Wishlist" : "♡ Save to Wishlist"}
            </button>
          </div>

          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold mb-3">
            {perfume.name}
          </h1>

          <p className="text-sm leading-7 text-[#806D68] mb-6">
            {details.longDescription}
          </p>

          {/* Olfactory Notes */}

          <div className="bg-[#F3E3CE] border border-[#DED6CA] rounded-xl p-5 mb-6">
            <h2 className="font-['Playfair_Display'] text-lg font-bold border-b border-[#D5BE9F] pb-3 mb-4">
              Olfactory Notes
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#EBD8BF] border border-[#D5BE9F] rounded-xl p-4">
                <p className="text-[10px] font-bold tracking-widest text-[#9B7955] mb-2">
                  TOP NOTES
                </p>

                <p className="text-xs font-medium leading-5">
                  {details.topNotes}
                </p>
              </div>

              <div className="bg-[#EBD8BF] border border-[#D5BE9F] rounded-xl p-4">
                <p className="text-[10px] font-bold tracking-widest text-[#9B7955] mb-2">
                  HEART NOTES
                </p>

                <p className="text-xs font-medium leading-5">
                  {details.heartNotes}
                </p>
              </div>

              <div className="bg-[#EBD8BF] border border-[#D5BE9F] rounded-xl p-4">
                <p className="text-[10px] font-bold tracking-widest text-[#9B7955] mb-2">
                  BASE NOTES
                </p>

                <p className="text-xs font-medium leading-5">
                  {details.baseNotes}
                </p>
              </div>
            </div>
          </div>

          {/* Longevity and Sillage */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
            <div className="bg-[#F3E3CE] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] tracking-wider font-semibold">
                  LONGEVITY
                </p>

                <p className="text-xs font-bold">{details.longevity}</p>
              </div>

              <div className="w-full bg-[#D5BE9F] h-1.5 rounded-full">
                <div
                  className="bg-[#45202D] h-1.5 rounded-full"
                  style={{
                    width: `${details.longevityBar}%`,
                  }}
                ></div>
              </div>
            </div>

            <div className="bg-[#F3E3CE] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] tracking-wider font-semibold">
                  SILLAGE TRAIL
                </p>

                <p className="text-xs font-bold">{details.sillage}</p>
              </div>

              <div className="w-full bg-[#D5BE9F] h-1.5 rounded-full">
                <div
                  className="bg-[#B99A60] h-1.5 rounded-full"
                  style={{
                    width: `${details.sillageBar}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* Select Size */}

          <div className="mb-7">
            <p className="text-xs tracking-widest font-bold mb-3">
              SELECT FLACON SIZE
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Small Size */}

              <button
                type="button"
                aria-pressed={selectedSize === "small"}
                onClick={() => changeSize("small")}
                className={
                  selectedSize === "small"
                    ? "bg-[#45202D] border border-[#B99A60] rounded-xl p-5 text-left text-[#F4E5CE] shadow-md cursor-pointer"
                    : "bg-[#F3E3CE] border border-[#D5BE9F] rounded-xl p-5 text-left hover:border-[#B99A60] cursor-pointer"
                }
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-serif text-xl font-bold">
                    {details.smallSize}
                  </span>

                  <span className="text-[10px] font-semibold tracking-wider text-[#B99A60]">
                    TRAVEL FLACON
                  </span>
                </div>

                <p className="text-[#B99A60] font-bold text-lg">
                  ₪{details.smallPrice}
                </p>
              </button>

              {/* Large Size */}

              <button
                type="button"
                aria-pressed={selectedSize === "large"}
                onClick={() => changeSize("large")}
                className={
                  selectedSize === "large"
                    ? "bg-[#45202D] border border-[#B99A60] rounded-xl p-5 text-left text-[#F4E5CE] shadow-md cursor-pointer"
                    : "bg-[#F3E3CE] border border-[#D5BE9F] rounded-xl p-5 text-left hover:border-[#B99A60] cursor-pointer"
                }
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-serif text-xl font-bold">
                    {perfume.size.split("·")[1].trim()}
                  </span>

                  <span className="text-[10px] font-semibold tracking-wider text-[#B99A60]">
                    SIGNATURE
                  </span>
                </div>

                <p className="text-[#B99A60] font-bold text-lg">
                  ₪{perfume.price}
                </p>
              </button>
            </div>
          </div>

          {/* Quantity and Add to Bag */}

          <div className="flex items-center gap-4">
            <div className="flex items-center bg-[#F3E3CE] rounded-full border border-[#D5BE9F] overflow-hidden shrink-0">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={decreaseQuantity}
                className="px-4 py-3 font-bold hover:bg-[#EBD8BF] cursor-pointer"
              >
                −
              </button>

              <span className="px-2 font-semibold">{quantity}</span>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={increaseQuantity}
                className="px-4 py-3 font-bold hover:bg-[#EBD8BF] cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={addToCart}
              className="flex-1 bg-gradient-to-r from-[#D4AE65] to-[#B18B50] text-[#3B0D12] rounded-full py-4 px-3 text-xs font-bold tracking-widest shadow-md hover:opacity-90 cursor-pointer"
            >
              🛍 ADD TO BAG — ₪{totalPrice}
            </button>
          </div>

          {addedToCart && (
            <p
              role="status"
              className="mt-4 text-sm font-semibold text-[#9B7955] text-center"
            >
              ✓ Added to your shopping bag successfully.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
export default PerfumeDetails;
