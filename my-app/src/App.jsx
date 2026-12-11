import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";
import { usePageTitle } from "./hooks/usePageTitle.js";
import Home from "./components/Home.jsx";
import Perfumes from "./components/Perfumes.jsx";
import PerfumeDetails from "./components/PerfumeDetails.jsx";
import GiftSets from "./components/GiftSets.jsx";
import FindYourScent from "./components/FindYourScent.jsx";
import Wishlist from "./components/Wishlist.jsx";
import Cart from "./components/Cart.jsx";
import Checkout from "./components/Checkout.jsx";
import Contact from "./components/Contact.jsx";

function App() {
  usePageTitle();
  const [perfumes, setPerfumes] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [selectedPerfume, setSelectedPerfume] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  function handleNavigate(page) {
    const paths = {
      home: "/home",
      perfumes: "/perfumes",
      "perfume-details": `/perfumes/${selectedPerfume?.id || 1}`,
      "gift-sets": "/gift-sets",
      "find-your-scent": "/find-your-scent",
      wishlist: "/wishlist",
      cart: "/cart",
      checkout: "/checkout",
      contact: "/contact",
    };
    navigate(paths[page] || "/home");
  }

  useEffect(() => {
    fetch("https://6b130c62fcefbeb981f3b9f5.mockapi.io/api/v1/perfumes")
      .then((res) => res.json())
      .then((data) => {
        const formattedItems = data.map((item) => ({
          ...item,
          id: item.id,
          name: item.name || item.title || "AURA Perfume",
          volume: item.volume || item.size || "100ml",
          price: Number(item.price) || 150,
          quantity: 1,
          image:
            item.image ||
            item.avatar ||
            "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=300&q=80",
        }));

        setPerfumes(formattedItems);
        if (formattedItems.length > 0) {
          setSelectedPerfume(formattedItems[0]);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching perfumes:", error);
        setLoading(false);
      });
  }, []);

  function handleAddToCart(product) {
    setCartItems((prevItems) => {
      const exists = prevItems.find((item) => item.id === product.id);
      if (exists) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  }

  function handleToggleWishlist(product) {
    setWishlistItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  }

  function handleSelectPerfume(perfume) {
    setSelectedPerfume(perfume);
    navigate(`/perfumes/${perfume.id}`);
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />

      <Route
        path="/home"
        element={
          <Home
            perfumes={perfumes}
            loading={loading}
            onNavigate={handleNavigate}
            onSelectPerfume={handleSelectPerfume}
            onAddToCart={handleAddToCart}
            wishlistItems={wishlistItems}
            onToggleWishlist={handleToggleWishlist}
          />
        }
      />

      <Route
        path="/perfumes"
        element={
          <Perfumes
            perfumes={perfumes}
            loading={loading}
            onNavigate={handleNavigate}
            onSelectPerfume={handleSelectPerfume}
            onAddToCart={handleAddToCart}
            wishlistItems={wishlistItems}
            onToggleWishlist={handleToggleWishlist}
          />
        }
      />

      <Route
        path="/perfumes/:id"
        element={
          <PerfumeDetails
            perfume={selectedPerfume}
            perfumes={perfumes}
            onNavigate={handleNavigate}
            onSelectPerfume={handleSelectPerfume}
            onAddToCart={handleAddToCart}
            wishlistItems={wishlistItems}
            onToggleWishlist={handleToggleWishlist}
          />
        }
      />

      <Route
        path="/gift-sets"
        element={
          <GiftSets
            perfumes={perfumes}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            wishlistItems={wishlistItems}
            onToggleWishlist={handleToggleWishlist}
          />
        }
      />

      <Route
        path="/find-your-scent"
        element={
          <FindYourScent
            perfumes={perfumes}
            onNavigate={handleNavigate}
            onSelectPerfume={handleSelectPerfume}
            onAddToCart={handleAddToCart}
          />
        }
      />

      <Route
        path="/wishlist"
        element={
          <Wishlist
            wishlistItems={wishlistItems}
            setWishlistItems={setWishlistItems}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onSelectPerfume={handleSelectPerfume}
            onNavigate={handleNavigate}
          />
        }
      />

      <Route
        path="/cart"
        element={
          <Cart
            cartItems={cartItems}
            setCartItems={setCartItems}
            loading={loading}
            onProceedToCheckout={() => navigate("/checkout")}
            onNavigate={handleNavigate}
          />
        }
      />

      <Route
        path="/checkout"
        element={
          <Checkout
            cartItems={cartItems}
            onBackToCart={() => navigate("/cart")}
            onNavigate={handleNavigate}
          />
        }
      />

      <Route
        path="/contact"
        element={<Contact onNavigate={handleNavigate} />}
      />
    </Routes>
  );
}

export default App;
