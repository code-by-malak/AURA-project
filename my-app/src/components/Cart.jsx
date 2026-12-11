import { useState } from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import useCounter from "../hooks/useCounter.js";

function CartItem({ item, onQuantityChange, onRemove }) {
  const { count, increment, decrement } = useCounter(item.quantity, 0);

  function handleIncrease() {
    increment();
    onQuantityChange(item.id, count + 1);
  }

  function handleDecrease() {
    if (count > 0) {
      decrement();
      onQuantityChange(item.id, count - 1);
    }
  }

  return (
    <div className="bg-[#F4EBE0] rounded-[16px] p-5 border border-[#E6D6C1]/80 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 rounded-[12px] object-cover border border-[#D4C2AD]"
        />
        <div>
          <p className="text-[10px] font-bold tracking-[0.18em] text-[#B89549] uppercase">
            EAU DE PARFUM
          </p>
          <h3 className="font-serif-luxury text-[20px] font-bold text-[#3D1D24]">
            {item.name}
          </h3>
          <p className="text-[12.5px] text-[#6E5D52]">{item.volume}</p>
          <p className="text-[14px] font-bold text-[#3D1D24] mt-1">
            ${item.price.toFixed(2)}
          </p>
        </div>
      </div>

      {/* أزرار العداد (Counter) + زر الحذف */}
      <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E6D6C1]">
        {/* Counter Controls */}
        <div className="flex items-center bg-[#E6D7C5] border border-[#D4C2AD] rounded-full px-2 py-1">
          <button
            type="button"
            onClick={handleDecrease}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#3D1D24] font-bold hover:bg-[#D4C2AD]/60 transition cursor-pointer"
          >
            −
          </button>
          <span className="px-4 text-[13.5px] font-bold text-[#3D1D24]">
            {count}
          </span>
          <button
            type="button"
            onClick={handleIncrease}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#3D1D24] font-bold hover:bg-[#D4C2AD]/60 transition cursor-pointer"
          >
            +
          </button>
        </div>

        {/* مجموع سعر هذا المنتج */}
        <span className="font-serif-luxury text-[18px] font-bold text-[#3D1D24] min-w-[75px] text-right">
          ${(item.price * count).toFixed(2)}
        </span>

        {/* زر إزالة المنتج */}
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label="Remove item"
          className="text-[#9B7955] hover:text-[#3D1D24] text-[13px] font-bold px-2 cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

function Cart({ cartItems, setCartItems, onProceedToCheckout, onNavigate }) {
  const brandName = "AURA";

  // حالة محلية احتياطية في حال تم تشغيل Cart.jsx لوحده بدون App.jsx
  const [localItems, setLocalItems] = useState([
    {
      id: 1,
      name: "Oud Royale Elixir",
      volume: "100ml",
      price: 220,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=300&q=80",
    },
    {
      id: 2,
      name: "Velvet Rose & Amber",
      volume: "50ml",
      price: 165,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300&q=80",
    },
  ]);

  const items = cartItems || localItems;
  const updateItems = setCartItems || setLocalItems;

  function handleQuantityChange(id, newQuantity) {
    updateItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  }

  function handleRemoveItem(id) {
    updateItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="bg-[#F8E5D7] text-[#3D1D24] font-sans-clean flex flex-col min-h-screen antialiased">
      <Header brandName={brandName} onNavigate={onNavigate} />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1080px] w-full mx-auto">
          {/* العنوان العلوي */}
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B89549] uppercase mb-2">
              YOUR SELECTION
            </p>
            <h1 className="font-serif-luxury text-[40px] sm:text-[46px] font-bold text-[#3D1D24] leading-tight mb-2">
              Shopping Bag
            </h1>
            <p className="text-[13.5px] text-[#6E5D52]">
              Review your curated fragrances before proceeding to private checkout.
            </p>
          </div>

          {items.length === 0 ? (
            <div className="bg-[#F4EBE0] rounded-[18px] p-12 text-center border border-[#E6D6C1]">
              <h2 className="font-serif-luxury text-[24px] font-bold text-[#3D1D24] mb-2">
                Your Shopping Bag is Empty
              </h2>
              <p className="text-[13.5px] text-[#6E5D52]">
                Explore our signature collection to find your scent.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* قائمة المنتجات (7 أعمدة) */}
              <div className="lg:col-span-7 space-y-4">
                {items.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onQuantityChange={handleQuantityChange}
                    onRemove={handleRemoveItem}
                  />
                ))}
              </div>

              {/* ملخص السلة (5 أعمدة) */}
              <aside className="lg:col-span-5 bg-[#3D1D24] text-[#F4EBE0] rounded-[18px] p-8 shadow-[0_4px_20px_rgba(61,29,36,0.08)]">
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#B89549] uppercase mb-1.5">
                  SUMMARY
                </p>
                <h2 className="font-serif-luxury text-[26px] font-bold text-[#B89549] mb-6">
                  Bag Totals
                </h2>

                <div className="space-y-3 pb-6 border-b border-white/10 text-[13.5px]">
                  <div className="flex justify-between text-[#D8C7B6]">
                    <span>Items ({items.reduce((acc, i) => acc + i.quantity, 0)})</span>
                    <span className="text-white font-medium">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#D8C7B6]">
                    <span>Standard Shipping</span>
                    <span className="text-[#B89549] font-medium">Complimentary</span>
                  </div>
                </div>

                <div className="py-6 flex items-baseline justify-between">
                  <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-white">
                    ESTIMATED SUBTOTAL
                  </span>
                  <span className="font-serif-luxury text-[28px] font-bold text-[#B89549]">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  className="w-full bg-[#B89549] hover:bg-[#A6843D] text-[#3D1D24] font-bold text-[12px] tracking-[0.16em] uppercase py-3.5 rounded-full transition duration-200 cursor-pointer"
                >
                  PROCEED TO CHECKOUT
                </button>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer year={2026} brandName={brandName} />
    </div>
  );
}

export default Cart;