import { useState } from "react";
import Cart from "./components/cart.jsx";
import Checkout from "./components/checkout.jsx";
import Contact from "./components/contact.jsx";

function App() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Oud Royale Elixir",
      volume: "100ml",
      price: 220,
      quantity: 0,
      image:
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=300&q=80",
    },
    {
      id: 2,
      name: "Velvet Rose & Amber",
      volume: "50ml",
      price: 165,
      quantity: 0,
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300&q=80",
    },
  ]);

  const [currentPage, setCurrentPage] = useState("cart");

  return (
    <>
      {currentPage === "cart" && (
        <Cart
          cartItems={cartItems}
          setCartItems={setCartItems}
          onProceedToCheckout={() => setCurrentPage("checkout")}
          onNavigate={setCurrentPage}
        />
      )}

      {currentPage === "checkout" && (
        <Checkout
          cartItems={cartItems}
          onBackToCart={() => setCurrentPage("cart")}
          onNavigate={setCurrentPage}
        />
      )}

      {currentPage === "contact" && (
        <Contact onNavigate={setCurrentPage} />
      )}
    </>
  );
}

export default App;