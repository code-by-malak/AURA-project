import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, Navigate, useLocation, Link } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import { usePageTitle } from "./hooks/usePageTitle.js";
import usePerfumes from "./hooks/usePerfumes.js";
import useGiftset from "./hooks/useGiftset.js";
import { productKey, cartKey, normalizeProduct, readItems, saveItems } from "./products.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import Perfumes from "./components/Perfumes.jsx";
import PerfumeDetails from "./components/PerfumeDetails.jsx";
import GiftSets from "./components/GiftSets.jsx";
import FindYourScent from "./components/FindYourScent.jsx";
import Wishlist from "./components/Wishlist.jsx";
import Cart from "./components/Cart.jsx";
import Checkout from "./components/Checkout.jsx";
import Contact from "./components/Contact.jsx";
import Login from "./components/Login.jsx";

function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setChecking(false);
    });

    return unsubscribe;
  }, []);

  usePageTitle();

  const { perfumes, loading, error } = usePerfumes();
  const { gifts, loading: giftsLoading, error: giftsError } = useGiftset();
  const [cartItems, setCartItems] = useState(() => readItems("aura-cart-v2"));
  const [wishlistItems, setWishlistItems] = useState(() => readItems("aura-wishlist-v2"));
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    saveItems("aura-cart-v2", cartItems);
  }, [cartItems]);

  useEffect(() => {
    saveItems("aura-wishlist-v2", wishlistItems);
  }, [wishlistItems]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  function handleAddToCart(product) {
    const normalized = normalizeProduct(product);
    const quantity = Math.max(1, Math.floor(Number(product.quantity) || 1));
    const key = cartKey(normalized);

    setCartItems(prev =>
      prev.some(item => cartKey(item) === key)
        ? prev.map(item =>
            cartKey(item) === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...prev, { ...normalized, quantity }]
    );
  }

  function handleToggleWishlist(product) {
    const normalized = normalizeProduct(product);
    const key = productKey(normalized);

    setWishlistItems(prev =>
      prev.some(item => productKey(item) === key)
        ? prev.filter(item => productKey(item) !== key)
        : [...prev, normalized]
    );
  }

  function handleSelectPerfume(perfume) {
    navigate(`/perfumes/${perfume.id}`);
  }

  const shared = {
    perfumes,
    loading,
    error,
    wishlistItems,
    onToggleWishlist: handleToggleWishlist,
    onAddToCart: handleAddToCart,
    onSelectPerfume: handleSelectPerfume
  };

  if (checking) return <p>Loading...</p>;

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fcf6ee]">
      <Header key={pathname} />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />

          <Route path="/home" element={<Home {...shared} />} />

          <Route path="/perfumes" element={<Perfumes {...shared} />} />

          <Route path="/perfumes/:id" element={<PerfumeDetails {...shared} />} />

          <Route path="/perfume-details" element={<Navigate to="/perfumes" replace />} />

          <Route
            path="/gift-sets"
            element={
              <GiftSets
                {...shared}
                gifts={gifts}
                loading={giftsLoading}
                error={giftsError}
              />
            }
          />

          <Route path="/find-your-scent" element={<FindYourScent {...shared} />} />

          <Route path="/wishlist" element={<Wishlist {...shared} />} />

          <Route
            path="/cart"
            element={
              <Cart
                cartItems={cartItems}
                setCartItems={setCartItems}
                onProceedToCheckout={() => navigate("/checkout")}
              />
            }
          />

          <Route
            path="/checkout"
            element={
              <Checkout
                cartItems={cartItems}
                onOrderPlaced={() => setCartItems([])}
                onBackToCart={() => navigate("/cart")}
              />
            }
          />

          <Route path="/contact" element={<Contact />} />

          <Route
            path="*"
            element={
              <main className="text-center py-20">
                <h1>Page not found</h1>
                <Link to="/home">Back to home</Link>
              </main>
            }
          />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}
export default App;
