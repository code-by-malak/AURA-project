import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { productKey } from "../products.js";

// HERO SECTION
function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F1D3C4] min-h-[400px] sm:min-h-[460px] lg:aspect-[1024/462]">

      <img
        src="/images/home.png"
        alt="AURA perfume"
        className="absolute inset-0 h-full w-full object-cover object-[85%_center] md:object-right"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#F8E5D7]/85 via-[#F8E5D7]/50 to-transparent md:hidden"></div>

      <div className="relative z-10 flex h-full min-h-[400px] sm:min-h-[460px] w-[85%] min-w-[290px] sm:w-[60%] md:w-1/2 flex-col items-start justify-center pl-5 pr-3 sm:pl-12 sm:pr-4 lg:pl-[9%] text-left">

        <p className="text-[10px] sm:text-sm tracking-[0.3em] uppercase">
          Discover the world of fragrance
        </p>

        <span className="mt-3 block h-px w-14 bg-[#3B0D12]/60"></span>

        <h1 className="mt-4 text-5xl sm:text-7xl lg:text-8xl font-medium leading-none">
          AURA
        </h1>

        <p className="mt-3 text-xl sm:text-3xl italic">
          A Scent That Becomes You
        </p>

        <a
          href="#best-sellers"
          className="mt-5 inline-flex w-fit items-center gap-2 bg-[#4a0f16] px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm text-[#fcf6ee] transition-colors hover:bg-[#340a10]"
        >
          Explore Our Collection →
        </a>

      </div>
    </section>
  );
}


function PerfumeCard({ perfume, wishlistItems = [], onToggleWishlist, onAddToCart }) {
  const [toastMessage, setToastMessage] = useState("");
  const [showNotification, setShowNotification] = useState(false);
  const toastTimer = useRef(null);

  useEffect(() => {
    return () => clearTimeout(toastTimer.current);
  }, []);

  function showToast(message) {
    setToastMessage(message);
    setShowNotification(true);

    clearTimeout(toastTimer.current);

    toastTimer.current = setTimeout(() => {
      setShowNotification(false);
    }, 2500);
  }

  function addToCart() {
    onAddToCart({ ...perfume, quantity: 1 });
    showToast(perfume.name + " added to your cart!");
  }

  function toggleWishlist() {
    const exists = wishlistItems.some(
      item => productKey(item) === productKey(perfume)
    );

    onToggleWishlist(perfume);

    showToast(
      exists
        ? perfume.name + " removed from wishlist"
        : perfume.name + " added to your wishlist!"
    );
  }

  return (
    <article className="relative flex h-[200px] sm:h-[238px] overflow-hidden rounded-lg bg-[#F1D3C4]/70">

      <img
        src={perfume.image}
        alt={perfume.name}
        className="h-full w-[45%] sm:w-[52%] object-cover object-center"
      />

      <div className="flex flex-1 flex-col justify-between py-4 sm:py-7 pr-3 sm:pr-8 pl-2">

        <div>
          <h3 className="text-lg sm:text-xl">{perfume.name}</h3>

          <p className="mt-2 sm:mt-3 max-w-[150px] text-xs sm:text-sm leading-snug">
            {perfume.description}
          </p>
        </div>

        <div>
          <span className="block text-lg sm:text-xl">
            ₪{perfume.price}
          </span>

          <div className="mt-2 sm:mt-3 flex justify-end gap-3">

            <button
              aria-label="Toggle wishlist"
              aria-pressed={wishlistItems.some(
                item => productKey(item) === productKey(perfume)
              )}
              onClick={toggleWishlist}
              className="transition-opacity hover:opacity-70"
            >
              <svg
                className="h-6 w-6"
                fill={
                  wishlistItems.some(
                    item => productKey(item) === productKey(perfume)
                  )
                    ? "currentColor"
                    : "none"
                }
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                />
              </svg>
            </button>

            <button
              aria-label="Add to cart"
              onClick={addToCart}
              className="transition-opacity hover:opacity-70"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437m0 0L6.75 14.25h10.5l2.25-8.978H5.106zM9 19.5a.75.75 0 100-1.5.75.75 0 000 1.5zm8.25 0a.75.75 0 100-1.5.75.75 0 000 1.5z"
                />
              </svg>
            </button>

          </div>
        </div>
      </div>

      {/* Notification */}
      <div
        className={`fixed bottom-6 right-6 z-[100] bg-[#331116]
        text-[#fcf6ee] px-6 py-4 shadow-2xl flex items-center gap-4
        transition-all duration-500 pointer-events-none
        ${showNotification
          ? "translate-y-0 opacity-100"
          : "translate-y-24 opacity-0"}`}
      >
        <div className="w-10 h-10 rounded-full border border-[#c7a995]
        flex items-center justify-center text-[#f2e5c5] text-xl">
          ✓
        </div>

        <div>
          <p className="text-sm tracking-widest text-[#f2e5c5]">
            AURA
          </p>

          <p className="text-sm mt-1">{toastMessage}</p>
        </div>
      </div>

    </article>
  );
}

// BEST SELLERS SECTION
function BestSellers({ perfumes: allPerfumes, loading, error, wishlistItems, onToggleWishlist, onAddToCart }) {
  const selected = allPerfumes.filter(p => ["Bleu de Chanel", "Yara"].includes(p.name));
  const perfumes = selected.length ? selected : allPerfumes.slice(0, 2);
  return (
    <section
      id="best-sellers"
      className="bg-[#FBE9DF] px-4 pt-8 pb-10 sm:px-[5%]"
    >

      <div className="mx-auto max-w-5xl text-center">

        <div className="mx-auto flex max-w-[500px] items-center gap-4">
          <span className="h-px flex-1 bg-[#3B0D12]/40"></span>

          <p className="text-lg sm:text-xl text-[#704C43]">
            Our Favorites
          </p>

          <span className="h-px flex-1 bg-[#3B0D12]/40"></span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-medium leading-tight">
          Best Sellers
        </h2>

        <p className="mt-1 text-sm sm:text-base tracking-wide text-[#704C43]">
          Discover the fragrances everyone loves.
        </p>

      </div>

      <div className="mx-auto mt-5 grid max-w-5xl gap-5 md:grid-cols-2">

        {loading && (
          <>
            <div className="h-[200px] sm:h-[238px] animate-pulse rounded-lg bg-[#F1D3C4]/60"></div>
            <div className="h-[200px] sm:h-[238px] animate-pulse rounded-lg bg-[#F1D3C4]/60"></div>
          </>
        )}

        {error && (
          <p>Could not load perfumes.</p>
        )}

        {!loading && !error && perfumes.length === 0 && (
          <p>Perfumes not found.</p>
        )}

        {perfumes.map(function (perfume) {
          return (
            <PerfumeCard
              key={perfume.id}
              perfume={perfume}
              wishlistItems={wishlistItems}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
            />
          );
        })}

      </div>
      <div className="mt-6 flex justify-center">
  <Link
    to="/perfumes"
    className="border border-[#3B0D12] px-7 py-3 text-sm text-[#3B0D12] transition hover:bg-[#3B0D12] hover:text-white"
  >
    Explore More →
  </Link>
</div>
    </section>
  );
}

// GIFT SETS SECTION
function GiftSets() {
  return (
    <section className="relative h-[250px] sm:h-[270px] w-full overflow-hidden bg-[#8a5a4d]">

      <img
        src="/images/aura1.png"
        className="absolute right-0 top-0 h-full w-full object-cover object-left opacity-50 md:w-[62%] md:opacity-100 [mask-image:linear-gradient(to_right,transparent,black_30%)]"
      />

      <div className="relative z-10 flex h-full flex-col justify-center px-5 sm:px-12 lg:pl-[11%] text-[#fcf6ee]">

        <h2 className="text-4xl sm:text-6xl font-medium">
          Gift Sets
        </h2>

        <p className="mt-2 text-lg sm:text-xl">
          The perfect gift for every occasion.
        </p>

        <Link
          to="/gift-sets"
          className="mt-5 inline-flex w-fit items-center gap-2 border border-[#fcf6ee]/80 px-5 sm:px-6 py-2.5 text-xs sm:text-sm transition-colors hover:bg-[#fcf6ee] hover:text-[#3B0D12]"
        >
          Explore More →
        </Link>

      </div>
    </section>
  );
}

// FIND YOUR SCENT SECTION
function FindYourScent() {
  return (
    <section className="relative h-[240px] sm:h-[250px] w-full overflow-hidden bg-[#F1D3C4]">

      <img
        src="/images/z.jpg"
        className="absolute right-0 top-0 h-full w-full object-cover object-right opacity-40 md:w-[55%] md:opacity-100 [mask-image:linear-gradient(to_right,transparent,black_30%)]"
      />

      <div className="relative z-10 flex h-full w-[85%] sm:w-[70%] md:w-[60%] min-w-[290px] flex-col items-start justify-center pl-5 pr-3 sm:pl-12 sm:pr-4 lg:pl-[10%] text-left">

        <div className="flex w-full max-w-[380px] items-center gap-3">
          <span className="h-px flex-1 bg-[#3B0D12]/40"></span>

          <p className="text-sm sm:text-base text-[#704C43]">
            Your Perfect Match
          </p>

          <span className="h-px flex-1 bg-[#3B0D12]/40"></span>
        </div>

        <h2 className="mt-1 text-3xl sm:text-5xl font-medium">
          Find Your Signature Scent
        </h2>

        <p className="mt-3 max-w-md text-xs sm:text-sm leading-relaxed">
          Not sure which fragrance suits you?
          Take our scent quiz and discover your perfect match.
        </p>

        <Link
          to="/find-your-scent"
          className="mt-4 inline-flex w-fit items-center gap-2 bg-[#4a0f16] px-5 sm:px-6 py-2.5 text-xs sm:text-sm text-[#fcf6ee] transition-colors hover:bg-[#340a10]"
        >
          Take The Quiz →
        </Link>

      </div>
    </section>
  );
}
// HOME PAGE
function Home(props) {
  return (
    <>

      <main className="font-['Cormorant_Garamond'] text-[#3B0D12]">
        <Hero />
        <BestSellers {...props} />
        <GiftSets />
        <FindYourScent />
      </main>

    </>
  );
}

export default Home;