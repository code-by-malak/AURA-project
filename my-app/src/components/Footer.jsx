import { useState } from "react";

function Footer({ year = 2026, brandName = "AURA" }) {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  function handleChange(event) {
    setEmail(event.target.value);
  }

  function handleJoin() {
    if (email.trim() !== "") {
      setIsSubscribed(true);
      setEmail("");
    }
  }

  return (
    <>
      {/* الفوتر الخاص بموقعك */}
      <footer
        dir="ltr"
        className="bg-[#301B20] text-[#BFAEAE] px-8 pt-12 pb-7 font-[Montserrat] text-left"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h2 className="font-['Cormorant_Garamond'] text-2xl font-bold tracking-widest text-[#F2E5CE] mb-3">
                {brandName}
              </h2>

              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#B99A60] mb-4">
                A SCENT THAT STAYS WITH YOU
              </p>

              <p className="text-xs leading-6">
                Haute Parfumerie crafting timeless elixirs in Deep Plum and
                Antique Gold.
              </p>
            </div>

            <div>
              <h3 className="font-['Cormorant_Garamond'] text-base font-bold text-[#B99A60] mb-3">
                PAGES
              </h3>

              <ul className="space-y-2 text-xs">
                <li>
                  <a href="../jana/index.html" className="hover:text-[#D4AE65]">
                    Home
                  </a>
                </li>

                <li>
                  <a href="perfumes.html" className="hover:text-[#D4AE65]">
                    Perfumes
                  </a>
                </li>

                <li>
                  <a
                    href="../jana/giftSets.html"
                    className="hover:text-[#D4AE65]"
                  >
                    Gift Sets
                  </a>
                </li>

                <li>
                  <a
                    href="../jana/scentQuiz.html"
                    className="hover:text-[#D4AE65]"
                  >
                    Find Your Scent
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-['Cormorant_Garamond'] text-base font-bold text-[#B99A60] mb-3">
                CLIENT CARE
              </h3>

              <ul className="space-y-2 text-xs">
                <li>
                  <a href="wishlist.html" className="hover:text-[#D4AE65]">
                    Wishlist
                  </a>
                </li>

                <li>
                  <a href="../malak/cart.html" className="hover:text-[#D4AE65]">
                    Shopping Cart
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#D4AE65]">
                    Checkout
                  </a>
                </li>

                <li>
                  <a
                    href="../malak/contact.html"
                    className="hover:text-[#D4AE65]"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-['Cormorant_Garamond'] text-base font-bold text-[#B99A60] mb-3">
                PRIVATE CIRCLE
              </h3>

              <p className="text-xs mb-3">
                Receive private previews of limited releases.
              </p>

              {isSubscribed ? (
                <p className="text-xs text-[#D4AE65] font-semibold">
                  Thank you for joining the Private Circle!
                </p>
              ) : (
                <div className="flex">
                  <input
                    type="email"
                    aria-label="Email address"
                    placeholder="Email address"
                    value={email}
                    onChange={handleChange}
                    className="w-full min-w-0 bg-[#45252D] border border-[#67404A] rounded-l-md px-3 py-2 text-xs outline-none text-[#F2E5CE]"
                  />

                  <button
                    type="button"
                    onClick={handleJoin}
                    className="bg-[#B99A60] text-[#301B20] rounded-r-md px-4 py-2 text-[10px] font-bold cursor-pointer hover:bg-[#D4AE65]"
                  >
                    JOIN
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-3 mt-16 text-[10px] text-[#998587]">
            <p>
              © {year} {brandName} Perfumes. All Rights Reserved.
            </p>

            <p>All prices displayed in Israeli Shekels (₪ / ILS)</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;