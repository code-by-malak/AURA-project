import { useState, useEffect, useRef } from "react";
import { productKey } from "../products.js";

function GiftSets({ gifts = [], loading, error, wishlistItems = [], onToggleWishlist, onAddToCart }) {
    const [toastMessage, setToastMessage] = useState("");
    const [showNotification, setShowNotification] = useState(false);
    const toastTimer = useRef(null);
    useEffect(() => () => clearTimeout(toastTimer.current), []);
    function showToast(message) {
        setToastMessage(message);
        setShowNotification(true);
        clearTimeout(toastTimer.current);
        toastTimer.current = setTimeout(() => setShowNotification(false), 2500);
    }
  
function addToCart(gift) {
    onAddToCart({ ...gift, quantity: 1 });
    showToast("✓ " + gift.name + " added to your bag!");
}

function addToWishlist(gift) {
    const exists = wishlistItems.some(
        item => productKey(item) === productKey(gift)
    );

    onToggleWishlist(gift);

    if (exists) {
        showToast(gift.name + " removed from wishlist");
    } else {
        showToast(gift.name + " added to your wishlist!");
    }
}


    return (

        <div className="bg-[#fcf6ee] text-[#331116] font-['Playfair_Display']">

            {/* Gift Collections */}
            <section className="max-w-7xl mx-auto px-6 py-20">

                <div className="text-center mb-14">

                    <p className="uppercase tracking-[4px] text-xs text-[#9A6B53]">
                        A Gift To Remember
                    </p>

                    <h2 className="text-4xl mt-4">
                        Our Gift Collections
                    </h2>

                    <p className="text-[#806B60] mt-4">
                        Beautifully curated collections for every occasion.
                    </p>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-9">

                    {loading && (
                        <p className="text-center col-span-full">
                            Loading collections...
                        </p>
                    )}

                    {error && (
                        <p className="text-center col-span-full text-red-600">
                            Could not load gift collections.
                        </p>
                    )}

                    {!loading && !error && gifts.length === 0 && (
                        <p className="text-center col-span-full">
                            No gift sets available.
                        </p>
                    )}

                    {gifts.map(gift => (

                        <div
                            key={gift.id}
                            className="group bg-[#F1E8D9] border border-[#DED6CA]
                            overflow-hidden shadow-sm hover:shadow-xl
                            transition duration-500"
                        >

                            <div className="relative overflow-hidden bg-[#F8E5D7]">

                                <img
                                    src={gift.image}
                                    alt={gift.name}
                                    className="w-full h-80 object-cover
                                    group-hover:scale-105 transition duration-700"
                                />

                                <span className="absolute top-4 left-4 bg-[#331116]
                                text-[#f2e5c5] text-xs tracking-widest px-4 py-2">
                                    AURA GIFT
                                </span>

                            </div>

                            <div className="p-6">

                                <h3 className="text-2xl text-[#331116]">
                                    {gift.name}
                                </h3>

                                <p className="text-sm text-[#806B60] leading-6 mt-3 min-h-12">
                                    {gift.description}
                                </p>

                                <div className="flex items-center justify-between mt-6
                                pt-5 border-t border-[#DED6CA]">

                                    <p className="text-xl font-semibold text-[#331116]">
                                        ₪{gift.price}
                                    </p>

                                    <div className="flex items-center gap-4">

                                        <button
                                            onClick={() => addToWishlist(gift)}
                                            className="text-3xl text-[#9A6B53]
                                            hover:text-[#331116] transition"
                                            title="Toggle Wishlist"
                                            aria-pressed={wishlistItems.some(item => productKey(item) === productKey(gift))}
                                        >
                                            {wishlistItems.some(item => productKey(item) === productKey(gift)) ? "❤": "♡"}
                                        </button>

                                        <button
                                            onClick={() => addToCart(gift)}
                                            className="bg-[#331116] text-[#f2e5c5]
                                            px-5 py-3 text-sm
                                            hover:bg-[#9A6B53] transition duration-300"
                                        >
                                            Add to Bag
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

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

                    <p className="text-sm mt-1">
                        {toastMessage}
                    </p>

                </div>

            </div>

        </div>

    );

}

export default GiftSets;
