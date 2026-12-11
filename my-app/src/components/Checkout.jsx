import { useState } from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

function Checkout({ cartItems, onBackToCart, onNavigate }) {
  const brandName = "AURA";

  // جلب العطور المختارة من السلة (التي كميتها أكبر من 0) بناءً على بيانات MockAPI
  const items = (cartItems || []).filter((item) => item.quantity > 0);

  // حالات النموذج (State)
  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardInfo, setCardInfo] = useState({
    cardNumber: "",
    expiry: "",
    cvc: "",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  // الحسابات الديناميكية بناءً على منتجات MockAPI المختارة وطريقة الشحن
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingCost = deliveryMethod === "express" ? 25 : 0;
  const taxRate = 0.08;
  const estimatedTax = subtotal * taxRate;
  const total = subtotal + shippingCost + estimatedTax;

  function handleShippingChange(event) {
    const { name, value } = event.target;
    setShippingInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleCardChange(event) {
    const { name, value } = event.target;
    setCardInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handlePlaceOrder(event) {
    event.preventDefault();
    setOrderPlaced(true);
  }

  return (
    <div className="bg-[#F8E5D7] text-[#3D1D24] font-sans-clean flex flex-col min-h-screen antialiased">
      <Header brandName={brandName} onNavigate={onNavigate} />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1120px] w-full mx-auto">
          {/* العنوان العلوي */}
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#B89549] uppercase mb-2">
              PRIVATE ACQUISITION
            </p>
            <h1 className="font-serif-luxury text-[40px] sm:text-[46px] font-bold text-[#3D1D24] leading-tight mb-2">
              Checkout
            </h1>
            <p className="text-[13.5px] text-[#6E5D52]">
              Complete your order for bespoke delivery in signature AURA packaging.
            </p>
          </div>

          {/* رسالة نجاح الطلب (Conditional Rendering) */}
          {orderPlaced ? (
            <div className="max-w-xl mx-auto bg-[#F4EBE0] border border-[#B89549] rounded-[18px] p-10 text-center shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#3D1D24] text-[#B89549] flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                ✓
              </div>
              <h2 className="font-serif-luxury text-[28px] font-bold text-[#3D1D24] mb-2">
                Order Confirmed
              </h2>
              <p className="text-[13.5px] text-[#6E5D52] mb-6">
                Thank you,{" "}
                <span className="font-semibold text-[#3D1D24]">
                  {shippingInfo.fullName || "Valued Client"}
                </span>
                . Your AURA fragrances are being prepared at our Flagship Atelier.
              </p>
              <p className="text-[15px] font-bold text-[#3D1D24] mb-6">
                Total Paid:{" "}
                <span className="text-[#B89549]">₪{total.toFixed(2)}</span>
              </p>
              <button
                type="button"
                onClick={() => setOrderPlaced(false)}
                className="bg-[#3D1D24] hover:bg-[#2A1318] text-[#F4EBE0] font-bold text-[11.5px] tracking-[0.15em] uppercase px-8 py-3.5 rounded-full transition cursor-pointer"
              >
                RETURN TO CHECKOUT
              </button>
            </div>
          ) : (
            <form
              onSubmit={handlePlaceOrder}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* العمود الأيسر: بيانات الشحن وطريقة الدفع (7 أعمدة) */}
              <div className="lg:col-span-7 space-y-6">
                {/* 1. Shipping Details */}
                <section className="bg-[#F4EBE0] rounded-[18px] p-7 sm:p-9 border border-[#E6D6C1]/70">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-6 h-6 rounded-full bg-[#3D1D24] text-[#B89549] text-[12px] font-bold flex items-center justify-center">
                      1
                    </span>
                    <h2 className="font-serif-luxury text-[22px] font-bold text-[#3D1D24]">
                      Shipping Details
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-1.5">
                        FULL NAME
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={shippingInfo.fullName}
                        onChange={handleShippingChange}
                        placeholder="Recipient's full name"
                        required
                        className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-2.5 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-1.5">
                          EMAIL ADDRESS
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={shippingInfo.email}
                          onChange={handleShippingChange}
                          placeholder="name@example.com"
                          required
                          className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-2.5 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-1.5">
                          PHONE NUMBER
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={shippingInfo.phone}
                          onChange={handleShippingChange}
                          placeholder="+972 5 0000 0000"
                          required
                          className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-2.5 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-1.5">
                        STREET ADDRESS
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={shippingInfo.address}
                        onChange={handleShippingChange}
                        placeholder="Street 15, Building 4"
                        required
                        className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-2.5 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-1.5">
                          CITY
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={shippingInfo.city}
                          onChange={handleShippingChange}
                          placeholder="Nablus"
                          required
                          className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-2.5 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-1.5">
                          POSTAL CODE
                        </label>
                        <input
                          type="text"
                          name="postalCode"
                          value={shippingInfo.postalCode}
                          onChange={handleShippingChange}
                          placeholder="P400"
                          className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-2.5 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549]"
                        />
                      </div>
                    </div>

                    {/* خيارات التوصيل */}
                    <div className="pt-2">
                      <label className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-2">
                        DELIVERY METHOD
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setDeliveryMethod("standard")}
                          className={`p-3.5 rounded-[10px] border text-left transition cursor-pointer ${
                            deliveryMethod === "standard"
                              ? "bg-[#E6D7C5] border-[#B89549]"
                              : "bg-[#F8EFE5] border-[#D4C2AD]"
                          }`}
                        >
                          <div className="flex justify-between items-center font-bold text-[13px] text-[#3D1D24]">
                            <span>Standard Courier</span>
                            <span className="text-[#B89549]">Free</span>
                          </div>
                          <p className="text-[11px] text-[#6E5D52] mt-1">
                            3–5 business days
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeliveryMethod("express")}
                          className={`p-3.5 rounded-[10px] border text-left transition cursor-pointer ${
                            deliveryMethod === "express"
                              ? "bg-[#E6D7C5] border-[#B89549]"
                              : "bg-[#F8EFE5] border-[#D4C2AD]"
                          }`}
                        >
                          <div className="flex justify-between items-center font-bold text-[13px] text-[#3D1D24]">
                            <span>White-Glove Express</span>
                            <span className="text-[#B89549]">₪25.00</span>
                          </div>
                          <p className="text-[11px] text-[#6E5D52] mt-1">
                            Next-day delivery
                          </p>
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 2. Payment Method */}
                <section className="bg-[#F4EBE0] rounded-[18px] p-7 sm:p-9 border border-[#E6D6C1]/70">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-6 h-6 rounded-full bg-[#3D1D24] text-[#B89549] text-[12px] font-bold flex items-center justify-center">
                      2
                    </span>
                    <h2 className="font-serif-luxury text-[22px] font-bold text-[#3D1D24]">
                      Payment Method
                    </h2>
                  </div>

                  {/* أزرار اختيار طريقة الدفع */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`py-2.5 px-4 rounded-[8px] border text-[12.5px] font-semibold transition cursor-pointer ${
                        paymentMethod === "card"
                          ? "bg-[#3D1D24] text-[#F4EBE0] border-[#3D1D24]"
                          : "bg-[#E6D7C5] text-[#3D1D24] border-[#D4C2AD]"
                      }`}
                    >
                      Credit / Debit Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cod")}
                      className={`py-2.5 px-4 rounded-[8px] border text-[12.5px] font-semibold transition cursor-pointer ${
                        paymentMethod === "cod"
                          ? "bg-[#3D1D24] text-[#F4EBE0] border-[#3D1D24]"
                          : "bg-[#E6D7C5] text-[#3D1D24] border-[#D4C2AD]"
                      }`}
                    >
                      Cash on Delivery
                    </button>
                  </div>

                  {/* تصيير شرطي لحقول البطاقة */}
                  {paymentMethod === "card" ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-1.5">
                          CARD NUMBER
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={cardInfo.cardNumber}
                          onChange={handleCardChange}
                          placeholder="0000 0000 0000 0000"
                          required
                          className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-2.5 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-1.5">
                            EXPIRY DATE
                          </label>
                          <input
                            type="text"
                            name="expiry"
                            value={cardInfo.expiry}
                            onChange={handleCardChange}
                            placeholder="MM / YY"
                            required
                            className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-2.5 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#3D1D24] mb-1.5">
                            CVC
                          </label>
                          <input
                            type="text"
                            name="cvc"
                            value={cardInfo.cvc}
                            onChange={handleCardChange}
                            placeholder="123"
                            required
                            className="w-full bg-[#E6D7C5] border border-[#D4C2AD] rounded-[8px] px-4 py-2.5 text-[13.5px] text-[#3D1D24] placeholder-[#A69585] focus:outline-none focus:border-[#B89549]"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[13px] text-[#6E5D52] bg-[#E6D7C5]/60 p-4 rounded-[8px] border border-[#D4C2AD]">
                      Pay in cash upon receiving your sealed AURA fragrance box from our courier.
                    </p>
                  )}
                </section>
              </div>

              {/* العمود الأيمن: ملخص الطلب Order Summary (5 أعمدة) */}
              <aside className="lg:col-span-5 bg-[#3D1D24] text-[#F4EBE0] rounded-[18px] p-7 sm:p-9 shadow-[0_4px_20px_rgba(61,29,36,0.08)]">
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#B89549] uppercase mb-1.5">
                  YOUR SELECTION
                </p>
                <h2 className="font-serif-luxury text-[26px] font-bold text-[#B89549] mb-6">
                  Order Summary
                </h2>

                {/* قائمة المنتجات المختارة من MockAPI */}
                <div className="space-y-4 pb-6 border-b border-white/10">
                  {items.length === 0 ? (
                    <p className="text-[13px] text-[#D8C7B6] text-center py-4">
                      No fragrances selected yet. Return to Cart to choose your items.
                    </p>
                  ) : (
                    items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3.5"
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded-[10px] object-cover border border-[#B89549]/40"
                          />
                          <div>
                            <h3 className="font-serif-luxury text-[15px] font-bold text-white">
                              {item.name}
                            </h3>
                            <p className="text-[11.5px] text-[#D8C7B6]">
                              {item.volume} &bull; Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                        <span className="text-[13.5px] font-semibold text-[#F4EBE0]">
                          ₪{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                {/* تفاصيل الأسعار المحسوبة ديناميكياً */}
                <div className="py-5 space-y-2.5 text-[13px] border-b border-white/10">
                  <div className="flex justify-between text-[#D8C7B6]">
                    <span>Subtotal</span>
                    <span className="text-white font-medium">
                      ₪{subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#D8C7B6]">
                    <span>Shipping</span>
                    <span className="text-[#B89549] font-medium">
                      {shippingCost === 0 ? "Free" : `₪${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#D8C7B6]">
                    <span>Estimated Tax (8%)</span>
                    <span className="text-white font-medium">
                      ₪{estimatedTax.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* المجموع النهائي */}
                <div className="pt-5 pb-6 flex items-baseline justify-between">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-white">
                      TOTAL
                    </p>
                    <p className="text-[10.5px] text-[#A89888]">
                      Includes complimentary gift wrap
                    </p>
                  </div>
                  <span className="font-serif-luxury text-[28px] font-bold text-[#B89549]">
                    ₪{total.toFixed(2)}
                  </span>
                </div>

                {/* زر إتمام الطلب */}
                <button
                  type="submit"
                  disabled={items.length === 0}
                  className={`w-full font-bold text-[12px] tracking-[0.16em] uppercase py-3.5 rounded-full transition duration-200 ${
                    items.length === 0
                      ? "bg-[#B89549]/40 text-[#3D1D24]/60 cursor-not-allowed"
                      : "bg-[#B89549] hover:bg-[#A6843D] text-[#3D1D24] cursor-pointer"
                  }`}
                >
                  PLACE ORDER &bull; ₪{total.toFixed(2)}
                </button>

                {onBackToCart && (
                  <button
                    type="button"
                    onClick={onBackToCart}
                    className="w-full mt-3 text-[11px] tracking-[0.12em] uppercase text-[#D8C7B6] hover:text-white transition cursor-pointer"
                  >
                    &larr; Return to Cart
                  </button>
                )}

                <p className="text-center text-[10.5px] text-[#A89888] mt-4">
                  Complimentary 2ml sample vial included with every order.
                </p>
              </aside>
            </form>
          )}
        </div>
      </main>

      <Footer year={2026} brandName={brandName} />
    </div>
  );
}

export default Checkout;