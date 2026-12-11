import { useState, useEffect, useRef } from "react";
import Header from "./Header";
import Footer from "./Footer";
import useGiftset from "../hooks/useGiftset.js";

function GiftSets() {

    const { gifts, loading, error } = useGiftset();
    const [cartCount, setCartCount] = useState(() => {
        const cart = JSON.parse(localStorage.getItem("auraCart")) || [];
        return cart.reduce((total, item) => total + item.quantity, 0);
    });

    const [toastMessage, setToastMessage] = useState("");
    const [showNotification, setShowNotification] = useState(false);

    const toastTimer = useRef(null);

    // Load Gifts
    useEffect(() => {

        async function loadGifts() {

            try {

                const response = await fetch("https://6b1133701d9340df4e96925f.mockapi.io/giftSet");

                if (!response.ok) {
                    throw new Error("Request failed");
                }

                const data = await response.json();

                setGifts(data.slice(0, 4));

            } catch (error) {

                setError(true);

            } finally {

                setLoading(false);

            }

        }

        loadGifts();

    }, []);

    // Show Notification
    function showToast(message) {

        setToastMessage(message);
        setShowNotification(true);

        clearTimeout(toastTimer.current);

        toastTimer.current = setTimeout(() => {
            setShowNotification(false);
        }, 2500);

    }

    // Get Cart
    function getCart() {

        return JSON.parse(localStorage.getItem("auraCart")) || [];

    }

    // Add To Cart
    function addToCart(id) {

        const gift = gifts.find(item => item.id === id);

        if (!gift) return;

        let cart = getCart();

        const existing = cart.find(item => item.id === id);

        if (existing) {

            existing.quantity++;

        } else {

            cart.push({
                id: gift.id,
                type : "gift",
                name: gift.name,
                price: Number(gift.price),
                image: gift.avatar,
                description: gift.description,
                quantity: 1
            });

        }

        localStorage.setItem("auraCart", JSON.stringify(cart));

        const count = cart.reduce(
            (total, item) => total + item.quantity, 0
        );

        setCartCount(count);

        showToast(gift.name + " added to your cart");

    }

    // Add To Wishlist
    function addToWishlist(id) {

        const gift = gifts.find(item => item.id === id);

        if (!gift) return;

        let wishlist = JSON.parse(localStorage.getItem("auraWishlist")) || [];

        if (!wishlist.some(item => item.id === id)) {

            wishlist.push(gift);

            localStorage.setItem("auraWishlist", JSON.stringify(wishlist));

            showToast("Added to your wishlist!");

        } else {

            showToast("Already in your wishlist!");

        }

    }

    return (

        <div className="bg-[#fcf6ee] text-[#331116] font-['Playfair_Display']">

            <Header />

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
                                    src={gift.avatar}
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
                                            onClick={() => addToWishlist(gift.id)}
                                            className="text-3xl text-[#9A6B53]
                                            hover:text-[#331116] transition"
                                            title="Add to Wishlist"
                                        >
                                            ♡
                                        </button>

                                        <button
                                            onClick={() => addToCart(gift.id)}
                                            className="bg-[#331116] text-[#f2e5c5]
                                            px-5 py-3 text-sm
                                            hover:bg-[#9A6B53] transition duration-300"
                                        >
                                            Add to Cart
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            <Footer />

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
